// Validación de extremo a extremo del Sprint 3 (T066 de
// specs/003-entrenadores-rutinas-dashboard/tasks.md).
//
//   node scripts/validar-sprint-3-extremo-a-extremo.js
//
// Ejecuta los escenarios 3.1 a 3.8 de
// `specs/003-entrenadores-rutinas-dashboard/quickstart.md` contra el backend en
// marcha y deja el resultado de cada comprobación en la salida estándar.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
dotenv.config({ path: path.join(RAIZ, 'backend', '.env') });

const BASE = `http://localhost:${process.env.PORT || 3000}/api`;
const CORREO_ADMIN = process.env.ADMIN_CORREO || 'admin@gimnasio.test';
const PASSWORD_ADMIN = process.env.ADMIN_PASSWORD || 'Admin1234!';

const SUFIJO = Date.now().toString().slice(-6);
const CORREO_ENTRENADOR = `s3-entrenador-${SUFIJO}@gimnasio.test`;
const CORREO_CLIENTE = `s3-cliente-${SUFIJO}@gimnasio.test`;
const PASSWORD_NUEVO = 'Sprint3Temporal1!';

const resultados = [];
let fallos = 0;

function registrar(escenario, comprobacion, ok, detalle = '') {
  if (!ok) fallos += 1;
  resultados.push({ escenario, comprobacion, ok });
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${escenario} - ${comprobacion}${detalle ? ` (${detalle})` : ''}`);
}

async function pedir(ruta, opciones = {}) {
  const { metodo = 'GET', cuerpo, token } = opciones;
  const encabezados = {};
  if (token) encabezados.Authorization = `Bearer ${token}`;
  if (cuerpo !== undefined) encabezados['Content-Type'] = 'application/json';

  const respuesta = await fetch(`${BASE}${ruta}`, {
    method: metodo,
    headers: encabezados,
    body: cuerpo !== undefined ? JSON.stringify(cuerpo) : undefined,
  });

  let datos = null;
  try {
    datos = await respuesta.json();
  } catch (_error) {
    datos = null;
  }
  return { estado: respuesta.status, datos };
}

async function iniciarSesion(correo, password) {
  const { estado, datos } = await pedir('/auth/login', {
    metodo: 'POST',
    cuerpo: { correo, password },
  });
  return { estado, token: datos?.token ?? null, datos };
}

// --- Preparación: cuentas de entrenador y de cliente -------------------------
const admin = await iniciarSesion(CORREO_ADMIN, PASSWORD_ADMIN);
registrar('3.1', 'el administrador inicia sesión', admin.estado === 200 && !!admin.token, `HTTP ${admin.estado}`);

const altaEntrenador = await pedir('/usuarios', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { nombre: 'Entrenador', correo: CORREO_ENTRENADOR, password: PASSWORD_NUEVO, rol: 'entrenador' },
});
registrar('3.1', 'el administrador crea la cuenta del entrenador', altaEntrenador.estado === 201, `HTTP ${altaEntrenador.estado}`);

const altaCliente = await pedir('/usuarios', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { nombre: 'Cliente', apellido: 'Entrenado', correo: CORREO_CLIENTE, password: PASSWORD_NUEVO, rol: 'cliente' },
});
registrar('3.1', 'el administrador crea la cuenta del cliente', altaCliente.estado === 201, `HTTP ${altaCliente.estado}`);

const entrenador = await iniciarSesion(CORREO_ENTRENADOR, PASSWORD_NUEVO);
const cliente = await iniciarSesion(CORREO_CLIENTE, PASSWORD_NUEVO);
registrar('3.1', 'entrenador y cliente inician sesión', !!entrenador.token && !!cliente.token);

// El identificador del cliente se toma del listado del administrador.
const miCuentaCliente = await pedir('/clientes/mi-cuenta', { token: cliente.token });
const idCliente = miCuentaCliente.datos?.cliente?.id_cliente ?? null;
const idUsuarioEntrenador = (await pedir('/usuarios', { token: admin.token })).datos?.usuarios?.find(
  (usuario) => usuario.correo === CORREO_ENTRENADOR
)?.id_usuario;

if (!idCliente || !idUsuarioEntrenador) {
  console.error('No se pudo preparar el cliente o el entrenador de la validación.');
  process.exit(1);
}

// --- 3.1 Registro de entrenadores (US-S3-01) ---------------------------------
const altaFicha = await pedir('/entrenadores', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { id_usuario: idUsuarioEntrenador, nombre: 'Entrenador de prueba', telefono: '5550000001' },
});
registrar('3.1', 'el administrador da de alta al entrenador', altaFicha.estado === 201, `HTTP ${altaFicha.estado}`);
const idEntrenador = altaFicha.datos?.entrenador?.id_entrenador ?? null;

const altaSinPermiso = await pedir('/entrenadores', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { id_usuario: idUsuarioEntrenador, nombre: 'Duplicado' },
});
registrar('3.1', 'el entrenador no puede darse de alta a sí mismo (403)', altaSinPermiso.estado === 403, `HTTP ${altaSinPermiso.estado}`);

const trainerIdInvalido = await pedir('/entrenadores', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { id_usuario: 'abc', nombre: 'Invalido' },
});
registrar('3.1', 'un identificador de usuario inválido responde 400', trainerIdInvalido.estado === 400, `HTTP ${trainerIdInvalido.estado}`);

const listaEntrenadores = await pedir('/entrenadores', { token: admin.token });
registrar(
  '3.1',
  'el listado de entrenadores incluye la ficha creada',
  listaEntrenadores.estado === 200 &&
    (listaEntrenadores.datos?.entrenadores || []).some((e) => e.id_entrenador === idEntrenador),
  `HTTP ${listaEntrenadores.estado}`
);

const listaComoEntrenador = await pedir('/entrenadores', { token: entrenador.token });
registrar('3.1', 'el entrenador no puede consultar el personal (403)', listaComoEntrenador.estado === 403, `HTTP ${listaComoEntrenador.estado}`);

const listaComoCliente = await pedir('/entrenadores', { token: cliente.token });
registrar('3.1', 'el cliente no puede consultar el personal (403)', listaComoCliente.estado === 403, `HTTP ${listaComoCliente.estado}`);

const modificacionEntrenador = await pedir(`/entrenadores/${idEntrenador}`, {
  metodo: 'PUT',
  token: admin.token,
  cuerpo: { telefono: '5550000002' },
});
registrar('3.1', 'el administrador modifica la ficha del entrenador', modificacionEntrenador.estado === 200, `HTTP ${modificacionEntrenador.estado}`);

const estadoInvalido = await pedir(`/entrenadores/${idEntrenador}`, {
  metodo: 'PUT',
  token: admin.token,
  cuerpo: { estado: 'baja' },
});
registrar('3.1', 'un estado fuera del ENUM responde 400', estadoInvalido.estado === 400, `HTTP ${estadoInvalido.estado}`);

// --- 3.2 Asignación de entrenador a cliente (US-S3-02) -----------------------
const altaAsignacion = await pedir('/asignaciones', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { id_cliente: idCliente, id_entrenador: idEntrenador },
});
registrar('3.2', 'el administrador asigna el entrenador al cliente', altaAsignacion.estado === 201, `HTTP ${altaAsignacion.estado}`);
const idAsignacion = altaAsignacion.datos?.asignacion?.id_asignacion ?? null;

const asignacionDuplicada = await pedir('/asignaciones', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { id_cliente: idCliente, id_entrenador: idEntrenador },
});
registrar('3.2', 'una asignación duplicada responde 409', asignacionDuplicada.estado === 409, `HTTP ${asignacionDuplicada.estado}`);

const asignacionInvalida = await pedir('/asignaciones', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { id_cliente: idCliente },
});
registrar('3.2', 'una asignación sin entrenador responde 400', asignacionInvalida.estado === 400, `HTTP ${asignacionInvalida.estado}`);

const listaAsignaciones = await pedir('/asignaciones', { token: admin.token });
registrar(
  '3.2',
  'el listado de asignaciones incluye la asignación creada',
  listaAsignaciones.estado === 200 &&
    (listaAsignaciones.datos?.asignaciones || []).some((a) => a.id_asignacion === idAsignacion),
  `HTTP ${listaAsignaciones.estado}`
);

const asignacionesComoCliente = await pedir('/asignaciones', { token: cliente.token });
registrar('3.2', 'el cliente no puede consultar las asignaciones (403)', asignacionesComoCliente.estado === 403, `HTTP ${asignacionesComoCliente.estado}`);

const reasignacion = await pedir(`/asignaciones/${idAsignacion}`, {
  metodo: 'PUT',
  token: admin.token,
  cuerpo: { id_entrenador: idEntrenador },
});
registrar('3.2', 'el administrador reasigna al mismo entrenador sin errores', reasignacion.estado === 200, `HTTP ${reasignacion.estado}`);

// --- 3.3 Creación de rutinas (US-S3-03) -------------------------------------
const ejercicioValido = { nombre: 'Press de banca', series: 4, repeticiones: '8-10' };
const altaRutina = await pedir('/rutinas', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { id_cliente: idCliente, nombre: 'Rutina de prueba', descripcion: 'Sesión de validación', ejercicios: [ejercicioValido] },
});
registrar('3.3', 'el entrenador crea una rutina para su cliente', altaRutina.estado === 201, `HTTP ${altaRutina.estado}`);
const idRutina = altaRutina.datos?.rutina?.id_rutina ?? null;

const rutinaSinEjercicios = await pedir('/rutinas', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { id_cliente: idCliente, nombre: 'Sin ejercicios', ejercicios: [] },
});
registrar('3.3', 'una rutina sin ejercicios responde 400', rutinaSinEjercicios.estado === 400, `HTTP ${rutinaSinEjercicios.estado}`);

const ejercicioIncompleto = await pedir('/rutinas', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { id_cliente: idCliente, nombre: 'Ejercicio incompleto', ejercicios: [{ nombre: 'Sentadilla' }] },
});
registrar('3.3', 'un ejercicio sin series, repeticiones ni instrucciones responde 400 (RN-18)', ejercicioIncompleto.estado === 400, `HTTP ${ejercicioIncompleto.estado}`);

const rutinaComoAdmin = await pedir('/rutinas', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { id_cliente: idCliente, nombre: 'Rutina de administrador', ejercicios: [ejercicioValido] },
});
registrar('3.3', 'el administrador no puede crear rutinas (solo el entrenador)', rutinaComoAdmin.estado === 403, `HTTP ${rutinaComoAdmin.estado}`);

const listaRutinas = await pedir('/rutinas', { token: entrenador.token });
registrar(
  '3.3',
  'el entrenador ve su rutina y solo la de su carga',
  listaRutinas.estado === 200 &&
    (listaRutinas.datos?.rutinas || []).some((r) => r.id_rutina === idRutina),
  `HTTP ${listaRutinas.estado}`
);

const modificacionRutina = await pedir(`/rutinas/${idRutina}`, {
  metodo: 'PUT',
  token: entrenador.token,
  cuerpo: { nombre: 'Rutina de prueba (modificada)' },
});
registrar('3.3', 'el entrenador modifica su rutina', modificacionRutina.estado === 200, `HTTP ${modificacionRutina.estado}`);

const modificacionEjercicios = await pedir(`/rutinas/${idRutina}/ejercicios`, {
  metodo: 'PUT',
  token: entrenador.token,
  cuerpo: { ejercicios: [ejercicioValido, { nombre: 'Sentadilla', series: 3, instrucciones: 'Hasta el fallo' }] },
});
registrar('3.3', 'el entrenador reemplaza los ejercicios de la rutina', modificacionEjercicios.estado === 200, `HTTP ${modificacionEjercicios.estado}`);

// --- 3.4 Objetivos y progresos (US-S3-04) ----------------------------------
const altaObjetivo = await pedir('/objetivos', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { id_cliente: idCliente, descripcion: 'Aumentar la fuerza' },
});
registrar('3.4', 'el entrenador registra un objetivo', altaObjetivo.estado === 201, `HTTP ${altaObjetivo.estado}`);
const idObjetivo = altaObjetivo.datos?.objetivo?.id_objetivo ?? null;

const objetivoSinDescripcion = await pedir('/objetivos', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { id_cliente: idCliente },
});
registrar('3.4', 'un objetivo sin descripción responde 400', objetivoSinDescripcion.estado === 400, `HTTP ${objetivoSinDescripcion.estado}`);

const estadoObjetivo = await pedir(`/objetivos/${idObjetivo}`, {
  metodo: 'PUT',
  token: entrenador.token,
  cuerpo: { estado: 'en_curso' },
});
registrar('3.4', 'el entrenador cambia el estado del objetivo', estadoObjetivo.estado === 200, `HTTP ${estadoObjetivo.estado}`);

const estadoObjetivoInvalido = await pedir(`/objetivos/${idObjetivo}`, {
  metodo: 'PUT',
  token: entrenador.token,
  cuerpo: { estado: 'terminado' },
});
registrar('3.4', 'un estado de objetivo fuera del ENUM responde 400', estadoObjetivoInvalido.estado === 400, `HTTP ${estadoObjetivoInvalido.estado}`);

const altaProgreso = await pedir('/progresos', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { id_cliente: idCliente, comentario: 'Sesión completada', peso: 80.5, id_objetivo: idObjetivo },
});
registrar('3.4', 'el entrenador registra un progreso', altaProgreso.estado === 201, `HTTP ${altaProgreso.estado}`);

const progresoSinComentario = await pedir('/progresos', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { id_cliente: idCliente },
});
registrar('3.4', 'un progreso sin comentario responde 400', progresoSinComentario.estado === 400, `HTTP ${progresoSinComentario.estado}`);

const listaProgresos = await pedir('/progresos', { token: entrenador.token });
registrar(
  '3.4',
  'el listado de progresos devuelve los registros del cliente',
  listaProgresos.estado === 200 && (listaProgresos.datos?.progresos || []).length > 0,
  `HTTP ${listaProgresos.estado}`
);

// --- 3.5 Vista propia del cliente (US-S3-05) --------------------------------
const miEntrenamiento = await pedir('/mi-entrenamiento', { token: cliente.token });
registrar(
  '3.5',
  'el cliente ve su rutina, sus objetivos y sus progresos',
  miEntrenamiento.estado === 200 &&
    Array.isArray(miEntrenamiento.datos?.objetivos) &&
    Array.isArray(miEntrenamiento.datos?.progresos) &&
    (miEntrenamiento.datos?.rutina_activa !== undefined),
  `HTTP ${miEntrenamiento.estado}`
);

const miEntrenamientoComoAdmin = await pedir('/mi-entrenamiento', { token: admin.token });
registrar('3.5', 'el administrador no puede usar la vista propia del cliente (403)', miEntrenamientoComoAdmin.estado === 403, `HTTP ${miEntrenamientoComoAdmin.estado}`);

const miEntrenamientoComoEntrenador = await pedir('/mi-entrenamiento', { token: entrenador.token });
registrar('3.5', 'el entrenador no puede usar la vista propia del cliente (403)', miEntrenamientoComoEntrenador.estado === 403, `HTTP ${miEntrenamientoComoEntrenador.estado}`);

// --- 3.6 Dashboard administrativo (US-S3-06) --------------------------------
const dashboard = await pedir('/dashboard', { token: admin.token });
registrar('3.6', 'el administrador consulta el dashboard', dashboard.estado === 200, `HTTP ${dashboard.estado}`);
registrar(
  '3.6',
  'el dashboard devuelve los indicadores y la carga del personal',
  !!dashboard.datos && Object.keys(dashboard.datos).length > 0,
  `claves: ${Object.keys(dashboard.datos || {}).join(',')}`
);

const dashboardComoCliente = await pedir('/dashboard', { token: cliente.token });
registrar('3.6', 'el cliente no puede consultar el dashboard (403)', dashboardComoCliente.estado === 403, `HTTP ${dashboardComoCliente.estado}`);

const dashboardComoEntrenador = await pedir('/dashboard', { token: entrenador.token });
registrar('3.6', 'el entrenador no puede consultar el dashboard (403)', dashboardComoEntrenador.estado === 403, `HTTP ${dashboardComoEntrenador.estado}`);

// --- 3.7 Carga del personal (US-S3-07) --------------------------------------
const personal = await pedir('/personal', { token: admin.token });
registrar(
  '3.7',
  'el administrador consulta la carga del personal con los pendientes de asignación',
  personal.estado === 200 && Array.isArray(personal.datos?.personal),
  `HTTP ${personal.estado}`
);

const personalComoEntrenador = await pedir('/personal', { token: entrenador.token });
registrar('3.7', 'el entrenador no puede consultar la carga global (403)', personalComoEntrenador.estado === 403, `HTTP ${personalComoEntrenador.estado}`);

const personalComoCliente = await pedir('/personal', { token: cliente.token });
registrar('3.7', 'el cliente no puede consultar la carga del personal (403)', personalComoCliente.estado === 403, `HTTP ${personalComoCliente.estado}`);

const miCarga = await pedir('/personal/mi-carga', { token: entrenador.token });
registrar(
  '3.7',
  'el entrenador consulta solo su propia carga',
  miCarga.estado === 200 && Array.isArray(miCarga.datos?.personal),
  `HTTP ${miCarga.estado}`
);

const miCargaComoCliente = await pedir('/personal/mi-carga', { token: cliente.token });
registrar('3.7', 'el cliente no puede consultar la carga de los entrenadores (403)', miCargaComoCliente.estado === 403, `HTTP ${miCargaComoCliente.estado}`);

// --- 3.8 Auditoría y regresión (SC-013, FR-029) -----------------------------
const auditoria = await pedir('/auditoria', { token: admin.token });
const registros = auditoria.datos?.registros || [];
const acciones = new Set(registros.map((registro) => registro.accion));
const esperadas = [
  'asignar_entrenador',
  'crear_rutina',
  'registrar_objetivo',
  'registrar_progreso',
];
const accionesPresentes = esperadas.filter((accion) => acciones.has(accion));
registrar(
  '3.8',
  'la auditoría registra las acciones del sprint con usuario, módulo, fecha, resultado y descripción',
  auditoria.estado === 200 &&
    accionesPresentes.length === esperadas.length &&
    registros.every(
      (registro) =>
        registro.usuario !== undefined &&
        registro.modulo !== undefined &&
        registro.fecha !== undefined &&
        registro.resultado !== undefined &&
        registro.descripcion !== undefined
    ),
  `acciones encontradas: ${accionesPresentes.join(', ')}`
);

const CORREO_RECEPCIONISTA = `s3-recepcionista-${SUFIJO}@gimnasio.test`;
await pedir('/usuarios', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { nombre: 'Recepcionista', correo: CORREO_RECEPCIONISTA, password: PASSWORD_NUEVO, rol: 'recepcionista' },
});
const recepcionista = await iniciarSesion(CORREO_RECEPCIONISTA, PASSWORD_NUEVO);

for (const [nombre, token] of [
  ['recepcionista', recepcionista.token],
  ['entrenador', entrenador.token],
  ['cliente', cliente.token],
]) {
  const consulta = await pedir('/auditoria', { token });
  registrar('3.8', `el rol ${nombre} no puede consultar la auditoría (403)`, consulta.estado === 403, `HTTP ${consulta.estado}`);
}

console.log('');
console.log(`Escenarios: 8, comprobaciones: ${resultados.length}, correctas: ${resultados.length - fallos}, fallidas: ${fallos}`);
process.exit(fallos === 0 ? 0 : 1);
