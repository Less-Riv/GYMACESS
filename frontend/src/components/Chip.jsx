// Chip base del panel (Sprint 5, US-S5-01): representa estados con el mismo
// lenguaje visual en todas las pantallas (activa, vencida, autorizada...).
export default function Chip({ texto, tono = 'neutro' }) {
  return <span className={`panel-chip panel-chip--${tono}`}>{texto}</span>;
}
