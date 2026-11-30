// Inicio del panel (Sprint 5, US-S5-03; FR-016, FR-017, FR-031, FR-032).
// Resumen tipo dashboard: saludo con la fecha, tarjetas de indicadores con
// tendencia, gráfica de barras y listas del lado derecho, más accesos rápidos.
//
// El contenido depende del rol y se arma SOLO con los endpoints que ya existen
// en el backend: /dashboard, /accesos, /membresias, /reportes/pagos, /clientes,
// /asignaciones, /rutinas y /clientes/mi-cuenta. No se modifica el backend.
//
//  * Administrador: indicadores completos, gráfica de accesos, lista de últimos
//    accesos y de membresías por vencer.
//  * Recepcionista: sin ingresos (no consulta los reportes) y con la gráfica de
//    accesos.
//  * Entrenador: solo sus clientes y sus rutinas.
//  * Cliente: su membresía y el acceso a "Mi cuenta".
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { obtenerDashboard, pedir } from '../services/api.js';
import Aviso from '../components/Aviso.jsx';
import Boton from '../components/Boton.jsx';
import Cargando from '../components/Cargando.jsx';
import Chip from '../components/Chip.jsx';
import SinResultados from '../components/SinResultados.jsx';
import {
  IconoAccesos,
  IconoMembresias,
  IconoPagos,
  IconoPersonas,
  IconoRutinas,
  IconoTendenciaAlza,
  IconoTendenciaBaja,
} from '../components/iconos.jsx';
import './Inicio.css';

// Una membresía "próxima a vencer" lo es dentro de siete días (mismo criterio
// que el reporte de membresías del Sprint 4).
const DIAS_POR_VENCER = 7;

// Meses que se muestran en la gráfica de barras.
const MESES_GRAFICA = 6;

/* ---------------------------------------------------------------------------
   Utilidades de fecha y formato
   --------------------------------------------------------------------------- */
function isoFecha(fecha) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
}

function etiquetaMes(fecha) {
  return fecha
    .toLocaleDateString('es-MX', { month: 'short' })
    .replace('.', '')
    .toUpperCase();
}

// Los últimos `cantidad` meses, del más antiguo al más reciente.
function ultimosMeses(cantidad) {
  const hoy = new Date();
  const meses = [];
  for (let i = cantidad - 1; i >= 0; i -= 1) {
    const inicio = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
    const fin = new Date(hoy.getFullYear(), hoy.getMonth() - i + 1, 0);
    meses.push({
      clave: `${inicio.getFullYear()}-${String(inicio.getMonth() + 1).padStart(2, '0')}`,
      etiqueta: etiquetaMes(inicio),
      desde: isoFecha(inicio),
      hasta: isoFecha(fin),
    });
  }
  return meses;
}

function formatearNumero(valor) {
  return new Intl.NumberFormat('es-MX').format(Number(valor) || 0);
}

function formatearMoneda(valor) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(Number(valor) || 0);
}

// Tendencia comparando el valor actual con el del periodo anterior. Devuelve
// null cuando no hay dato comparable, para no mostrar una flecha engañosa.
function tendencia(actual, previo) {
  const numeroActual = Number(actual) || 0;
  const numeroPrevio = Number(previo);
  if (numeroPrevio === null || Number.isNaN(numeroPrevio) || numeroPrevio === 0) return null;
  const diferencia = numeroActual - numeroPrevio;
  if (diferencia === 0) return null;
  return {
    direccion: diferencia > 0 ? 'alza' : 'baja',
    porcentaje: Math.abs(Math.round((diferencia / numeroPrevio) * 100)),
  };
}

// Membresías activas que vencen dentro de la ventana de siete días.
function membresiasPorVencer(membresias) {
  const hoy = isoFecha(new Date());
  const limite = isoFecha(new Date(Date.now() + DIAS_POR_VENCER * 86400000));
  return (membresias || [])
    .filter((membresia) => membresia.estado === 'activo')
    .filter((membresia) => membresia.fecha_fin >= hoy && membresia.fecha_fin <= limite)
    .sort((a, b) => a.fecha_fin.localeCompare(b.fecha_fin));
}

// Agrupa los accesos por mes (AAAA-MM) para la gráfica de barras.
function accesosPorMes(accesos, meses) {
  const conteo = new Map(meses.map((mes) => [mes.clave, 0]));
  (accesos || []).forEach((acceso) => {
    if (!acceso.fecha) return;
    const clave = acceso.fecha.slice(0, 7);
    if (conteo.has(clave)) conteo.set(clave, conteo.get(clave) + 1);
  });
  return meses.map((mes) => ({ etiqueta: mes.etiqueta, valor: conteo.get(mes.clave) }));
}

function nombreCompleto(cliente) {
  if (!cliente) return 'Cliente sin nombre';
  return `${cliente.nombre ?? ''} ${cliente.apellido ?? ''}`.trim() || 'Cliente sin nombre';
}

/* ---------------------------------------------------------------------------
   Carga de datos por rol
   --------------------------------------------------------------------------- */
async function panelAdministrador() {
  const hoy = new Date();
  const hoyISO = isoFecha(hoy);
  const ayerISO = isoFecha(new Date(hoy.getTime() - 86400000));
  const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  const inicioMesPrevio = new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1);
  const finMesPrevio = new Date(hoy.getFullYear(), hoy.getMonth(), 0);
  const meses = ultimosMeses(MESES_GRAFICA);

  const [dashboard, membresias, accesosHoy, accesosAyer, accesos, ingresos, ingresosPrevio] =
    await Promise.all([
      obtenerDashboard(),
      pedir('/membresias'),
      pedir(`/accesos?fecha=${hoyISO}`),
      pedir(`/accesos?fecha=${ayerISO}`),
      pedir('/accesos'),
      pedir(`/reportes/pagos?desde=${isoFecha(inicioMes)}&hasta=${hoyISO}`),
      pedir(`/reportes/pagos?desde=${isoFecha(inicioMesPrevio)}&hasta=${isoFecha(finMesPrevio)}`),
    ]);

  const porVencer = membresiasPorVencer(membresias?.membresias);
  const totalAccesosHoy = (accesosHoy?.accesos || []).length;
  const totalAccesosAyer = (accesosAyer?.accesos || []).length;
  const ingresosMes = Number(ingresos?.totales?.total_ingresos) || 0;
  const ingresosMesPrevio = Number(ingresosPrevio?.totales?.total_ingresos) || 0;

  return {
    indicadores: [
      {
        clave: 'clientes',
        etiqueta: 'Clientes activos',
        valor: formatearNumero(dashboard?.clientes?.activos ?? 0),
        icono: IconoPersonas,
        enlace: '/clientes',
        textoEnlace: 'Ver clientes',
      },
      {
        clave: 'membresias',
        etiqueta: 'Membresías por vencer',
        valor: formatearNumero(porVencer.length),
        icono: IconoMembresias,
        enlace: '/membresias',
        textoEnlace: 'Ver membresías',
      },
      {
        clave: 'ingresos',
        etiqueta: 'Ingresos del mes',
        valor: formatearMoneda(ingresosMes),
        icono: IconoPagos,
        enlace: '/reportes',
        textoEnlace: 'Ver reportes',
        tendencia: tendencia(ingresosMes, ingresosMesPrevio),
        notaTendencia: 'frente al mes anterior',
      },
      {
        clave: 'accesos',
        etiqueta: 'Accesos de hoy',
        valor: formatearNumero(totalAccesosHoy),
        icono: IconoAccesos,
        enlace: '/accesos',
        textoEnlace: 'Ver accesos',
        tendencia: tendencia(totalAccesosHoy, totalAccesosAyer),
        notaTendencia: 'frente a ayer',
      },
    ],
    grafica: {
      titulo: 'Accesos de los últimos meses',
      serie: accesosPorMes(accesos?.accesos, meses),
      pie: 'Accesos registrados por mes',
    },
    listas: [
      {
        titulo: 'Últimos accesos',
        enlace: '/accesos',
        textoEnlace: 'Ver todos',
        items: (accesos?.accesos || []).slice(0, 6).map((acceso) => ({
          clave: acceso.id_acceso,
          titulo: nombreCompleto(acceso.cliente),
          detalle: acceso.hora,
          chip: { texto: acceso.resultado, tono: acceso.resultado === 'autorizado' ? 'exito' : 'error' },
        })),
        vacio: 'Todavía no hay accesos registrados.',
      },
      {
        titulo: 'Membresías próximas a vencer',
        enlace: '/membresias',
        textoEnlace: 'Ver membresías',
        items: porVencer.slice(0, 6).map((membresia) => ({
          clave: membresia.id_membresia,
          titulo: nombreCompleto(membresia.cliente),
          detalle: `${membresia.tipo} · vence el ${membresia.fecha_fin}`,
          chip: { texto: 'por vencer', tono: 'alerta' },
        })),
        vacio: 'No hay membresías por vencer en los próximos días.',
      },
    ],
    acciones: [
      { texto: 'Registrar cliente', ruta: '/clientes' },
      { texto: 'Registrar pago', ruta: '/pagos' },
      { texto: 'Punto de acceso', ruta: '/punto-acceso' },
    ],
  };
}

async function panelRecepcionista() {
  const hoy = new Date();
  const hoyISO = isoFecha(hoy);
  const ayerISO = isoFecha(new Date(hoy.getTime() - 86400000));
  const meses = ultimosMeses(MESES_GRAFICA);

  const [clientes, membresias, accesosHoy, accesosAyer, accesos] = await Promise.all([
    pedir('/clientes'),
    pedir('/membresias'),
    pedir(`/accesos?fecha=${hoyISO}`),
    pedir(`/accesos?fecha=${ayerISO}`),
    pedir('/accesos'),
  ]);

  const porVencer = membresiasPorVencer(membresias?.membresias);
  const totalAccesosHoy = (accesosHoy?.accesos || []).length;
  const totalAccesosAyer = (accesosAyer?.accesos || []).length;

  return {
    indicadores: [
      {
        clave: 'clientes',
        etiqueta: 'Clientes registrados',
        valor: formatearNumero(clientes?.total ?? 0),
        icono: IconoPersonas,
        enlace: '/clientes',
        textoEnlace: 'Ver clientes',
      },
      {
        clave: 'membresias',
        etiqueta: 'Membresías por vencer',
        valor: formatearNumero(porVencer.length),
        icono: IconoMembresias,
        enlace: '/membresias',
        textoEnlace: 'Ver membresías',
      },
      {
        clave: 'accesos',
        etiqueta: 'Accesos de hoy',
        valor: formatearNumero(totalAccesosHoy),
        icono: IconoAccesos,
        enlace: '/accesos',
        textoEnlace: 'Ver accesos',
        tendencia: tendencia(totalAccesosHoy, totalAccesosAyer),
        notaTendencia: 'frente a ayer',
      },
    ],
    grafica: {
      titulo: 'Accesos de los últimos meses',
      serie: accesosPorMes(accesos?.accesos, meses),
      pie: 'Accesos registrados por mes',
    },
    listas: [
      {
        titulo: 'Últimos accesos',
        enlace: '/accesos',
        textoEnlace: 'Ver todos',
        items: (accesos?.accesos || []).slice(0, 6).map((acceso) => ({
          clave: acceso.id_acceso,
          titulo: nombreCompleto(acceso.cliente),
          detalle: acceso.hora,
          chip: { texto: acceso.resultado, tono: acceso.resultado === 'autorizado' ? 'exito' : 'error' },
        })),
        vacio: 'Todavía no hay accesos registrados.',
      },
      {
        titulo: 'Membresías próximas a vencer',
        enlace: '/membresias',
        textoEnlace: 'Ver membresías',
        items: porVencer.slice(0, 6).map((membresia) => ({
          clave: membresia.id_membresia,
          titulo: nombreCompleto(membresia.cliente),
          detalle: `${membresia.tipo} · vence el ${membresia.fecha_fin}`,
          chip: { texto: 'por vencer', tono: 'alerta' },
        })),
        vacio: 'No hay membresías por vencer en los próximos días.',
      },
    ],
    acciones: [
      { texto: 'Registrar cliente', ruta: '/clientes' },
      { texto: 'Registrar pago', ruta: '/pagos' },
      { texto: 'Punto de acceso', ruta: '/punto-acceso' },
    ],
  };
}

async function panelEntrenador() {
  const [asignaciones, rutinas] = await Promise.all([
    pedir('/asignaciones'),
    pedir('/rutinas'),
  ]);

  const misClientes = asignaciones?.asignaciones || [];
  const misRutinas = rutinas?.rutinas || [];
  const rutinasActivas = misRutinas.filter((rutina) => rutina.estado === 'activa').length;

  return {
    indicadores: [
      {
        clave: 'clientes',
        etiqueta: 'Clientes de mi carga',
        valor: formatearNumero(misClientes.length),
        icono: IconoPersonas,
        enlace: '/clientes',
        textoEnlace: 'Ver clientes',
      },
      {
        clave: 'rutinas',
        etiqueta: 'Rutinas activas',
        valor: formatearNumero(rutinasActivas),
        icono: IconoRutinas,
        enlace: '/rutinas',
        textoEnlace: 'Ver rutinas',
      },
    ],
    grafica: null,
    listas: [
      {
        titulo: 'Mis clientes',
        enlace: '/clientes',
        textoEnlace: 'Ver clientes',
        items: misClientes.slice(0, 6).map((asignacion) => ({
          clave: asignacion.id_asignacion,
          titulo: nombreCompleto({
            nombre: asignacion.nombre_cliente,
            apellido: asignacion.apellido_cliente,
          }),
          detalle: `Asignado desde ${asignacion.fecha_asignacion}`,
          chip: { texto: asignacion.estado_cliente, tono: 'neutro' },
        })),
        vacio: 'Todavía no tienes clientes asignados.',
      },
      {
        titulo: 'Mis rutinas',
        enlace: '/rutinas',
        textoEnlace: 'Ver rutinas',
        items: misRutinas.slice(0, 6).map((rutina) => ({
          clave: rutina.id_rutina,
          titulo: rutina.nombre,
          detalle: `${nombreCompleto({
            nombre: rutina.nombre_cliente,
            apellido: rutina.apellido_cliente,
          })} · desde ${rutina.fecha_inicio}`,
          chip: { texto: rutina.estado, tono: rutina.estado === 'activa' ? 'exito' : 'neutro' },
        })),
        vacio: 'Todavía no has creado rutinas.',
      },
    ],
    acciones: [
      { texto: 'Mis clientes', ruta: '/clientes' },
      { texto: 'Mis rutinas', ruta: '/rutinas' },
      { texto: 'Accesos', ruta: '/accesos' },
    ],
  };
}

async function panelCliente() {
  const [miMembresia] = await Promise.all([pedir('/mi-cuenta/membresia')]);
  const membresia = miMembresia?.membresia ?? null;

  return {
    indicadores: [
      {
        clave: 'membresia',
        etiqueta: 'Mi membresía',
        valor: membresia?.tipo ?? 'Sin membresía',
        icono: IconoMembresias,
        enlace: '/mi-cuenta',
        textoEnlace: 'Ver mi cuenta',
      },
      {
        clave: 'dias',
        etiqueta: 'Días restantes',
        valor: formatearNumero(membresia?.dias_restantes ?? 0),
        icono: IconoAccesos,
        enlace: '/mi-cuenta',
        textoEnlace: 'Ver mi cuenta',
      },
    ],
    grafica: null,
    listas: [
      {
        titulo: 'Mi membresía',
        enlace: '/mi-cuenta',
        textoEnlace: 'Ver mi cuenta',
        items: membresia
          ? [
              {
                clave: 'membresia',
                titulo: membresia.tipo,
                detalle: `Vence el ${membresia.fecha_fin}`,
                chip: { texto: membresia.estado, tono: membresia.estado === 'activo' ? 'exito' : 'error' },
              },
            ]
          : [],
        vacio: 'No tienes una membresía asignada.',
      },
    ],
    acciones: [{ texto: 'Mi cuenta', ruta: '/mi-cuenta' }],
  };
}

/* ---------------------------------------------------------------------------
   Componentes de apoyo
   --------------------------------------------------------------------------- */
function Indicador({ etiqueta, valor, icono: Icono, tendencia: movimiento, notaTendencia, enlace, textoEnlace }) {
  return (
    <article className="inicio-indicador">
      <div className="inicio-indicador-cabecera">
        <span className="inicio-indicador-icono" aria-hidden="true">
          <Icono />
        </span>
        {movimiento ? (
          <span
            className={`inicio-tendencia inicio-tendencia--${movimiento.direccion}`}
            title={notaTendencia ? `${movimiento.porcentaje}% ${notaTendencia}` : undefined}
          >
            {movimiento.direccion === 'alza' ? <IconoTendenciaAlza /> : <IconoTendenciaBaja />}
            <span>{movimiento.porcentaje}%</span>
          </span>
        ) : null}
      </div>
      <p className="inicio-indicador-etiqueta">{etiqueta}</p>
      <p className="inicio-indicador-valor">{valor}</p>
      {enlace ? (
        <Link className="inicio-enlace" to={enlace}>
          {textoEnlace}
        </Link>
      ) : null}
    </article>
  );
}

function GraficaBarras({ titulo, serie, pie }) {
  const ancho = 640;
  const alto = 240;
  const margen = { arriba: 20, derecha: 12, abajo: 34, izquierda: 44 };
  const areaAncho = ancho - margen.izquierda - margen.derecha;
  const areaAlto = alto - margen.arriba - margen.abajo;
  const maximo = Math.max(...serie.map((punto) => punto.valor), 1);
  const anchoBarra = (areaAncho / serie.length) * 0.55;
  const escalaY = (valor) => areaAlto - (valor / maximo) * areaAlto;

  return (
    <section className="inicio-grafica">
      <h2 className="inicio-titulo-seccion">{titulo}</h2>
      <svg
        viewBox={`0 0 ${ancho} ${alto}`}
        role="img"
        aria-label={`${titulo}. ${serie
          .map((punto) => `${punto.etiqueta}: ${punto.valor}`)
          .join(', ')}`}
      >
        {[0, maximo / 2, maximo].map((valor) => (
          <g key={valor}>
            <line
              className="inicio-grafica-linea"
              x1={margen.izquierda}
              x2={ancho - margen.derecha}
              y1={margen.arriba + escalaY(valor)}
              y2={margen.arriba + escalaY(valor)}
            />
            <text
              className="inicio-grafica-texto"
              x={margen.izquierda - 8}
              y={margen.arriba + escalaY(valor) + 4}
              textAnchor="end"
            >
              {formatearNumero(Math.round(valor))}
            </text>
          </g>
        ))}

        {serie.map((punto, indice) => {
          const x = margen.izquierda + (areaAncho / serie.length) * indice + (areaAncho / serie.length - anchoBarra) / 2;
          const y = margen.arriba + escalaY(punto.valor);
          const alturaBarra = Math.max(margen.arriba + areaAlto - y, punto.valor > 0 ? 3 : 0);
          return (
            <g key={punto.etiqueta}>
              <rect
                className="inicio-grafica-barra"
                x={x}
                y={y}
                width={anchoBarra}
                height={alturaBarra}
                rx={4}
              />
              <text
                className="inicio-grafica-texto"
                x={x + anchoBarra / 2}
                y={alto - 12}
                textAnchor="middle"
              >
                {punto.etiqueta}
              </text>
            </g>
          );
        })}
      </svg>
      {pie ? <p className="inicio-grafica-pie">{pie}</p> : null}
    </section>
  );
}

function ListaResumen({ titulo, enlace, textoEnlace, items, vacio }) {
  return (
    <section className="inicio-lista">
      <div className="inicio-lista-cabecera">
        <h2 className="inicio-titulo-seccion">{titulo}</h2>
        {enlace ? (
          <Link className="inicio-enlace" to={enlace}>
            {textoEnlace}
          </Link>
        ) : null}
      </div>
      {items.length === 0 ? (
        <SinResultados mensaje={vacio} />
      ) : (
        <ul className="inicio-lista-items">
          {items.map((item) => (
            <li className="inicio-lista-item" key={item.clave}>
              <div className="inicio-lista-datos">
                <span className="inicio-lista-titulo">{item.titulo}</span>
                <span className="inicio-lista-detalle">{item.detalle}</span>
              </div>
              {item.chip ? <Chip texto={item.chip.texto} tono={item.chip.tono} /> : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------------------
   Pantalla
   --------------------------------------------------------------------------- */
export default function Inicio() {
  const { usuario } = useAuth();
  const navegar = useNavigate();
  const rol = usuario?.rol ?? 'cliente';
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  const cargar = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      let panel;
      if (rol === 'administrador') panel = await panelAdministrador();
      else if (rol === 'recepcionista') panel = await panelRecepcionista();
      else if (rol === 'entrenador') panel = await panelEntrenador();
      else panel = await panelCliente();
      setDatos(panel);
    } catch (fallo) {
      setError(fallo.message || 'No se pudo cargar el resumen del panel.');
    } finally {
      setCargando(false);
    }
  }, [rol]);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const hoy = new Date();
  const fechaTexto = hoy
    .toLocaleDateString('es-MX', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    .replace(/^./, (letra) => letra.toUpperCase());

  return (
    <main className="inicio">
      <section className="inicio-saludo">
        <div>
          <h1 className="inicio-saludo-titulo">Hola, {usuario?.nombre}</h1>
          <p className="inicio-saludo-fecha">{fechaTexto}</p>
        </div>
      </section>

      {error ? (
        <Aviso tipo="error" mensaje={error} alReintentar={cargar} />
      ) : null}

      {cargando && !datos ? <Cargando mensaje="Cargando el resumen del panel…" /> : null}

      {datos ? (
        <>
          <section className="inicio-indicadores" aria-label="Indicadores del panel">
            {datos.indicadores.map((indicador) => (
              <Indicador key={indicador.clave} {...indicador} />
            ))}
          </section>

          <div className="inicio-cuerpo">
            {datos.grafica ? <GraficaBarras {...datos.grafica} /> : null}

            <div className="inicio-listas">
              {datos.listas.map((lista) => (
                <ListaResumen key={lista.titulo} {...lista} />
              ))}
            </div>
          </div>

          <section className="inicio-acciones">
            <h2 className="inicio-titulo-seccion">Accesos rápidos</h2>
            <div className="inicio-acciones-botones">
              {datos.acciones.map((accion) => (
                <Boton
                  key={accion.ruta}
                  tipo="secundario"
                  texto={accion.texto}
                  onClick={() => navegar(accion.ruta)}
                />
              ))}
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
}
