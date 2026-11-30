<!--
Plantilla de insumo para /speckit.specify.
NO lo pongas dentro de specs/ (esa carpeta la genera Spec Kit).
Guárdalo como docs/sprint-5.md
-->

# Insumo de especificación - Sprint 5: Rediseño profesional de la interfaz

> **Referencias obligatorias para el agente:**
>
> * Contexto maestro: `docs/project-context.md`
> * Constitución: `docs/reglas.md` (y `.specify/memory/constitution.md`)
> * Sprints anteriores: `docs/sprint-1.md` a `docs/sprint-4.md`
> * Este documento describe únicamente el alcance de este sprint.

> **Nota de alcance (borrador para validar con el equipo):** la constitución vigente (v1.2.0) establece cuatro sprints. Este Sprint 5 es de **mejora visual**, no agrega funcionalidades del MVP, y solo es válido si el equipo o el profesor lo autorizan. En ese caso `docs/reglas.md` y `docs/project-context.md` deben actualizarse (número de sprints y versión de la constitución), igual que se hizo al agregar el Sprint 4.

## 1. Contexto del sprint

Los Sprints 1 a 4 dejaron el MVP completo y verificado (297/297 pruebas en verde). La interfaz creció por etapas: algunas pantallas usan el tema oscuro con acento rojo (`frontend/src/styles/tema.css`) y otras conservan estilos propios (`estilos.css`, `Clientes.css`, `Usuarios.css`, `Rutinas.css`, etc.). El resultado es funcional, pero con diferencias de espaciado, tipografía, botones, tablas y formularios entre pantallas.

Este sprint unifica y profesionaliza la interfaz **sin cambiar el comportamiento del sistema**.

**Prerrequisito:** el Sprint 4 está integrado en la rama principal y la suite de pruebas del backend pasa completa antes de empezar.

La arquitectura se mantiene: `frontend/` (React + Vite), `backend/` (Node.js + Express, ES Modules) y `database/` (MySQL). **Este sprint solo modifica `frontend/`** (y documentación).

## 2. Objetivo

Dotar a GymAccess de una interfaz coherente y de aspecto profesional, con el estilo de un panel de administración moderno (referencia visual: dashboard claro con barra lateral, tarjetas de indicadores con tendencia, gráficas y listas con avatar), adaptado a GymAccess con **rojo como color de acento** en lugar de azul. Debe basarse en un sistema de diseño único, con navegación clara, componentes consistentes, buena accesibilidad y uso cómodo en pantallas de escritorio, tableta y celular.

**La portada no se modifica:** la pantalla de inicio de sesión (`Login.jsx` y `Login.css`) conserva su diseño y sus animaciones actuales. El rediseño empieza después de iniciar sesión.

**Solo `frontend/`:** el backend y la base de datos no se tocan.

## 3. Historias de usuario del sprint

### US-S5-01 — Sistema de diseño
Como equipo, queremos definir tokens y componentes base (color, tipografía, espaciado, bordes, sombras, botones, campos, chips, tablas, tarjetas, modales y avisos) en un único lugar, para que todas las pantallas se vean iguales.

### US-S5-02 — Estructura y navegación
Como usuario, quiero una barra lateral con las secciones permitidas para mi rol y una barra superior con mi nombre, rol y cierre de sesión, para moverme por el sistema sin perderme.

### US-S5-03 — Inicio (dashboard)
Como usuario, quiero un inicio (dashboard) claro y ordenado, con tarjetas de indicadores, gráficas y un panel lateral de resumen, para entender de inmediato el estado del gimnasio y acceder rápido a lo importante.

> **La portada (pantalla de inicio de sesión y su animación) NO se modifica.** Se conserva exactamente como está: `Login.jsx`, `Login.css` y sus imágenes y animaciones. El nuevo diseño aplica desde que el usuario inicia sesión.

### US-S5-04 — Gestión de clientes, membresías y pagos
Como recepcionista, quiero que las pantallas de clientes, membresías, pagos y acceso facial tengan tablas, filtros y formularios consistentes, para trabajar más rápido y con menos errores.

### US-S5-05 — Entrenadores, rutinas y reportes
Como entrenador y administrador, quiero que entrenadores, rutinas, objetivos, progresos y reportes sigan el mismo diseño, para tener una experiencia uniforme.

### US-S5-06 — Estados de la interfaz
Como usuario, quiero ver indicadores de carga, mensajes de “sin resultados” y avisos de error claros con opción de reintentar, para saber siempre qué está pasando.

### US-S5-07 — Accesibilidad y adaptación a pantallas
Como usuario, quiero poder usar el sistema con teclado, con buen contraste y desde distintos tamaños de pantalla, para que sea cómodo y accesible.

### US-S5-08 — Cierre y calidad del rediseño
Como equipo, queremos comprobar que el rediseño no rompió ninguna funcionalidad y documentar el antes y el después, para entregar evidencia de calidad.

## 4. Flujo demostrable al cierre del sprint

1. Iniciar sesión con la portada de siempre (sin cambios, con sus animaciones) y entrar al nuevo panel.
2. Recorrer el menú lateral con el rol administrador y comprobar que cada sección tiene el mismo estilo.
3. Registrar un cliente, asignarle membresía y registrar un pago con los formularios renovados.
4. Generar un reporte con filtros y exportarlo a PDF.
5. Iniciar sesión como entrenador y ver que el menú muestra solo sus secciones.
6. Abrir el sistema en una ventana angosta (celular) y verificar que el menú se adapta.
7. Mostrar las capturas de “antes” (Sprint 4) y “después” (Sprint 5).

## 5. Alcance técnico del sprint

| Área | Qué se hace |
|---|---|
| `frontend/src/styles/` | Tokens y componentes base en un solo tema (se amplía `tema.css`). |
| `frontend/src/components/` | Componentes compartidos: `Layout`, `BarraLateral`, `BarraSuperior`, `Boton`, `Tabla`, `Campo`, `Chip`, `Aviso`, `Cargando`, `SinResultados`. |
| `frontend/src/pages/` | Aplicar el diseño a todas las pantallas y eliminar estilos duplicados. |
| `frontend/src/App.jsx` | Rutas dentro del nuevo Layout; el menú respeta los roles. |
| `backend/`, `database/` | **Sin cambios.** |

## 6. Dirección de diseño

* **Estilo:** sobrio y moderno, tipo panel de administración como la imagen de referencia: fondo gris muy claro, tarjetas blancas con bordes redondeados y sombra suave, barra lateral blanca con el elemento activo relleno, tarjetas de indicadores con flecha de tendencia y botón “Ver más”, gráficas de barras y líneas, listas con avatar y panel de perfil a la derecha.
* **Color:** el **rojo GymAccess** (`--color-acento`) reemplaza al azul de la referencia: elemento activo del menú, botones principales, series principales de las gráficas y enlaces. Una versión suave del rojo se usa en fondos secundarios. Tendencia al alza en verde y a la baja en rojo; avisos en ámbar.
* **Tema:** claro para todo el panel. La portada conserva su tema y animaciones actuales.
* **Tipografía:** una sola familia sans-serif (por ejemplo Inter) con escala definida (título, subtítulo, texto, texto pequeño).
* **Espaciado y bordes:** escala de 4/8/16/24/32 px y radios uniformes.
* **Iconos:** un solo conjunto (`iconos.jsx`) usado de forma consistente.
* **Tablas:** cabecera fija, filas con resalte al pasar el cursor, paginación o desplazamiento, acciones al final de la fila.
* **Formularios:** etiquetas visibles, mensajes de error junto al campo, botón principal a la derecha.

## 7. Criterios de aceptación

### 7.1 Sistema de diseño
* Los colores, tamaños y espacios salen de variables CSS definidas en un solo archivo de tema.
* No quedan estilos de color escritos directamente en las páginas, salvo casos justificados.
* Los componentes base se reutilizan en todas las pantallas.

### 7.2 Navegación
* Existe una barra lateral y una barra superior en todas las pantallas autenticadas.
* El menú muestra solo las secciones permitidas para el rol (administrador, recepcionista, entrenador).
* La sección activa se distingue visualmente.
* El cierre de sesión está siempre disponible.

### 7.3 Pantallas
* La portada (`Login.jsx`, `Login.css`) queda **exactamente igual**, con sus animaciones.
* Inicio/dashboard, usuarios, clientes, detalle de cliente, membresías, tipos de membresía, pagos, punto de acceso, accesos, entrenadores, rutinas, mi cuenta y reportes usan el mismo diseño.
* Las pantallas de carga, vacío y error siguen un formato uniforme.

### 7.4 Accesibilidad y adaptación
* Todo se puede operar con teclado y el foco es visible.
* Contraste de texto mínimo AA.
* Los campos tienen etiqueta asociada y los botones de icono tienen texto alternativo.
* Se ve correctamente en anchos de 360 px, 768 px y 1280 px, sin desplazamiento horizontal de la página.

### 7.5 Sin regresiones
* No se modifica ninguna regla de negocio, ruta de API ni consulta.
* La suite del backend sigue en **297/297**.
* El flujo extremo a extremo del Sprint 4 (`scripts/validar-reportes-extremo-a-extremo.js`) sigue funcionando.
* La reconocimiento facial y el PDF de reportes funcionan igual que antes.

## 8. Fuera de alcance

* Nuevas funcionalidades, cambios en la API o en la base de datos.
* Cualquier cambio en la portada / inicio de sesión (diseño y animaciones se conservan).
* Cambio de logotipo o de nombre del producto.
* Aplicación móvil nativa.
* Tema claro/oscuro conmutable (solo si sobra tiempo, como mejora opcional).
* Traducción a otros idiomas.

## 9. Decisiones pendientes para `/speckit.clarify`

1. **Decidido:** panel en tema claro con acento rojo, como la referencia; la portada no cambia.
2. ¿Se agrega una librería de componentes (por ejemplo una de iconos) o se usa solo CSS propio? *(recomendación: solo CSS propio, sin dependencias nuevas.)*
3. ¿Qué pantallas son prioritarias si el tiempo no alcanza? *(propuesta: Inicio, Clientes, Pagos y Reportes.)*
4. ¿El menú lateral se contrae en pantallas pequeñas o pasa a un menú de hamburguesa?

## 10. Restricciones técnicas heredadas

* React 18 + Vite 5 + React Router 6, JavaScript.
* No agregar dependencias de interfaz pesadas sin justificarlo.
* El frontend se comunica con el backend solo mediante la API REST existente.
* No dejar código comentado ni estilos sin usar.
* Commits pequeños por pantalla o componente, en una rama `sprint-5-rediseno`, con Pull Request al terminar.

## 11. Entregables esperados

* Tokens y componentes base documentados en `docs/` (guía breve de diseño).
* Todas las pantallas migradas al nuevo diseño.
* Capturas “antes y después” de las pantallas principales.
* Informe de calidad del sprint (plantilla de calidad aplicada a una nueva funcionalidad).
* Registro de la suite de pruebas (297/297) y de la revisión de accesibilidad.
* `docs/reglas.md` y `docs/project-context.md` actualizados.

## 12. Criterios de cierre del sprint

* Todas las historias US-S5-01 a US-S5-08 en estado Listo en Jira.
* Todas las pantallas del punto 7.3 con el nuevo diseño.
* Suite completa en verde y flujo extremo a extremo validado.
* Pull Request revisado e integrado.
* Informe de calidad y capturas “antes y después” entregados.
