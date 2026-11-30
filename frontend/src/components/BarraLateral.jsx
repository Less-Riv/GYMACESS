// Barra lateral del panel (Sprint 5, US-S5-02).
// Muestra únicamente las secciones permitidas para el rol activo: la
// visibilidad es UX, la autoridad de los permisos es el backend.
import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { gruposVisibles } from '../config/navegacion.js';
import {
  IconoMancuerna,
  IconoPersonas,
  IconoUsuarios,
  IconoEntrenadores,
  IconoPersonal,
  IconoTiposMembresia,
  IconoMembresias,
  IconoPagos,
  IconoPuntoAcceso,
  IconoAccesos,
  IconoRutinas,
  IconoDashboard,
  IconoReportes,
  IconoMiCuenta,
} from './iconos.jsx';

const ICONOS = {
  personas: IconoPersonas,
  usuarios: IconoUsuarios,
  entrenadores: IconoEntrenadores,
  personal: IconoPersonal,
  tipos: IconoTiposMembresia,
  membresias: IconoMembresias,
  pagos: IconoPagos,
  acceso: IconoPuntoAcceso,
  accesos: IconoAccesos,
  rutinas: IconoRutinas,
  dashboard: IconoDashboard,
  reportes: IconoReportes,
  cuenta: IconoMiCuenta,
};

export default function BarraLateral({ rol, abierta = false, alCerrar }) {
  const ubicacion = useLocation();
  const grupos = gruposVisibles(rol);

  // Con el menú abierto en móvil, Escape lo cierra.
  useEffect(() => {
    if (!abierta) return undefined;
    function alTeclear(evento) {
      if (evento.key === 'Escape') alCerrar?.();
    }
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [abierta, alCerrar]);

  return (
    <>
      <div
        className={`panel-lateral-velo${abierta ? ' visible' : ''}`}
        onClick={alCerrar}
        aria-hidden="true"
      />
      <nav
        className={`panel-lateral${abierta ? ' abierta' : ''}`}
        aria-label="Secciones del panel"
      >
        <div className="panel-lateral-marca">
          <span className="panel-lateral-logo" aria-hidden="true">
            <IconoMancuerna />
          </span>
          <span className="panel-lateral-nombre">
            Gym<span>Access</span>
          </span>
        </div>

        {grupos.map((grupo) => (
          <div className="panel-lateral-grupo" key={grupo.titulo}>
            <p className="panel-lateral-grupo-titulo">{grupo.titulo}</p>
            {grupo.items.map((item) => {
              const Icono = ICONOS[item.icono];
              const activo = ubicacion.pathname === item.ruta;
              return (
                <NavLink
                  key={item.ruta}
                  to={item.ruta}
                  className={`panel-lateral-enlace${activo ? ' activo' : ''}`}
                  aria-current={activo ? 'page' : undefined}
                  onClick={alCerrar}
                >
                  <span className="panel-lateral-icono" aria-hidden="true">
                    {Icono ? <Icono /> : null}
                  </span>
                  <span>{item.nombre}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>
    </>
  );
}
