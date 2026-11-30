// Modal de confirmación para acciones sensibles (Sprint 5; principio XI de la
// constitución: confirmar antes de acciones que modifican información).
// La lógica no cambia (cierre con Escape y callbacks); solo se adapta al
// tema claro del panel con los componentes compartidos.
import { useEffect } from 'react';
import Boton from './Boton.jsx';

export default function ModalConfirmacion({
  titulo,
  mensaje,
  alConfirmar,
  alCancelar,
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
}) {
  // Cerrar con la tecla Escape mejora la accesibilidad.
  useEffect(() => {
    function alTeclear(evento) {
      if (evento.key === 'Escape') alCancelar();
    }
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, [alCancelar]);

  return (
    <div
      className="panel-modal-fondo"
      role="dialog"
      aria-modal="true"
      aria-label={titulo}
      onClick={alCancelar}
    >
      <div className="panel-modal-caja" onClick={(evento) => evento.stopPropagation()}>
        <h2>{titulo}</h2>
        <p className="panel-modal-mensaje">{mensaje}</p>
        <div className="panel-modal-acciones">
          <Boton tipo="primario" texto={textoConfirmar} onClick={alConfirmar} />
          <Boton tipo="secundario" texto={textoCancelar} onClick={alCancelar} />
        </div>
      </div>
    </div>
  );
}
