// Barra superior del panel (Sprint 5, US-S5-02): marca, título de la
// pantalla, identidad del usuario y cierre de sesión.
import { useAuth } from '../context/AuthContext.jsx';
import Boton from './Boton.jsx';
import { IconoMenu, IconoSalir } from './iconos.jsx';

export default function BarraSuperior({ titulo = '', children, alAbrirMenu }) {
  const { usuario, cerrarSesion } = useAuth();

  const iniciales = (usuario?.nombre ?? '')
    .trim()
    .split(/\s+/)
    .map((parte) => parte[0] || '')
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const rol = usuario?.rol ?? '';

  return (
    <header className="panel-superior">
      <div className="panel-superior-izquierda">
        {alAbrirMenu ? (
          <button
            type="button"
            className="panel-lateral-boton"
            onClick={alAbrirMenu}
            aria-label="Abrir el menú de secciones"
          >
            <IconoMenu />
          </button>
        ) : null}
        {titulo ? <h1 className="panel-superior-titulo">{titulo}</h1> : null}
      </div>

      <div className="panel-superior-derecha">
        {children}
        {usuario ? (
          <div className="panel-usuario">
            <span className="panel-usuario-iniciales" aria-hidden="true">
              {iniciales}
            </span>
            <span className="panel-usuario-datos">
              <span className="panel-usuario-nombre">{usuario.nombre}</span>
              <span className="panel-usuario-rol">{rol}</span>
            </span>
          </div>
        ) : null}
        <Boton
          tipo="fantasma"
          icono={<IconoSalir />}
          texto="Cerrar sesión"
          onClick={cerrarSesion}
        />
      </div>
    </header>
  );
}
