// Estado sin resultados del panel (Sprint 5, US-S5-06). Representa una
// consulta que no devolvió filas; nunca se usa para representar un error.
import { IconoVacio } from './iconos.jsx';

export default function SinResultados({
  mensaje = 'No hay resultados para mostrar',
  descripcion = '',
  children,
}) {
  return (
    <div className="panel-vacio">
      <span className="panel-vacio-icono">
        <IconoVacio />
      </span>
      <p className="panel-vacio-titulo">{mensaje}</p>
      {descripcion ? <p className="panel-vacio-descripcion">{descripcion}</p> : null}
      {children}
    </div>
  );
}
