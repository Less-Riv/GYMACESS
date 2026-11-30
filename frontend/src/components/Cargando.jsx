// Estado de carga del panel (Sprint 5, US-S5-06).
export default function Cargando({ mensaje = 'Cargando…', alto = 'medio' }) {
  return (
    <div className={`panel-cargando panel-cargando--${alto}`} role="status" aria-live="polite">
      <span className="panel-cargando-giro" aria-hidden="true" />
      <span>{mensaje}</span>
    </div>
  );
}
