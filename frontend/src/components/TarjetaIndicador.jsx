// Tarjeta de indicador del panel (Sprint 5, US-S5-01; FR-016).
// Presenta cada indicador con su etiqueta y valor; sin datos se muestra el
// cero con su etiqueta correspondiente. La lógica no cambia: mismas props
// (etiqueta, valor, sufijo) y mismo `role="group"`; solo se adopta el tema
// claro compartido.
export default function TarjetaIndicador({ etiqueta, valor, sufijo = '' }) {
  return (
    <div className="panel-indicador" role="group" aria-label={etiqueta}>
      <p className="panel-indicador-etiqueta">{etiqueta}</p>
      <p className="panel-indicador-valor">
        {valor}
        {sufijo ? <span className="panel-indicador-sufijo">{sufijo}</span> : null}
      </p>
    </div>
  );
}
