// Enrutamiento principal del frontend (Sprint 5).
// La portada (`/login`) se mantiene intacta y fuera del panel; el resto de las
// pantallas se monta dentro del `Layout`, que aporta la barra lateral, la barra
// superior y el área de contenido. Los permisos por rol siguen siendo
// responsabilidad de `RutaProtegida` y del backend.
import { Routes, Route, Navigate } from 'react-router-dom';
import RutaProtegida from './components/RutaProtegida.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import AvisoPrivacidad from './pages/AvisoPrivacidad.jsx';
import Inicio from './pages/Inicio.jsx';
import Clientes from './pages/Clientes.jsx';
import ClienteDetalle from './pages/ClienteDetalle.jsx';
import Usuarios from './pages/Usuarios.jsx';
import MiCuenta from './pages/MiCuenta.jsx';
import TiposMembresia from './pages/TiposMembresia.jsx';
import Membresias from './pages/Membresias.jsx';
import Pagos from './pages/Pagos.jsx';
import PuntoAcceso from './pages/PuntoAcceso.jsx';
import Accesos from './pages/Accesos.jsx';
import Entrenadores from './pages/Entrenadores.jsx';
import Rutinas from './pages/Rutinas.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Personal from './pages/Personal.jsx';
import Reportes from './pages/Reportes.jsx';

export default function App() {
  return (
    <Routes>
      {/* Portada: se conserva exactamente como está, fuera del panel. */}
      <Route path="/login" element={<Login />} />

      {/* Aviso de privacidad: ruta pública, fuera del área protegida y sin
          `RutaProtegida`, para poder consultarla sin iniciar sesión.
          Se declara antes de la ruta comodín para no ser absorbida por ella. */}
      <Route path="/privacidad" element={<AvisoPrivacidad />} />

      {/* Panel: todas las pantallas autenticadas. */}
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route
          path="/clientes"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista', 'entrenador']}>
              <Clientes />
            </RutaProtegida>
          }
        />
        <Route
          path="/clientes/:id"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista']}>
              <ClienteDetalle />
            </RutaProtegida>
          }
        />
        <Route
          path="/rutinas"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista', 'entrenador']}>
              <Rutinas />
            </RutaProtegida>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RutaProtegida roles={['administrador']}>
              <Dashboard />
            </RutaProtegida>
          }
        />
        <Route
          path="/reportes"
          element={
            <RutaProtegida roles={['administrador']}>
              <Reportes />
            </RutaProtegida>
          }
        />
        <Route
          path="/personal"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista']}>
              <Personal />
            </RutaProtegida>
          }
        />
        <Route
          path="/entrenadores"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista']}>
              <Entrenadores />
            </RutaProtegida>
          }
        />
        <Route
          path="/usuarios"
          element={
            <RutaProtegida roles={['administrador']}>
              <Usuarios />
            </RutaProtegida>
          }
        />
        <Route
          path="/tipos-membresia"
          element={
            <RutaProtegida roles={['administrador']}>
              <TiposMembresia />
            </RutaProtegida>
          }
        />
        <Route
          path="/membresias"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista', 'entrenador']}>
              <Membresias />
            </RutaProtegida>
          }
        />
        <Route
          path="/pagos"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista']}>
              <Pagos />
            </RutaProtegida>
          }
        />
        <Route
          path="/punto-acceso"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista']}>
              <PuntoAcceso />
            </RutaProtegida>
          }
        />
        <Route
          path="/accesos"
          element={
            <RutaProtegida roles={['administrador', 'recepcionista', 'entrenador']}>
              <Accesos />
            </RutaProtegida>
          }
        />
        <Route
          path="/mi-cuenta"
          element={
            <RutaProtegida roles={['cliente']}>
              <MiCuenta />
            </RutaProtegida>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
