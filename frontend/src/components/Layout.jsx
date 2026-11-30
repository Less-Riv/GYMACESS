// Layout del panel (Sprint 5, US-S5-02): envuelve las pantallas autenticadas
// con la barra lateral, la barra superior y el área de contenido. No controla
// permisos: la autorización por rol sigue en `RutaProtegida` y en el backend.
import { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { TITULOS_PANEL } from '../config/navegacion.js';
import BarraLateral from './BarraLateral.jsx';
import BarraSuperior from './BarraSuperior.jsx';
import PiePagina from './PiePagina.jsx';

export default function Layout() {
  const { autenticado, usuario } = useAuth();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const ubicacion = useLocation();

  if (!autenticado) {
    return <Navigate to="/login" replace />;
  }

  const titulo = tituloDeRuta(ubicacion.pathname);

  return (
    <div className="panel">
      <BarraLateral
        rol={usuario?.rol}
        abierta={menuAbierto}
        alCerrar={() => setMenuAbierto(false)}
      />
      <div className="panel-cuerpo">
        <BarraSuperior titulo={titulo} alAbrirMenu={() => setMenuAbierto(true)} />
        <main className="panel-contenido">
          <Outlet />
        </main>
        {/* Pie común del panel: el enlace al aviso de privacidad aparece en
            todas las pantallas autenticadas (Sprint 6, US-S6-02). */}
        <PiePagina />
      </div>
    </div>
  );
}

// Título legible de la pantalla actual para la barra superior.
function tituloDeRuta(ruta) {
  if (TITULOS_PANEL[ruta]) return TITULOS_PANEL[ruta];
  if (ruta.startsWith('/clientes/')) return 'Detalle del cliente';
  return 'GymAccess';
}
