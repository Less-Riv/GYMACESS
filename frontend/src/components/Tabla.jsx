// Tabla base del panel (Sprint 5, US-S5-01): cabecera fija, resalte de fila,
// desplazamiento interno y estado vacío uniforme. Es de presentación: recibe
// las filas ya cargadas y avisa al padre cuando cambia la página.
import Cargando from './Cargando.jsx';
import SinResultados from './SinResultados.jsx';

export default function Tabla({
  columnas = [],
  filas = [],
  claveFila = null,
  renderCelda = null,
  vacio = 'No hay resultados para mostrar',
  cargando = false,
  children,
}) {
  if (cargando) {
    return <Cargando mensaje="Cargando información…" />;
  }

  if (filas.length === 0) {
    return <SinResultados mensaje={vacio} />;
  }

  return (
    <>
      <div className="panel-tabla-contenedor">
        <table className="panel-tabla">
          <thead>
            <tr>
              {columnas.map((columna) => (
                <th key={columna.clave} scope="col" style={columna.ancho ? { width: columna.ancho } : undefined}>
                  {columna.etiqueta}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((fila, indice) => (
              <tr key={claveFila ? claveFila(fila) : (fila.id ?? indice)}>
                {columnas.map((columna) => (
                  <td key={columna.clave}>
                    {renderCelda
                      ? renderCelda(fila, columna)
                      : (fila[columna.clave] ?? '—')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {children}
    </>
  );
}
