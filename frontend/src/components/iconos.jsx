// Iconos SVG en línea compartidos por el panel (Sprint 5).
// Solo presentación: sin librerías externas y con `aria-hidden` porque
// siempre acompañan a un texto visible o a un botón con texto alternativo.

const TRAZO = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

// Mismo icono de mancuerna del logo de la pantalla de login.
export function IconoMancuerna() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="1.6" y="8.6" width="3.2" height="6.8" rx="1.1" />
      <rect x="19.2" y="8.6" width="3.2" height="6.8" rx="1.1" />
      <rect x="5.6" y="10.4" width="12.8" height="3.2" rx="1.6" />
    </svg>
  );
}

// Círculo con signo de exclamación: avisos de error.
export function IconoAlerta() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.6v5.2" />
      <circle cx="12" cy="16.3" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Círculo con palomita: avisos de éxito.
export function IconoExito() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.3 12.4 2.5 2.5 4.9-5.2" />
    </svg>
  );
}

// Círculo con punto: avisos informativos.
export function IconoInfo() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.2" />
      <circle cx="12" cy="7.9" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Tres barras horizontales: botón del menú en pantallas pequeñas.
export function IconoMenu() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

// Equis: cerrar el menú superpuesto.
export function IconoCerrar() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

// Lupa: buscar.
export function IconoBuscar() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <circle cx="11" cy="11" r="6.4" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

// Flecha hacia arriba: tendencia positiva.
export function IconoTendenciaAlza() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M4 16.5 10 10l4 4 6-6.5" />
      <path d="M15.5 7.5H20v4.5" />
    </svg>
  );
}

// Flecha hacia abajo: tendencia negativa.
export function IconoTendenciaBaja() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M4 7.5 10 14l4-4 6 6.5" />
      <path d="M15.5 16.5H20V12" />
    </svg>
  );
}

// Portapapeles vacío: estado sin resultados.
export function IconoVacio() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <rect x="4.5" y="4.5" width="15" height="16" rx="2.5" />
      <path d="M9 4.5V3.8A1.3 1.3 0 0 1 10.3 2.5h3.4A1.3 1.3 0 0 1 15 3.8v.7" />
      <path d="M8.5 11h7M8.5 15h4.5" />
    </svg>
  );
}

// Salida: cerrar sesión.
export function IconoSalir() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M14 4.5H7A2 2 0 0 0 5 6.5v11a2 2 0 0 0 2 2h7" />
      <path d="M17 8.5 20.5 12 17 15.5" />
      <path d="M10.5 12h10" />
    </svg>
  );
}

// Usuario: perfil y cuentas.
export function IconoUsuario() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <circle cx="12" cy="8.2" r="3.4" />
      <path d="M5.5 19.5c1-3.4 3.6-5.2 6.5-5.2 1.3 0 2.5.4 3.5 1" />
      <path d="m15.6 17.4 1.8 1.8 3.3-3.6" />
    </svg>
  );
}

/* --- Iconos de las secciones del menú lateral ---------------------------- */

// Personas: clientes.
export function IconoPersonas() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c.9-3 3-4.6 5.5-4.6s4.6 1.6 5.5 4.6" />
      <path d="M16 5.6a3 3 0 0 1 0 5.6" />
      <path d="M17.6 14.7c2 .5 3.4 1.9 3.9 4.3" />
    </svg>
  );
}

// Usuarios: cuentas del personal.
export function IconoUsuarios() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <circle cx="10" cy="8" r="3.4" />
      <path d="M4 19.2c1-3.2 3.4-4.9 6-4.9 1.1 0 2.2.3 3.1.8" />
      <path d="m15 16.8 2 2 3.6-3.9" />
    </svg>
  );
}

// Entrenadores: mancuernas.
export function IconoEntrenadores() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M7 9v6M4.8 10.2v3.6M17 9v6M19.2 10.2v3.6M7 12h10" />
    </svg>
  );
}

// Personal: ficha de empleado.
export function IconoPersonal() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="12" cy="10" r="2.3" />
      <path d="M8.2 17c.7-1.9 2.1-2.9 3.8-2.9s3.1 1 3.8 2.9" />
    </svg>
  );
}

// Tipos de membresía: etiqueta.
export function IconoTiposMembresia() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M11.5 3.5h7a2 2 0 0 1 2 2v7L11 18l-7.5-7.5 8-7Z" />
      <circle cx="16.7" cy="7.3" r="1.3" />
    </svg>
  );
}

// Membresías: tarjeta de socio.
export function IconoMembresias() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <rect x="3" y="6" width="18" height="12" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M7 14.5h5" />
    </svg>
  );
}

// Pagos: tarjeta de crédito.
export function IconoPagos() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <rect x="3" y="6.5" width="18" height="11" rx="2.5" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6.5 12h.01M17.5 12h.01" />
    </svg>
  );
}

// Punto de acceso: lector de rostro.
export function IconoPuntoAcceso() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M4 8.5V6a2 2 0 0 1 2-2h2.5" />
      <path d="M15.5 4H18a2 2 0 0 1 2 2v2.5" />
      <path d="M20 15.5V18a2 2 0 0 1-2 2h-2.5" />
      <path d="M8.5 20H6a2 2 0 0 1-2-2v-2.5" />
      <circle cx="12" cy="10.8" r="2.2" />
      <path d="M8.6 16.4c.7-1.5 2-2.3 3.4-2.3s2.7.8 3.4 2.3" />
    </svg>
  );
}

// Accesos: historial de entradas.
export function IconoAccesos() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" strokeWidth="2.6" />
    </svg>
  );
}

// Rutinas: calendario de entrenamiento.
export function IconoRutinas() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5h17M8 3.2v3.4M16 3.2v3.4" />
      <path d="m9 14.6 2.1 2.1 3.9-4" />
    </svg>
  );
}

// Dashboard: barras de indicadores.
export function IconoDashboard() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M4 20h16" />
      <path d="M7 17v-5M12 17V8M17 17v-7" strokeWidth="2.2" />
    </svg>
  );
}

// Reportes: documento.
export function IconoReportes() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <path d="M6 3.5h8l4 4v13H6z" />
      <path d="M14 3.5v4h4" />
      <path d="M9 12h6M9 15.5h6" />
    </svg>
  );
}

// Mi cuenta: perfil del cliente.
export function IconoMiCuenta() {
  return (
    <svg viewBox="0 0 24 24" {...TRAZO}>
      <circle cx="12" cy="8.2" r="3.4" />
      <path d="M5.5 19.5c1-3.4 3.6-5.2 6.5-5.2 1.3 0 2.5.4 3.5 1" />
      <path d="m15.6 17.4 1.8 1.8 3.3-3.6" />
    </svg>
  );
}
