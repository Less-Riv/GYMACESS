// Página de rutinas (T031, US3; FR-007, FR-008, FR-009): listado con los
// ejercicios de cada rutina, alta y modificación para el entrenador de la
// carga; consulta en modo lectura para administrador y recepcionista.
// La lógica no cambia: mismos estados (rutinas, estado, editando, creando,
// detalle, mensaje, error), misma función cargar con sus parámetros, mismas
// funciones guardarNueva/guardarModificacion y los mismos permisos por rol
// (puedeEditar); solo se rediseña la presentación con el tema oscuro
// compartido (EncabezadoPagina, tarjetas, tablas y chips de tema.css).
import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  listarRutinas,
  crearRutina,
  modificarRutina,
  reemplazarEjercicios,
  listarMiCarga,
} from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import EncabezadoPagina from '../components/EncabezadoPagina.jsx';
import { IconoAlerta, IconoExito } from '../components/iconos.jsx';
import RutinaForm from '../components/RutinaForm.jsx';
import ObjetivosPanel from '../components/ObjetivosPanel.jsx';
import RegistroProgreso from '../components/RegistroProgreso.jsx';
import './Rutinas.css';

// Chip de estado según el valor del backend. Los valores no previstos
// quedan con el estilo neutro base del chip.
const CLASES_ESTADO = {
  activa: 'chip-activo',
  finalizada: 'chip-inactivo',
};

export default function Rutinas() {
  const { usuario } = useAuth();
  const [parametros] = useSearchParams();
  const clienteId = parametros.get('cliente_id') || '';

  const [rutinas, setRutinas] = useState([]);
  const [estado, setEstado] = useState('');
  const [editando, setEditando] = useState(null); // rutina en edición o null
  const [creando, setCreando] = useState(false);
  const [detalle, setDetalle] = useState(null); // rutina abierta o null
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const puedeEditar = usuario.rol === 'entrenador';

  // Carga vigente del entrenador: los clientes que puede atender.
  const [clientes, setClientes] = useState([]);
  const [cargandoClientes, setCargandoClientes] = useState(false);
  const [cargaLista, setCargaLista] = useState(!puedeEditar);
  const [errorClientes, setErrorClientes] = useState('');

  const cargar = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (clienteId) params.set('cliente_id', clienteId);
      if (estado) params.set('estado', estado);
      const consulta = params.toString();
      const respuesta = await listarRutinas(consulta ? `?${consulta}` : '');
      setRutinas(respuesta.rutinas);
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }, [clienteId, estado]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  // Carga del entrenador: los clientes que puede atender son los que tiene
  // asignados (asignación vigente). Se usa la misma API que la pantalla
  // Personal para ver los clientes de un entrenador: GET /api/personal/mi-carga
  // (el backend filtra por rol, FR-025; RN-19). Solo el entrenador consulta
  // esta ruta; los demás roles no pueden crear rutinas.
  const cargarClientes = useCallback(async () => {
    if (!puedeEditar) return;
    try {
      setCargandoClientes(true);
      const respuesta = await listarMiCarga();
      // /personal/mi-carga devuelve la ficha del entrenador con su lista de
      // clientes; solo interesan las asignaciones VIGENTES ('activa'), que
      // son las únicas con las que el backend permite crear rutinas (RN-19).
      const asignados = (respuesta.personal || [])
        .flatMap((ficha) => ficha.clientes || [])
        .filter((cliente) => cliente.estado === 'activa');
      // Un mismo cliente puede tener historial de asignaciones: se deja solo
      // la vigente de cada uno.
      const unicos = new Map();
      asignados.forEach((cliente) => unicos.set(cliente.id_cliente, cliente));
      setClientes([...unicos.values()]);
      setErrorClientes('');
    } catch (e) {
      setClientes([]);
      setErrorClientes(e.message);
    } finally {
      setCargandoClientes(false);
      setCargaLista(true);
    }
  }, [puedeEditar]);

  useEffect(() => {
    cargarClientes();
  }, [cargarClientes]);

  // Mientras la carga no ha terminado no se afirma que no haya clientes: el
  // formulario de alta solo se ofrece al entrenador (puedeEditar).
  const cargando = cargandoClientes || !cargaLista;
  const sinClientes = cargaLista && !cargandoClientes && !errorClientes && clientes.length === 0;

  async function guardarNueva(datos) {
    await crearRutina(datos);
    setCreando(false);
    setMensaje(`Rutina ${datos.nombre} creada correctamente.`);
    await cargar();
  }

  async function guardarModificacion(datos) {
    await modificarRutina(editando.id_rutina, {
      nombre: datos.nombre,
      descripcion: datos.descripcion,
    });
    await reemplazarEjercicios(editando.id_rutina, datos.ejercicios);
    setEditando(null);
    setMensaje(`Rutina ${datos.nombre} actualizada correctamente.`);
    await cargar();
  }

  return (
    <main className="pagina pagina-rutinas">
      <EncabezadoPagina titulo="Rutinas de entrenamiento">
        {clienteId && (
          <Link className="enlace" to={`/clientes/${clienteId}`}>
            Volver al cliente
          </Link>
        )}
      </EncabezadoPagina>

      <div className="contenido-pagina">
        {mensaje && (
          <div className="alerta alerta-exito" role="status">
            <IconoExito />
            <span className="alerta-texto">{mensaje}</span>
          </div>
        )}
        {error && (
          <div className="alerta alerta-error" role="alert">
            <IconoAlerta />
            <span className="alerta-texto">{error}</span>
            <button type="button" className="boton-reintentar" onClick={cargar}>
              Reintentar
            </button>
          </div>
        )}
        {errorClientes && (
          <div className="alerta alerta-error" role="alert">
            <IconoAlerta />
            <span className="alerta-texto">{errorClientes}</span>
            <button
              type="button"
              className="boton-reintentar"
              onClick={cargarClientes}
            >
              Reintentar
            </button>
          </div>
        )}

        <section className="tarjeta-oscura">
          <div className="filtros">
            <div className="campo">
              <label htmlFor="rutina-estado">Estado</label>
              <select
                id="rutina-estado"
                value={estado}
                onChange={(ev) => setEstado(ev.target.value)}
              >
                <option value="">Todos</option>
                <option value="activa">activa</option>
                <option value="finalizada">finalizada</option>
              </select>
            </div>
            {puedeEditar && (
              <button
                type="button"
                className="boton-primario"
                onClick={() => setCreando(!creando)}
              >
                {creando ? 'Ocultar formulario' : 'Nueva rutina'}
              </button>
            )}
          </div>
        </section>

        {creando && (
          <RutinaForm
            idCliente={clienteId}
            clientes={clientes}
            cargandoClientes={cargando}
            sinClientes={sinClientes}
            onGuardar={guardarNueva}
            onCancelar={() => setCreando(false)}
          />
        )}

        {editando && (
          <RutinaForm
            rutina={editando}
            onGuardar={guardarModificacion}
            onCancelar={() => setEditando(null)}
          />
        )}

        <section className="tarjeta-oscura">
          <div className="listado-cabecera">
            <h2>Rutinas</h2>
            <span className="listado-total">{rutinas.length}</span>
          </div>
          <div className="tabla-contenedor">
            <table className="tabla-oscura">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Cliente</th>
                  <th>Entrenador</th>
                  <th>Estado</th>
                  <th>Ejercicios</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {rutinas.map((rutina) => (
                  <tr key={rutina.id_rutina}>
                    <td>{rutina.nombre}</td>
                    <td>
                      {rutina.nombre_cliente} {rutina.apellido_cliente}
                    </td>
                    <td>{rutina.nombre_entrenador}</td>
                    <td>
                      <span className={`chip ${CLASES_ESTADO[rutina.estado] || ''}`}>
                        {rutina.estado}
                      </span>
                    </td>
                    <td>{rutina.ejercicios.length}</td>
                    <td>
                      <span className="acciones-celda">
                        <button
                          type="button"
                          className="boton-mini"
                          onClick={() =>
                            setDetalle(detalle?.id_rutina === rutina.id_rutina ? null : rutina)
                          }
                        >
                          {detalle?.id_rutina === rutina.id_rutina ? 'Ocultar' : 'Ver ejercicios'}
                        </button>
                        {puedeEditar && (
                          <button
                            type="button"
                            className="boton-mini"
                            onClick={() => setEditando(rutina)}
                          >
                            Modificar
                          </button>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
                {rutinas.length === 0 && (
                  <tr>
                    <td colSpan={6}>No hay rutinas registradas.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {detalle && (
          <section className="tarjeta-oscura">
            <h2>{detalle.nombre} · ejercicios</h2>
            <div className="tabla-contenedor">
              <table className="tabla-oscura">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Series</th>
                    <th>Repeticiones</th>
                    <th>Carga</th>
                    <th>Instrucciones</th>
                  </tr>
                </thead>
                <tbody>
                  {detalle.ejercicios.map((ejercicio, indice) => (
                    <tr key={ejercicio.id_ejercicio_rutina || indice}>
                      <td>{ejercicio.orden || indice + 1}</td>
                      <td>{ejercicio.nombre}</td>
                      <td>{ejercicio.series ?? '—'}</td>
                      <td>{ejercicio.repeticiones || '—'}</td>
                      <td>{ejercicio.carga || '—'}</td>
                      <td>{ejercicio.instrucciones || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Objetivos y progresos del cliente (US-S3-04): operativos solo para
            el entrenador de la carga; los demás roles los consultan en modo
            lectura. */}
        {clienteId && (
          <>
            <ObjetivosPanel idCliente={clienteId} soloLectura={!puedeEditar} />
            {puedeEditar && <RegistroProgreso idCliente={clienteId} />}
          </>
        )}
      </div>
    </main>
  );
}
