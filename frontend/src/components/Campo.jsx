// Campo de formulario base del panel (Sprint 5, US-S5-01).
// Asocia la etiqueta visible al control y muestra el error junto al campo.
// No valida reglas de negocio: solo presenta el mensaje que recibe la pantalla.
import { useId } from 'react';

export default function Campo({
  etiqueta,
  tipo = 'text',
  valor = '',
  alCambiar,
  error = '',
  ayuda = '',
  opciones = null,
  placeholder = '',
  deshabilitado = false,
  requerido = false,
  autoComplete,
  name,
}) {
  const id = useId();
  const idError = `${id}-error`;
  const idAyuda = `${id}-ayuda`;

  const describen = [error ? idError : null, ayuda ? idAyuda : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="panel-campo">
      <label className="panel-campo-etiqueta" htmlFor={id}>
        {etiqueta}
        {requerido ? (
          <span className="panel-campo-requerido" aria-hidden="true">
            {' *'}
          </span>
        ) : null}
      </label>

      {opciones ? (
        <select
          id={id}
          className="panel-campo-control"
          value={valor}
          onChange={(evento) => alCambiar?.(evento.target.value)}
          disabled={deshabilitado}
          required={requerido}
          name={name}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describen || undefined}
        >
          {opciones.map((opcion) => (
            <option key={opcion.valor} value={opcion.valor}>
              {opcion.texto}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          className="panel-campo-control"
          type={tipo}
          value={valor}
          onChange={(evento) => alCambiar?.(evento.target.value)}
          placeholder={placeholder}
          disabled={deshabilitado}
          required={requerido}
          name={name}
          autoComplete={autoComplete}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describen || undefined}
        />
      )}

      {error ? (
        <p className="panel-campo-error" id={idError}>
          {error}
        </p>
      ) : null}

      {ayuda ? (
        <p className="panel-campo-ayuda" id={idAyuda}>
          {ayuda}
        </p>
      ) : null}
    </div>
  );
}
