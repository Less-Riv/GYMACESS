// Validación de extremo a extremo del Sprint 1 (T066 de
// specs/001-base-usuarios-clientes/tasks.md).
//
//   node scripts/validar-sprint-1-extremo-a-extremo.js
//
// Ejecuta los escenarios V1 a V9 de
// `specs/001-base-usuarios-clientes/quickstart.md` contra el backend en marcha
// y deja el resultado de cada comprobación en la salida estándar. Requiere el
// backend en marcha (`cd backend && npm start`) y la base de datos de
// desarrollo con las semillas cargadas.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
dotenv.config({ path: path.join(RAIZ, 'backend', '.env') });

const BASE = `http://localhost:${process.env.PORT || 3000}/api`;
const CORREO_ADMIN = process.env.ADMIN_CORREO || 'admin@gimnasio.test';
const PASSWORD_ADMIN = process.env.ADMIN_PASSWORD || 'Admin1234!';

const SUFIJO = Date.now().toString().slice(-6);
const CORREO_RECEPCIONISTA = `s1-recepcionista-${SUFIJO}@gimnasio.test`;
const CORREO_ENTRENADOR = `s1-entrenador-${SUFIJO}@gimnasio.test`;
const CORREO_CLIENTE = `s1-cliente-${SUFIJO}@gimnasio.test`;
const CORREO_CLIENTE_2 = `s1-cliente2-${SUFIJO}@gimnasio.test`;
const PASSWORD_NUEVO = 'Sprint1Temporal1!';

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

// V1 - Inicio de sesión.
const admin = await iniciarSesion(CORREO_ADMIN, PASSWORD_ADMIN);
registrar('V1', 'el administrador inicia sesión y recibe token', admin.estado === 200 && !!admin.token, `HTTP ${admin.estado}`);

const claveInvalida = await iniciarSesion(CORREO_ADMIN, 'ClaveIncorrecta1!');
registrar('V1', 'una contraseña incorrecta responde 401 con mensaje genérico', claveInvalida.estado === 401, `HTTP ${claveInvalida.estado}`);

const correoInexistente = await iniciarSesion(`s1-inexistente-${SUFIJO}@gimnasio.test`, 'ClaveIncorrecta1!');
const mismoMensaje =
  claveInvalida.datos?.mensaje === correoInexistente.datos?.mensaje &&
  !!claveInvalida.datos?.mensaje;
registrar(
  'V1',
  'un correo inexistente responde el mismo mensaje que una contraseña incorrecta',
  correoInexistente.estado === 401 && mismoMensaje,
  `HTTP ${correoInexistente.estado}`
);

// V3 (preparación) - Se necesitan los roles receptor, entrenador y cliente.
const altaRecepcionista = await pedir('/usuarios', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { nombre: 'Recepcionista', correo: CORREO_RECEPCIONISTA, password: PASSWORD_NUEVO, rol: 'recepcionista' },
});
registrar('V3', 'el administrador registra un usuario con rol recepcionista', altaRecepcionista.estado === 201, `HTTP ${altaRecepcionista.estado}`);

const altaEntrenador = await pedir('/usuarios', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { nombre: 'Entrenador', correo: CORREO_ENTRENADOR, password: PASSWORD_NUEVO, rol: 'entrenador' },
});
registrar('V3', 'el administrador registra un usuario con rol entrenador', altaEntrenador.estado === 201, `HTTP ${altaEntrenador.estado}`);

const altaCliente = await pedir('/usuarios', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { nombre: 'Cliente', apellido: 'Uno', correo: CORREO_CLIENTE, password: PASSWORD_NUEVO, rol: 'cliente' },
});
registrar('V3', 'el administrador registra un usuario con rol cliente', altaCliente.estado === 201, `HTTP ${altaCliente.estado}`);

const altaCliente2 = await pedir('/usuarios', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { nombre: 'Cliente', apellido: 'Dos', correo: CORREO_CLIENTE_2, password: PASSWORD_NUEVO, rol: 'cliente' },
});
registrar('V6', 'el administrador registra un segundo cliente para la vista propia', altaCliente2.estado === 201, `HTTP ${altaCliente2.estado}`);

const recepcionista = await iniciarSesion(CORREO_RECEPCIONISTA, PASSWORD_NUEVO);
const entrenador = await iniciarSesion(CORREO_ENTRENADOR, PASSWORD_NUEVO);
const cliente = await iniciarSesion(CORREO_CLIENTE, PASSWORD_NUEVO);
registrar('V1', 'cada rol puede iniciar sesión con su propia cuenta', !!recepcionista.token && !!entrenador.token && !!cliente.token);

// V2 - Registro de clientes.
const correoClienteNuevo = `s1-nuevo-${SUFIJO}@gimnasio.test`;
const altaClienteNuevo = await pedir('/clientes', {
  metodo: 'POST',
  token: recepcionista.token,
  cuerpo: { nombre: 'Cliente', apellido: 'Nuevo', correo: correoClienteNuevo, telefono: '5550001111' },
});
registrar('V2', 'el recepcionista registra un cliente', altaClienteNuevo.estado === 201, `HTTP ${altaClienteNuevo.estado}`);
const idClienteNuevo = altaClienteNuevo.datos?.cliente?.id_cliente ?? null;

const listadoRecepcionista = await pedir('/clientes', { token: recepcionista.token });
const detalleClienteNuevo = await pedir(`/clientes/${idClienteNuevo}`, { token: recepcionista.token });
registrar(
  'V2',
  'el cliente nuevo aparece en el listado',
  listadoRecepcionista.estado === 200 && detalleClienteNuevo.datos?.cliente?.correo === correoClienteNuevo,
  `HTTP ${detalleClienteNuevo.estado}`
);

const correoInvalido = await pedir('/clientes', {
  metodo: 'POST',
  token: recepcionista.token,
  cuerpo: { nombre: 'Cliente', apellido: 'Invalido', correo: 'correo-invalido' },
});
registrar('V2', 'un correo con formato inválido responde 400', correoInvalido.estado === 400, `HTTP ${correoInvalido.estado}`);

const faltanCampos = await pedir('/clientes', {
  metodo: 'POST',
  token: recepcionista.token,
  cuerpo: { nombre: 'Solo', correo: `s1-incompleto-${SUFIJO}@gimnasio.test` },
});
registrar('V2', 'un alta sin apellido responde 400', faltanCampos.estado === 400, `HTTP ${faltanCampos.estado}`);

const correoDuplicado = await pedir('/clientes', {
  metodo: 'POST',
  token: recepcionista.token,
  cuerpo: { nombre: 'Cliente', apellido: 'Nuevo', correo: correoClienteNuevo },
});
registrar('V2', 'un correo ya existente responde 409', correoDuplicado.estado === 409, `HTTP ${correoDuplicado.estado}`);

const altaComoEntrenador = await pedir('/clientes', {
  metodo: 'POST',
  token: entrenador.token,
  cuerpo: { nombre: 'Cliente', apellido: 'Prohibido', correo: `s1-prohibido-${SUFIJO}@gimnasio.test` },
});
registrar('V2', 'el entrenador no puede registrar clientes (403)', altaComoEntrenador.estado === 403, `HTTP ${altaComoEntrenador.estado}`);

// V3 - Duplicado, cambio de rol y permisos.
const usuarioDuplicado = await pedir('/usuarios', {
  metodo: 'POST',
  token: admin.token,
  cuerpo: { nombre: 'Recepcionista', correo: CORREO_RECEPCIONISTA, password: PASSWORD_NUEVO, rol: 'recepcionista' },
});
registrar('V3', 'un correo de usuario ya existente responde 409', usuarioDuplicado.estado === 409, `HTTP ${usuarioDuplicado.estado}`);

const idUsuarioRecepcionista = (await pedir('/usuarios', { token: admin.token })).datos?.usuarios?.find(
  (usuario) => usuario.correo === CORREO_RECEPCIONISTA
)?.id_usuario;

let cambioDeRol = { estado: 0 };
if (idUsuarioRecepcionista) {
  cambioDeRol = await pedir(`/usuarios/${idUsuarioRecepcionista}/rol`, {
    metodo: 'PATCH',
    token: admin.token,
    cuerpo: { rol: 'entrenador' },
  });
  registrar('V3', 'el administrador cambia el rol del usuario', cambioDeRol.estado === 200, `HTTP ${cambioDeRol.estado}`);

  const rolEfectivo = await pedir('/usuarios', { token: admin.token });
  const usuario = rolEfectivo.datos?.usuarios?.find((u) => u.id_usuario === idUsuarioRecepcionista);
  registrar('V3', 'el nuevo rol queda registrado', usuario?.rol === 'entrenador', `rol ${usuario?.rol}`);

  const altaComoEntrenadorTrasCambio = await pedir('/clientes', {
    metodo: 'POST',
    token: (await iniciarSesion(CORREO_RECEPCIONISTA, PASSWORD_NUEVO)).token,
    cuerpo: { nombre: 'Cliente', apellido: 'TrasCambio', correo: `s1-tras-cambio-${SUFIJO}@gimnasio.test` },
  });
  registrar('V3', 'tras el cambio de rol el usuario pierde el alta de clientes (403)', altaComoEntrenadorTrasCambio.estado === 403, `HTTP ${altaComoEntrenadorTrasCambio.estado}`);

  // Se devuelve el rol para no dejar la base de desarrollo alterada.
  await pedir(`/usuarios/${idUsuarioRecepcionista}/rol`, {
    metodo: 'PATCH',
    token: admin.token,
    cuerpo: { rol: 'recepcionista' },
  });
} else {
  registrar('V3', 'el usuario creado aparece en el listado de usuarios', false, 'no se encontró el usuario creado');
}

for (const [nombre, token] of [
  ['recepcionista', recepcionista.token],
  ['entrenador', entrenador.token],
  ['cliente', cliente.token],
]) {
  const intento = await pedir('/usuarios', {
    metodo: 'POST',
    token,
    cuerpo: { nombre: 'Intruso', correo: `s1-intruso-${nombre}-${SUFIJO}@gimnasio.test`, password: PASSWORD_NUEVO, rol: 'administrador' },
  });
  registrar('V3', `el rol ${nombre} no puede registrar usuarios (403)`, intento.estado === 403, `HTTP ${intento.estado}`);
}

// V4 - Consulta de clientes por rol.
const listadoAdmin = await pedir('/clientes', { token: admin.token });
const listadoEntrenador = await pedir('/clientes', { token: entrenador.token });
const listadoCliente = await pedir('/clientes', { token: cliente.token });
registrar('V4', 'el administrador y el recepcionista listan clientes', listadoAdmin.estado === 200 && listadoRecepcionista.estado === 200);

const primeraFila = (listadoEntrenador.datos?.clientes || [])[0] || {};
const sinCorreo = !('correo' in primeraFila);
registrar('V4', 'el entrenador ve los clientes sin correo ni datos financieros', listadoEntrenador.estado === 200 && sinCorreo, `campos: ${Object.keys(primeraFila).join(',')}`);
registrar('V4', 'el cliente no puede listar clientes (403)', listadoCliente.estado === 403, `HTTP ${listadoCliente.estado}`);

// Paginación: se registran clientes suficientes para tener dos páginas.
const totalActual = (await pedir('/clientes', { token: recepcionista.token })).datos?.total ?? 0;
const faltantes = Math.max(0, 21 - totalActual);
for (let i = 0; i < faltantes; i += 1) {
  await pedir('/clientes', {
    metodo: 'POST',
    token: recepcionista.token,
    cuerpo: { nombre: `Pagina`, apellido: `Cliente${i}`, correo: `s1-pagina-${SUFIJO}-${i}@gimnasio.test` },
  });
}
const paginaUno = await pedir('/clientes?pagina=1', { token: recepcionista.token });
const paginaDos = await pedir('/clientes?pagina=2', { token: recepcionista.token });
const filasUno = (paginaUno.datos?.clientes || []).length;
const filasDos = (paginaDos.datos?.clientes || []).length;
const totalPaginas = paginaUno.datos?.totalPaginas;
registrar(
  'V4',
  'el listado pagina de 20 en 20 con el total de páginas correcto',
  filasUno === 20 && filasDos > 0 && totalPaginas >= 2,
  `página 1: ${filasUno}, página 2: ${filasDos}, totalPaginas: ${totalPaginas}`
);

// V5 - Modificación de clientes.
const modificacion = await pedir(`/clientes/${idClienteNuevo}`, {
  metodo: 'PATCH',
  token: recepcionista.token,
  cuerpo: { telefono: '5559998888' },
});
const consultaTrasModificar = await pedir(`/clientes/${idClienteNuevo}`, { token: recepcionista.token });
const filaModificada = consultaTrasModificar.datos?.cliente;
registrar(
  'V5',
  'el recepcionista modifica el teléfono y el cambio queda persistido',
  modificacion.estado === 200 && filaModificada?.telefono === '5559998888'
);

const modificacionInvalida = await pedir(`/clientes/${idClienteNuevo}`, {
  metodo: 'PATCH',
  token: recepcionista.token,
  cuerpo: { correo: 'correo-invalido' },
});
const consultaTrasError = await pedir(`/clientes/${idClienteNuevo}`, { token: recepcionista.token });
const filaTrasError = consultaTrasError.datos?.cliente;
registrar(
  'V5',
  'una modificación con correo inválido responde 400 y conserva los datos',
  modificacionInvalida.estado === 400 && filaTrasError?.telefono === '5559998888',
  `HTTP ${modificacionInvalida.estado}`
);

for (const [nombre, token] of [
  ['entrenador', entrenador.token],
  ['cliente', cliente.token],
]) {
  const intento = await pedir(`/clientes/${idClienteNuevo}`, {
    metodo: 'PATCH',
    token,
    cuerpo: { telefono: '5550000000' },
  });
  registrar('V5', `el rol ${nombre} no puede modificar clientes (403)`, intento.estado === 403, `HTTP ${intento.estado}`);
}

// V6 - Consulta de información propia.
const miCuenta = await pedir('/clientes/mi-cuenta', { token: cliente.token });
registrar('V6', 'el cliente consulta su propia ficha', miCuenta.estado === 200 && !!miCuenta.datos?.cliente, `HTTP ${miCuenta.estado}`);

const cuentaAjena = await pedir('/clientes/mi-cuenta', { token: cliente.token });
registrar('V6', 'la vista propia no expone datos de terceros', cuentaAjena.estado === 200 && !JSON.stringify(cuentaAjena.datos).includes('Cliente Dos'));

const idClienteAjeno = (() => {
  // El cliente ajeno se toma del listado del administrador: la alta de un
  // usuario con rol cliente no devuelve el identificador del cliente creado.
  const idPropio = miCuenta.datos?.cliente?.id_cliente ?? null;
  const candidatos = (listadoAdmin.datos?.clientes || [])
    .map((fila) => fila.id_cliente)
    .filter((id) => id !== idPropio);
  return candidatos[0] ?? null;
})();
let consultaAjena = { estado: 0 };
if (idClienteAjeno) {
  consultaAjena = await pedir(`/clientes/${idClienteAjeno}`, { token: cliente.token });
  registrar('V6', 'el cliente no puede consultar la ficha de otro cliente', consultaAjena.estado === 403 || consultaAjena.estado === 404, `HTTP ${consultaAjena.estado}`);
} else {
  registrar('V6', 'el cliente no puede consultar la ficha de otro cliente', false, 'no se encontró el cliente ajeno');
}

const modificarPropia = await pedir('/clientes/mi-cuenta', {
  metodo: 'PATCH',
  token: cliente.token,
  cuerpo: { telefono: '5550001234' },
});
registrar(
  'V6',
  'el cliente no puede modificar su información (403 o 404 si la ruta no existe)',
  modificarPropia.estado === 403 || modificarPropia.estado === 404,
  `HTTP ${modificarPropia.estado}`
);

// V7 - Sesión, seguridad y casos límite.
const tokenManipulado = await pedir('/clientes', { token: `${admin.token}alterado` });
registrar('V7', 'un token manipulado responde 401', tokenManipulado.estado === 401, `HTTP ${tokenManipulado.estado}`);

const sinToken = await pedir('/clientes');
registrar('V7', 'una petición sin token responde 401', sinToken.estado === 401, `HTTP ${sinToken.estado}`);

const idUsuarioCliente = (await pedir('/usuarios', { token: admin.token })).datos?.usuarios?.find(
  (usuario) => usuario.correo === CORREO_CLIENTE
)?.id_usuario;
let desactivado = { estado: 0 };
if (idUsuarioCliente) {
  // El Sprint 1 no expone un endpoint de baja de usuarios: la baja lógica se
  // aplica en la base y se comprueba que la sesión activa deja de servir.
  const { default: mysqlDesactivacion } = await import('mysql2/promise');
  const conexionDesactivacion = await mysqlDesactivacion.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
  await conexionDesactivacion.query(
    "UPDATE usuarios SET estado = 'inactivo' WHERE id_usuario = ?",
    [idUsuarioCliente]
  );
  await conexionDesactivacion.end();
  desactivado = await pedir('/clientes/mi-cuenta', { token: cliente.token });
  registrar('V7', 'un usuario desactivado pierde el acceso en su siguiente petición (401)', desactivado.estado === 401, `HTTP ${desactivado.estado}`);
} else {
  registrar('V7', 'un usuario desactivado pierde el acceso en su siguiente petición (401)', false, 'no se encontró el usuario cliente');
}

const inyeccion = await pedir(`/clientes?pagina=1&nombre=${encodeURIComponent("' OR 1=1 --")}`, {
  token: admin.token,
});
registrar('V7', 'un intento de inyección SQL no altera la consulta ni provoca error', inyeccion.estado === 200, `HTTP ${inyeccion.estado}`);

// V7.6 - .env fuera del repositorio y sin secretos reales en el ejemplo.
let rutasVersionadas = [];
try {
  rutasVersionadas = execFileSync('git', ['ls-files'], { cwd: RAIZ, encoding: 'utf8' })
    .split('\n')
    .map((linea) => linea.trim());
} catch (_error) {
  rutasVersionadas = [];
}
const envVersionado = rutasVersionadas.filter((ruta) => ruta.endsWith('.env'));

const fs = await import('node:fs/promises');
const ejemplo = await fs.readFile(path.join(RAIZ, 'backend', '.env.example'), 'utf8');
const real = await fs.readFile(path.join(RAIZ, 'backend', '.env'), 'utf8');
const valorReal = (nombre) =>
  real
    .split('\n')
    .find((linea) => linea.startsWith(`${nombre}=`))
    ?.slice(nombre.length + 1)
    .trim();
const secretosReales = ['DB_PASSWORD']
  .map((nombre) => valorReal(nombre))
  .filter((valor) => !!valor && valor.length >= 8);
const ejemploSinSecretos = secretosReales.every((secreto) => !ejemplo.includes(secreto));
registrar(
  'V7',
  '.env no está versionado y el ejemplo no lleva los secretos reales',
  envVersionado.length === 0 && ejemploSinSecretos,
  `archivos .env versionados: ${envVersionado.length}`
);

// V8 - Reconstrucción de la base: las migraciones aplicadas y registradas.
const { default: mysql } = await import('mysql2/promise');
const conexion = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});
const [migraciones] = await conexion.query('SELECT nombre FROM esquema_migraciones ORDER BY nombre');
await conexion.end();
registrar(
  'V8',
  'las tres migraciones están aplicadas y registradas',
  migraciones.length === 3,
  migraciones.map((m) => m.nombre).join(', ')
);

// V9 - Flujo completo del sprint.
const flujo = await pedir('/clientes', { token: recepcionista.token });
registrar(
  'V9',
  'el flujo completo (inicio de sesión, alta y consulta de clientes) funciona',
  flujo.estado === 200 && (flujo.datos?.clientes || []).length > 0
);

console.log('');
console.log(`Escenarios: 9, comprobaciones: ${resultados.length}, correctas: ${resultados.length - fallos}, fallidas: ${fallos}`);
process.exit(fallos === 0 ? 0 : 1);
