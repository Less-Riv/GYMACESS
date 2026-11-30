// Validación de extremo a extremo de los reportes del Sprint 4 (T056).
// Ejecuta los escenarios de quickstart.md §4 contra el backend en marcha y
// deja el resultado de cada uno en la salida estándar.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'backend', '.env') });

const BASE = `http://localhost:${process.env.PORT || 3000}/api`;
const CORREO = process.env.ADMIN_CORREO || 'admin@gimnasio.test';
const PASSWORD = process.env.ADMIN_PASSWORD || 'Admin1234!';

const resultados = [];

async function pedir(ruta, opciones = {}) {
  const { metodo = 'GET', cuerpo, token, binario = false } = opciones;
  const encabezados = {};
  if (token) encabezados.Authorization = `Bearer ${token}`;
  if (cuerpo !== undefined) encabezados['Content-Type'] = 'application/json';

  const respuesta = await fetch(`${BASE}${ruta}`, {
    method: metodo,
    headers: encabezados,
    body: cuerpo !== undefined ? JSON.stringify(cuerpo) : undefined,
  });

  if (binario) {
    const buffer = Buffer.from(await respuesta.arrayBuffer());
    return { estado: respuesta.status, buffer, encabezados: respuesta.headers };
  }

  let datos = null;
  try {
    datos = await respuesta.json();
  } catch (_error) {
    datos = null;
  }
  return { estado: respuesta.status, datos, encabezados: respuesta.headers };
}

function registrar(escenario, ok, detalle) {
  resultados.push({ escenario, ok, detalle });
  console.log(`${ok ? 'OK  ' : 'FALLA'} ${escenario} — ${detalle}`);
}

const login = await pedir('/auth/login', {
  metodo: 'POST',
  cuerpo: { correo: CORREO, password: PASSWORD },
});
if (login.estado !== 200) {
  console.error('No se pudo iniciar sesión:', login.datos);
  process.exit(1);
}
const token = login.datos.token;

// 4.1 Reporte de clientes con filtro de periodo y estado.
const clientes = await pedir(
  '/reportes/clientes?desde=2020-01-01&hasta=2030-12-31&estado=activo',
  { token }
);
registrar(
  '4.1 Reporte de clientes',
  clientes.estado === 200 &&
    clientes.datos.totales.total === clientes.datos.paginacion.total &&
    clientes.datos.filas.every((fila) => fila.estado === 'activo'),
  `${clientes.estado}, ${clientes.datos?.filas?.length} filas, total ${clientes.datos?.totales?.total}`
);

// 4.2 Reporte de membresías con los cuatro grupos disjuntos.
const membresias = await pedir('/reportes/membresias?desde=2020-01-01&hasta=2030-12-31', {
  token,
});
const totales = membresias.datos?.totales || {};
const suma =
  (totales.activas || 0) +
  (totales.proximas_a_vencer || 0) +
  (totales.vencidas || 0) +
  (totales.suspendidas_o_canceladas || 0);
registrar(
  '4.2 Reporte de membresías',
  membresias.estado === 200 && suma === totales.total,
  `${membresias.estado}, grupos: ${JSON.stringify(totales)}`
);

// 4.3 Reporte de pagos e ingresos.
const pagos = await pedir('/reportes/pagos?desde=2020-01-01&hasta=2030-12-31', { token });
registrar(
  '4.3 Reporte de pagos',
  pagos.estado === 200 &&
    pagos.datos.totales.total_pagos === pagos.datos.paginacion.total &&
    pagos.datos.filas.every((fila) => fila.estado === 'completado'),
  `${pagos.estado}, ${pagos.datos?.totales?.total_pagos} pagos, ingresos ${pagos.datos?.totales?.total_ingresos}`
);

// 4.4 Reporte de adeudos.
const adeudos = await pedir('/reportes/adeudos', { token });
registrar(
  '4.4 Reporte de adeudos',
  adeudos.estado === 200 &&
    adeudos.datos.filas.every(
      (fila) => Number(fila.saldo_pendiente) > 0 && Number(fila.saldo_pendiente) >= 0
    ),
  `${adeudos.estado}, ${adeudos.datos?.filas?.length} clientes con adeudo, total ${adeudos.datos?.totales?.total_adeudo}`
);

// 4.5 Reporte de accesos con filtro por resultado.
const accesos = await pedir('/reportes/accesos?desde=2020-01-01&hasta=2030-12-31&estado=rechazado', {
  token,
});
registrar(
  '4.5 Reporte de accesos',
  accesos.estado === 200 && accesos.datos.filas.every((fila) => fila.resultado === 'rechazado'),
  `${accesos.estado}, ${accesos.datos?.filas?.length} accesos rechazados`
);

// 4.6 Exportación a PDF.
const pdf = await pedir('/reportes/clientes/exportar?desde=2020-01-01&hasta=2030-12-31', {
  token,
  binario: true,
});
const firma = pdf.buffer.subarray(0, 5).toString('latin1');
registrar(
  '4.6 Exportación a PDF',
  pdf.estado === 200 &&
    firma === '%PDF-' &&
    pdf.encabezados.get('content-type')?.includes('application/pdf') &&
    pdf.encabezados.get('x-reporte-truncado') === 'false',
  `${pdf.estado}, ${pdf.buffer.length} bytes, ${pdf.encabezados.get('content-disposition')}`
);

// 4.7 Auditoría de generación y exportación.
const auditoria = await pedir('/auditoria?modulo=reportes', { token });
const registros = auditoria.datos?.registros || [];
const conGeneracion = registros.some((registro) => registro.accion === 'generar_reporte');
const conExportacion = registros.some((registro) => registro.accion === 'exportar_reporte');
registrar(
  '4.7 Auditoría de reportes',
  auditoria.estado === 200 && conGeneracion && conExportacion,
  `${auditoria.estado}, ${registros.length} registros, generación: ${conGeneracion}, exportación: ${conExportacion}`
);

// 4.8 Permisos por rol.
const base = 'http://localhost:3000/api';
const intrusion = await fetch(`${base}/reportes/clientes`);
registrar(
  '4.8 Permisos y autenticación',
  intrusion.status === 401,
  `sin token responde ${intrusion.status}`
);

// 4.9 Validaciones de entrada.
const invertido = await pedir('/reportes/pagos?desde=2026-12-31&hasta=2026-01-01', { token });
const estadoInvalido = await pedir('/reportes/clientes?estado=inexistente', { token });
const formatoInvalido = await pedir('/reportes/pagos?desde=ayer', { token });
registrar(
  '4.9 Validaciones de entrada',
  invertido.estado === 400 &&
    invertido.datos?.codigo === 'VALIDACION' &&
    estadoInvalido.estado === 400 &&
    formatoInvalido.estado === 400,
  `periodo invertido ${invertido.estado}, estado inválido ${estadoInvalido.estado}, formato inválido ${formatoInvalido.estado}`
);

// 4.10 Resultado vacío.
const vacio = await pedir('/reportes/accesos?desde=1990-01-01&hasta=1990-01-02', { token });
registrar(
  '4.10 Resultado vacío',
  vacio.estado === 200 &&
    vacio.datos.filas.length === 0 &&
    vacio.datos.totales.total === 0,
  `${vacio.estado}, ${vacio.datos?.filas?.length} filas, total ${vacio.datos?.totales?.total}`
);

const fallos = resultados.filter((item) => !item.ok).length;
console.log(`\nEscenarios: ${resultados.length}, correctos: ${resultados.length - fallos}, fallidos: ${fallos}`);
process.exit(fallos === 0 ? 0 : 1);
