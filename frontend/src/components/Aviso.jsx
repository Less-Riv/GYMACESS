// Aviso base del panel (Sprint 5, US-S5-06): mensajes de error, éxito o
// información con la acción opcional de reintentar. Nunca muestra información
// técnica interna: el mensaje lo entrega la pantalla.
import Boton from './Boton.jsx';
import { IconoAlerta, IconoExito, IconoInfo } from './iconos.jsx';

const ICONOS = {
  error: IconoAlerta,
  exito: IconoExito,
  info: IconoInfo,
};

export default function Aviso({ tipo = 'info', mensaje, alReintentar, children }) {
  const Icono = ICONOS[tipo] ?? IconoInfo;

  return (
    <div className={`panel-aviso panel-aviso--${tipo}`} role="status">
      <span className="panel-aviso-icono">
        <Icono />
      </span>
      <div>
        <p className="panel-aviso-texto">{mensaje}</p>
        {children}
        {alReintentar ? (
          <div className="panel-aviso-acciones">
            <Boton tipo="secundario" texto="Reintentar" onClick={alReintentar} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
