// Formulario de alta y modificación de rutinas (T030, US3; FR-007, FR-008).
// La lista de ejercicios se envía y se reemplaza en su conjunto (FR-008).
// Al crear, el cliente es obligatorio: el backend exige id_cliente (RN-18) y
// solo el entrenador con la carga vigente puede crearla (FR-004). El cliente
// se elige entre los asignados al entrenador de la carga; al modificar no se
// muestra porque el backend solo admite cambios de nombre y descripción.
import { useEffect, useState } from 'react';
import EjercicioForm from './EjercicioForm.jsx';
import { IconoAlerta, IconoInfo } from './iconos.jsx';

const EJERCICIO_VACIO = { nombre: '', series: '', repeticiones: '', carga: '', instrucciones: '' };

export default function RutinaForm({
  rutina,
  idCliente,
  clientes = [],
  cargandoClientes = false,
  sinClientes = false,
  onGuardar,
  onCancelar,
}) {
  const esNueva = !rutina;
  const [nombre, setNombre] = useState(rutina?.nombre || '');
  const [descripcion, setDescripcion] = useState(rutina?.descripcion || '');
  const [clienteId, setClienteId] = useState('');
  const [error, setError] = useState('');
  const [ejercicios, setEjercicios] = useState(
    rutina?.ejercicios?.length ? rutina.ejercicios.map(limpiarEjercicio) : [{ ...EJERCICIO_VACIO }]
  );

  // El cliente elegido se conserva aunque la lista llegue después; si la
  // pantalla abrió con ?cliente_id=, ese cliente queda preseleccionado.
  useEffect(() => {
    if (!esNueva) return;
    const estaAsignado = (id) =>
      clientes.some((cliente) => String(cliente.id_cliente) === String(id));
    setClienteId((anterior) => {
      if (anterior && estaAsignado(anterior)) return anterior;
      if (idCliente && estaAsignado(idCliente)) return String(idCliente);
      return '';
    });
  }, [clientes, idCliente, esNueva]);

  function limpiarEjercicio(ejercicio) {
    return {
      nombre: ejercicio.nombre || '',
      series: ejercicio.series ?? '',
      repeticiones: ejercicio.repeticiones ?? '',
      carga: ejercicio.carga ?? '',
      instrucciones: ejercicio.instrucciones ?? '',
    };
  }

  function cambiarEjercicio(indice, nuevo) {
    setEjercicios((anterior) =>
      anterior.map((ejercicio, i) => (i === indice ? nuevo : ejercicio))
    );
  }

  function quitarEjercicio(indice) {
    setEjercicios((anterior) => anterior.filter((_ejercicio, i) => i !== indice));
  }

  async function enviar(ev) {
    ev.preventDefault();
    if (esNueva && !clienteId) {
      setError('Selecciona el cliente de la rutina');
      return;
    }
    // Se envían solo los campos con valor; el backend valida RN-18.
    const lista = ejercicios.map((ejercicio) => ({
      nombre: ejercicio.nombre.trim(),
      series: ejercicio.series === '' ? null : Number(ejercicio.series),
      repeticiones: ejercicio.repeticiones?.trim() || null,
      carga: ejercicio.carga?.trim() || null,
      instrucciones: ejercicio.instrucciones?.trim() || null,
    }));
    try {
      await onGuardar({
        nombre: nombre.trim(),
        descripcion: descripcion.trim() || null,
        ejercicios: lista,
        // Al modificar el backend ignora id_cliente: solo admite nombre y
        // descripción (validarRutinaParcial).
        ...(esNueva ? { id_cliente: Number(clienteId) } : {}),
      });
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }

  const sinClientesFinal = esNueva && sinClientes;

  return (
    <form className="tarjeta-oscura formulario" onSubmit={enviar}>
      <h2>{rutina ? 'Modificar rutina' : 'Nueva rutina'}</h2>
      {error && (
        <div className="alerta alerta-error" role="alert">
          <IconoAlerta />
          <span className="alerta-texto">{error}</span>
        </div>
      )}
      {esNueva && (
        <div className="campo">
          <label htmlFor="rutina-cliente">Cliente</label>
          <select
            id="rutina-cliente"
            value={clienteId}
            onChange={(ev) => setClienteId(ev.target.value)}
            required
            disabled={cargandoClientes || sinClientesFinal}
          >
            <option value="">
              {cargandoClientes ? 'Cargando clientes…' : 'Selecciona un cliente'}
            </option>
            {clientes.map((cliente) => (
              <option key={cliente.id_cliente} value={cliente.id_cliente}>
                {cliente.nombre}
              </option>
            ))}
          </select>
          {sinClientesFinal && (
            <div className="alerta alerta-info" role="status">
              <IconoInfo />
              <span className="alerta-texto">No tienes clientes asignados</span>
            </div>
          )}
        </div>
      )}
      <div className="campo">
        <label htmlFor="rutina-nombre">Nombre</label>
        <input
          id="rutina-nombre"
          type="text"
          value={nombre}
          maxLength={80}
          onChange={(ev) => setNombre(ev.target.value)}
          required
        />
      </div>
      <div className="campo">
        <label htmlFor="rutina-descripcion">Descripción</label>
        <input
          id="rutina-descripcion"
          type="text"
          value={descripcion}
          maxLength={255}
          onChange={(ev) => setDescripcion(ev.target.value)}
        />
      </div>

      <h3>Ejercicios</h3>
      {ejercicios.map((ejercicio, indice) => (
        <EjercicioForm
          key={indice}
          indice={indice}
          ejercicio={ejercicio}
          alCambiar={(nuevo) => cambiarEjercicio(indice, nuevo)}
          alQuitar={ejercicios.length > 1 ? () => quitarEjercicio(indice) : null}
        />
      ))}
      <button
        type="button"
        className="boton-secundario"
        onClick={() => setEjercicios((anterior) => [...anterior, { ...EJERCICIO_VACIO }])}
      >
        Agregar ejercicio
      </button>

      <div className="form-acciones">
        <button
          type="submit"
          className="boton-primario"
          disabled={sinClientesFinal || cargandoClientes}
        >
          Guardar rutina
        </button>
        <button type="button" className="boton-secundario" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
