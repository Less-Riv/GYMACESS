// Pie de página del panel (Sprint 6, US-S6-02): cierre común de todas las
// pantallas autenticadas con un enlace al aviso de privacidad.
//
// No recibe props, no consulta la API y no conoce roles: se monta dentro del
// `Layout`, que es el contenedor común de las pantallas del panel, de modo que
// toda pantalla lo hereda automáticamente y toda pantalla nueva lo recibe sin
// trabajo adicional.
import { Link } from 'react-router-dom';

export default function PiePagina() {
  return (
    <footer className="panel-pie">
      <Link to="/privacidad" className="panel-pie-enlace">
        Aviso de privacidad
      </Link>
    </footer>
  );
}
