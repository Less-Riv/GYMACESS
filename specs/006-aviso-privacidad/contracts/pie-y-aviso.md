# Contrato de interfaz: pie de página y página del aviso de privacidad

**Fecha**: 2026-11-30 | **Plan**: [plan.md](./plan.md) | **Especificación**: [spec.md](./spec.md)

Este documento define el contrato de interfaz de las piezas nuevas de la Fase A del Sprint 6.
Describe qué expone cada componente, qué garantiza y qué no hace. No es un contrato de API REST:
esta entrega no modifica ningún endpoint (FR-034).

## 1. Pie de página

### 1.1 Ubicación y propósito

- **Componente**: `frontend/src/components/PiePagina.jsx`.
- **Se monta en**: `frontend/src/components/Layout.jsx`, dentro de `.panel-cuerpo`, después de
  `<main className="panel-contenido">`.
- **Propósito**: ofrecer, en todas las pantallas autenticadas, un acceso permanente al aviso de
  privacidad.

### 1.2 Contrato

| Aspecto | Garantía |
|---|---|
| Props | Ninguna. El componente no recibe datos, roles ni rutas. |
| Salida | Un enlace de texto visible con la cadena exacta "Aviso de privacidad" que navega a `/privacidad`. |
| Dependencias | `react-router-dom` (para el enlace) y los tokens de `frontend/src/styles/tema.css`. |
| Efectos colaterales | Ninguno. No consulta la API, no registra eventos, no monta escuchas. |

### 1.3 Garantías de comportamiento

1. El texto visible es exactamente "Aviso de privacidad" (FR-022).
2. El destino es `/privacidad` (FR-018).
3. Aparece en el 100 % de las pantallas autenticadas, sin condición de rol (FR-016, FR-019).
4. Se alcanza y se activa solo con teclado, con el foco visible (FR-024).
5. Queda al final del contenido, sin superponerse ni tapar el contenido de la pantalla (FR-020).
6. Desaparece junto con el resto del panel al cerrar la sesión, porque vive dentro de `Layout`
   (FR-021).
7. Se adapta a 360 px, 768 px y 1280 px sin solaparse con la barra lateral ni con la barra
   superior (FR-027).

### 1.4 Lo que NO hace

- No valida roles ni permisos: la autorización sigue siendo del backend (Principio V).
- No consulta la API REST.
- No muestra datos de clientes ni información sensible.
- No altera ninguna pantalla existente: se añade al contenedor común.

## 2. Página del aviso de privacidad

### 2.1 Ubicación y propósito

- **Componente**: `frontend/src/pages/AvisoPrivacidad.jsx`.
- **Se enruta en**: `frontend/src/App.jsx`, en la ruta `/privacidad`, como ruta hermana de
  `/login`, fuera del `<Route element={<Layout />}>` y sin `RutaProtegida`.
- **Propósito**: publicar el aviso de privacidad completo, de forma pública.

### 2.2 Contrato

| Aspecto | Garantía |
|---|---|
| Props | Ninguna. La página obtiene todo su contenido del módulo de configuración. |
| Fuente del contenido | `frontend/src/config/avisoPrivacidad.js` (encabezado y apartados). |
| Salida | Encabezado con título, versión y fecha, seguido de los diez apartados del aviso. |
| Dependencias | `react-router-dom` (para el enlace de regreso) y los tokens de `frontend/src/styles/tema.css`. |
| Efectos colaterales | Ninguno. No consulta la API, no requiere sesión, no registra eventos. |

### 2.3 Garantías de comportamiento

1. Es accesible sin iniciar sesión: escribir `/privacidad` en el navegador muestra el aviso
   completo, sin credenciales y sin redirección al formulario de acceso (FR-001, SC-004).
2. Contiene exactamente los diez apartados exigidos, en el orden definido, cada uno con su
   encabezado y su contenido (FR-002, SC-003).
3. Muestra de forma visible la versión y la fecha de última actualización (FR-013, SC-005).
4. Los datos no definidos aparecen con marcadores visibles `[COMPLETAR: ...]` y ninguno se
   presenta como confirmado (FR-003, FR-009, FR-011, SC-006).
5. Un usuario autenticado que la abre puede volver al panel conservando su sesión (escenario de
   aceptación 6 de la Historia 1).
6. Es operable solo con teclado, con el foco visible y con contraste AA (FR-024, FR-025).
7. Se ve correctamente a 360 px, 768 px y 1280 px, sin desplazamiento horizontal de la página
   (FR-026).
8. Comparte la tipografía, el espaciado, los bordes, las sombras y el acento con el resto del
   panel, sin valores literales de estilo (FR-023).

### 2.4 Lo que NO hace

- No expone datos de ningún cliente: el contenido es normativo y estático.
- No crea, modifica ni elimina ningún dato personal.
- No muestra casillas de consentimiento: eso corresponde a la Fase B (FR-036).
- No ofrece exportación ni anonimización de datos: eso corresponde a la Fase C (FR-037).
- No implementa el ejercicio de derechos ARCO: la página solo informa cómo se solicitan
  (FR-009).

## 3. Enlace de la portada de inicio de sesión

### 3.1 Contrato

| Aspecto | Garantía |
|---|---|
| Ubicación | `frontend/src/pages/Login.jsx`, dentro del bloque del formulario, como último elemento del bloque `.login-ayuda` y justo debajo del texto de ayuda de contraseña. |
| Salida | Un enlace de texto discreto con la cadena exacta "Aviso de privacidad" que navega a `/privacidad`. |
| Estilo | Clase propia en `frontend/src/pages/Login.css`, usando la paleta oscura de la portada: mismo tono atenuado que el texto de ayuda de contraseña, tamaño de letra menor, `margin-top` de 12 px, subrayado solo al pasar el cursor y foco visible. |

### 3.2 Garantías de comportamiento

1. Es el único cambio en la portada: no se agregan, quitan ni reordenan campos, botones, textos
   o elementos (FR-029).
2. No altera el diseño, el contenido ni las animaciones de la portada, ni el tiempo de carga del
   carrusel (FR-029, SC-015).
3. Es alcanzable y activable con teclado, con el foco visible.
4. Se presenta alineado a la izquierda con el texto de ayuda de contraseña, en un tono atenuado y
   con un tamaño de letra menor, de modo que se lea como un comentario y no compita con la acción
   principal del formulario.

### 3.3 Lo que NO hace

- No modifica la lógica de autenticación, la redirección por rol ni el estado del formulario.
- No introduces un pie de página completo en la portada: la aclaración del equipo limitó la
  intervención a un enlace de texto discreto.

## 4. Módulo de contenido del aviso

### 4.1 Contrato

- **Ubicación**: `frontend/src/config/avisoPrivacidad.js`.
- **Exporta**: el encabezado del aviso (título, versión, fecha de última actualización) y la lista
  de sus diez apartados (`id`, `titulo`, `parrafos`).
- **Contrato de los datos**: los `id` de los apartados son únicos y no vacíos; la lista tiene
  exactamente diez entradas; cada apartado tiene al menos un párrafo.
- **Propósito**: fuente única de la que beben la página publicada y la revisión contra el
  documento de `docs/`, para que no diverjan (FR-030, FR-031, SC-009).

### 4.2 Lo que NO hace

- No contiene HTML embebido ni marcado: solo texto plano, para que el aviso sea legible por
  lector de pantalla y copiable como documento.
- No se carga desde la API: no hay endpoint nuevo (FR-034).

## 5. Compatibilidad con el resto del sistema

| Área | Efecto |
|---|---|
| Backend y API REST | Sin cambios: ningún endpoint, contrato ni código de respuesta se modifica (FR-034). |
| Base de datos | Sin cambios: sin migraciones, seeds ni consultas (FR-034). |
| Permisos por rol | Sin cambios: el pie es visible para todos los roles y el backend sigue siendo la autoridad. |
| Pantallas del panel | Sin cambios de comportamiento: solo se les añade el pie de página (FR-039). |
| Reconocimiento facial, pagos y reportes | Sin cambios: no se tocan sus pantallas ni su lógica (FR-039). |
| Dependencias | Sin cambios: `frontend/package.json` no se modifica (FR-042). |
| Suite del backend | Las 297 pruebas se ejecutan sin cambios y deben terminar en verde (FR-038). |
