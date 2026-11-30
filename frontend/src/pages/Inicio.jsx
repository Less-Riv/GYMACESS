// Inicio del panel (Sprint 5, US-S5-02): pantalla de bienvenida con acceso
// rápido a las secciones permitidas para el rol del usuario. Reemplaza a la
// antigua pantalla de módulos; la navegación completa está en la barra lateral.
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { gruposVisibles } from '../config/navegacion.js';
import {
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
} from '../components/iconos.jsx';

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

export default function Inicio() {
  const { usuario } = useAuth();
  const grupos = gruposVisibles(usuario?.rol);

  const secciones = grupos.flatMap((grupo) => grupo.items);

  return (
    <>
      <section className="panel-inicio-bienvenida">
        <h1>Hola, {usuario?.nombre}</h1>
        <p>
          Elige una sección del menú lateral para empezar. Solo aparecen las secciones
          disponibles para tu rol.
        </p>
      </section>

      <section className="panel-inicio-rejilla">
        {secciones.map((item) => {
          const Icono = ICONOS[item.icono];
          return (
            <Link className="panel-inicio-tarjeta" to={item.ruta} key={item.ruta}>
              <span className="panel-inicio-tarjeta-icono" aria-hidden="true">
                {Icono ? <Icono /> : null}
              </span>
              <span className="panel-inicio-tarjeta-nombre">{item.nombre}</span>
              <span className="panel-inicio-tarjeta-descripcion">{item.descripcion}</span>
            </Link>
          );
        })}
      </section>
    </>
  );
}
