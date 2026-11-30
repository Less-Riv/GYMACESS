// Botón base del panel (Sprint 5, US-S5-01; contrato en
// specs/005-rediseno-visual-panel/contracts/componentes-ui.md).
// Solo presentación: no valida reglas ni conoce permisos.
import { useId } from 'react';

export default function Boton({
  children,
  texto,
  tipo = 'secundario',
  onClick,
  deshabilitado = false,
  tipoBoton = 'button',
  icono = null,
  textoAlternativoIcono = null,
  anchoCompleto = false,
}) {
  const idIcono = useId();
  const contenido = children ?? texto;

  const clases = ['panel-boton', `panel-boton--${tipo}`];
  if (anchoCompleto) clases.push('panel-boton--ancho');

  return (
    <button
      type={tipoBoton}
      className={clases.join(' ')}
      onClick={onClick}
      disabled={deshabilitado}
      aria-describedby={textoAlternativoIcono && icono ? idIcono : undefined}
    >
      {icono ? (
        <span className="panel-boton-icono" id={idIcono} aria-hidden="true">
          {icono}
        </span>
      ) : null}
      {contenido}
    </button>
  );
}
