// Página pública del aviso de privacidad (Sprint 6, US-S6-01 y US-S6-03-A).
// Se enruta en `/privacidad` fuera del `Layout` y sin `RutaProtegida`, de modo
// que cualquier visitante pueda consultarla sin iniciar sesión.
//
// No consulta la API ni requiere sesión: todo su contenido viene del módulo
// `config/avisoPrivacidad.js`, que es la fuente única del texto, la versión,
// la fecha y los marcadores de dato pendiente.
import { Link } from 'react-router-dom';
import {
  APARTADOS_AVISO,
  FECHA_ACTUALIZACION_AVISO,
  TITULO_AVISO,
  VERSION_AVISO,
} from '../config/avisoPrivacidad.js';

export default function AvisoPrivacidad() {
  return (
    <main className="pagina-privacidad">
      <article className="aviso-privacidad">
        <header className="aviso-privacidad-cabecera">
          <h1>{TITULO_AVISO}</h1>
          <p className="aviso-privacidad-meta">
            Versión {VERSION_AVISO} · Última actualización: {FECHA_ACTUALIZACION_AVISO}
          </p>
          <p className="aviso-privacidad-advertencia">
            Este documento es una propuesta base para un proyecto académico. Antes de usar el
            sistema con personas reales debe revisarlo el responsable del tratamiento o un asesor
            legal y adecuarlo a la ley vigente de protección de datos personales en posesión de
            particulares.
          </p>
        </header>

        {/* Los diez apartados del aviso, en el orden del documento. Cada uno
            lleva su `id` para poder enlazarlo de forma individual. */}
        {APARTADOS_AVISO.map((apartado) => (
          <section key={apartado.id} id={apartado.id} className="aviso-privacidad-apartado">
            <h2>{apartado.titulo}</h2>
            {apartado.parrafos.map((parrafo, indice) => (
              <p key={`${apartado.id}-${indice}`}>{parrafo}</p>
            ))}
          </section>
        ))}

        <footer className="aviso-privacidad-pie">
          <Link to="/login" className="aviso-privacidad-enlace">
            Volver al inicio de sesión
          </Link>
        </footer>
      </article>
    </main>
  );
}
