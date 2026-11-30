// Configuración de navegación del panel (Sprint 5, US-S5-02).
// Fuente única de las secciones del menú y de su condición de visibilidad por
// rol. Las condiciones se copiaron literalmente del enrutado que ya existía en
// `App.jsx`: no se amplían ni se restringen. Ocultar una sección es solo UX;
// la autoridad de los permisos es el backend (principio V de la constitución).

export const MODULOS = [
  {
    titulo: 'Personas',
    items: [
      {
        ruta: '/clientes',
        nombre: 'Clientes',
        descripcion: 'Ficha, membresías y seguimiento de cada cliente.',
        visible: (rol) => rol === 'administrador' || rol === 'recepcionista' || rol === 'entrenador',
        icono: 'personas',
      },
      {
        ruta: '/usuarios',
        nombre: 'Usuarios',
        descripcion: 'Cuentas del personal y asignación de roles.',
        visible: (rol) => rol === 'administrador',
        icono: 'usuarios',
      },
      {
        ruta: '/entrenadores',
        nombre: 'Entrenadores',
        descripcion: 'Directorio de entrenadores y disponibilidad.',
        visible: (rol) => rol === 'administrador',
        icono: 'entrenadores',
      },
      {
        ruta: '/personal',
        nombre: 'Personal',
        descripcion: 'Carga de entrenadores y asignaciones.',
        visible: (rol) => rol === 'administrador' || rol === 'recepcionista',
        icono: 'personal',
      },
    ],
  },
  {
    titulo: 'Membresías y pagos',
    items: [
      {
        ruta: '/tipos-membresia',
        nombre: 'Tipos de membresía',
        descripcion: 'Planes, precios y duración de cada membresía.',
        visible: (rol) => rol === 'administrador',
        icono: 'tipos',
      },
      {
        ruta: '/membresias',
        nombre: 'Membresías',
        descripcion: 'Altas, renovaciones y vigencias.',
        visible: (rol) => rol === 'administrador' || rol === 'recepcionista' || rol === 'entrenador',
        icono: 'membresias',
      },
      {
        ruta: '/pagos',
        nombre: 'Pagos',
        descripcion: 'Registro y consulta de pagos.',
        visible: (rol) => rol === 'administrador' || rol === 'recepcionista',
        icono: 'pagos',
      },
    ],
  },
  {
    titulo: 'Control de acceso',
    items: [
      {
        ruta: '/punto-acceso',
        nombre: 'Punto de acceso',
        descripcion: 'Control de entrada con rostro o código.',
        visible: (rol) => rol === 'administrador' || rol === 'recepcionista',
        icono: 'acceso',
      },
      {
        ruta: '/accesos',
        nombre: 'Accesos',
        descripcion: 'Historial de entradas al gimnasio.',
        visible: (rol) => rol === 'administrador' || rol === 'recepcionista' || rol === 'entrenador',
        icono: 'accesos',
      },
    ],
  },
  {
    titulo: 'Entrenamiento y análisis',
    items: [
      {
        ruta: '/rutinas',
        nombre: 'Rutinas',
        descripcion: 'Plantillas de rutinas y ejercicios.',
        visible: (rol) => rol === 'administrador' || rol === 'recepcionista' || rol === 'entrenador',
        icono: 'rutinas',
      },
      {
        ruta: '/dashboard',
        nombre: 'Dashboard',
        descripcion: 'Indicadores de socios, ingresos y accesos.',
        visible: (rol) => rol === 'administrador',
        icono: 'dashboard',
      },
      {
        ruta: '/reportes',
        nombre: 'Reportes',
        descripcion: 'Clientes, membresías, pagos, adeudos y accesos.',
        visible: (rol) => rol === 'administrador',
        icono: 'reportes',
      },
    ],
  },
  {
    titulo: 'Cuenta',
    items: [
      {
        ruta: '/mi-cuenta',
        nombre: 'Mi cuenta',
        descripcion: 'Tu perfil, tu membresía y tu entrenamiento.',
        visible: (rol) => rol === 'cliente',
        icono: 'cuenta',
      },
    ],
  },
];

// Título legible de cada pantalla del panel (barra superior).
export const TITULOS_PANEL = {
  '/': 'Inicio',
  '/clientes': 'Clientes',
  '/usuarios': 'Usuarios',
  '/entrenadores': 'Entrenadores',
  '/personal': 'Personal',
  '/tipos-membresia': 'Tipos de membresía',
  '/membresias': 'Membresías',
  '/pagos': 'Pagos',
  '/punto-acceso': 'Punto de acceso',
  '/accesos': 'Accesos',
  '/rutinas': 'Rutinas',
  '/dashboard': 'Dashboard',
  '/reportes': 'Reportes',
  '/mi-cuenta': 'Mi cuenta',
};

// Devuelve los grupos con las secciones visibles para el rol indicado.
export function gruposVisibles(rol) {
  return MODULOS.map((grupo) => ({
    ...grupo,
    items: grupo.items.filter((item) => item.visible(rol)),
  })).filter((grupo) => grupo.items.length > 0);
}
