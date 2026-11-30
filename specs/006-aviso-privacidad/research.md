# Investigación: Sprint 6 - Aviso de privacidad y pie de página (Fase A)

**Fecha**: 2026-11-30 | **Plan**: [plan.md](./plan.md)

Esta fase resuelve todas las decisiones de diseño abiertas y documenta el criterio aplicado.
Cada decisión registra la opción elegida, su fundamento y las alternativas descartadas.

## D1. Ubicación de la página del aviso

- **Decisión**: una página nueva `frontend/src/pages/AvisoPrivacidad.jsx` enrutada en
  `/privacidad`, montada como ruta hermana de `/login` en `App.jsx`, es decir, **fuera** del
  `<Route element={<Layout />}>` y sin envolverla en `RutaProtegida`.
- **Fundamento**: FR-001 exige que la ruta sea accesible sin iniciar sesión. `Layout` redirige a
  `/login` cuando no hay sesión y `RutaProtegida` exige autenticación y rol, por lo que la ruta
  pública debe quedar por encima de ambas. La ruta se declara antes de la ruta comodín `"*"`
  existente para que no sea absorbida por ella.
- **Alternativas descartadas**:
  - *Reutilizar `RutaProtegida` con un rol "público"*: esa comprobación vive en el backend, que no
    debe modificarse; obligaría a un cambio de contrato en la API.
  - *Servir el aviso como un archivo estático suelto en `public/`*: quedaría fuera del enrutado de
    la aplicación, sin el tema común, sin navegación por teclado consistente y sin la capacidad
    de volver al panel con la sesión iniciada (escenario de aceptación 6 de la Historia 1).
  - *Mostrar el aviso dentro del panel como una pantalla más*: exigiría sesión, contradiciendo
    el requisito de acceso público.

## D2. Fuente del contenido del aviso

- **Decisión**: el texto del aviso, su versión, su fecha de última actualización y sus marcadores
  viven en un único módulo de configuración `frontend/src/config/avisoPrivacidad.js`, con la
  forma de un arreglo de apartados. La página `AvisoPrivacidad.jsx` solo lo presenta.
- **Fundamento**: el proyecto ya usa este patrón para la fuente única de navegación
  (`config/navegacion.js`). Centralizar el contenido evita que la versión 1.0 y la fecha
  2026-11-30 queden duplicadas en la página y en el documento de `docs/`, que deben coincidir
  (FR-030, FR-031, SC-009) y que, además, deben mostrar los mismos marcadores `[COMPLETAR: ...]`.
- **Alternativas descartadas**:
  - *Escribir el texto directamente dentro del JSX*: dificulta contrastarlo contra el documento de
    `docs/` y reparte los marcadores por el marcado.
  - *Cargarlo desde la API REST*: requeriría un endpoint nuevo, es decir, tocar el backend, lo
    que el alcance prohíbe explícitamente (FR-033, FR-034).
  - *Importar el `.md` de `docs/` como texto*: `docs/` está fuera del directorio de la aplicación
    y no lo incluye el empaquetado de Vite; obligaría a duplicar el archivo o a mover la fuente
    de verdad, contradiciendo FR-030.

## D3. Pie de página: componente compartido y punto de montaje

- **Decisión**: un componente `frontend/src/components/PiePagina.jsx`, montado dentro de
  `Layout.jsx` como hermano posterior de `<main className="panel-contenido">` dentro de
  `.panel-cuerpo`.
- **Fundamento**: FR-017 exige que el pie se aplique en la estructura común que envuelve a todas
  las pantallas, de modo que toda pantalla nueva lo herede sin trabajo adicional. `Layout` es
  exactamente esa estructura común. La columna `.panel-cuerpo` es `display: flex` con
  `flex-direction: column` y `.panel-contenido` tiene `flex: 1`, por lo que el pie queda
  empujado al final del área visible sin posicionamiento absoluto y sin solaparse con la barra
  lateral ni con la barra superior (FR-020, FR-027).
- **Alternativas descartadas**:
  - *Poner el pie dentro de `.panel-contenido`*: quedaría limitado al ancho máximo del contenido y
    con el relleno interno de la página, leyéndose como parte del contenido y no como cierre del
    panel.
  - *Poner el pie en `App.jsx` debajo de `<Outlet>`*: `App.jsx` no tiene un punto de montaje común
    a las pantallas autenticadas; obligaría a envolver el enrutado del panel con un contenedor
    adicional.
  - *Pie con `position: fixed`*: se superpondría al contenido en pantallas con tablas largas y
    violaría FR-020.

## D4. Texto del enlace

- **Decisión**: el texto visible del enlace es exactamente "Aviso de privacidad", tanto en el pie
  de página como en la portada.
- **Fundamento**: FR-022 lo fija de forma literal y SC-013 exige que el usuario encuentre el
  enlace en menos de 10 segundos; un texto predecible y en español claro es la forma más rápida
  de localizarlo.
- **Alternativas descartadas**:
  - *"Política de privacidad"*: término habitual, pero no es el que fija la especificación.
  - *Solo un icono*: no cumpliría el texto visible exigido y sería menos descubrible por teclado
    y para lectores de pantalla.

## D5. Enlace en la portada de inicio de sesión

- **Decisión**: un enlace de texto discreto con el texto "Aviso de privacidad", ubicado dentro del
  bloque del formulario, como último elemento y justo debajo del texto de ayuda de contraseña,
  con una clase propia en `Login.css` (`login-enlace-privacidad`) y un bloque contenedor
  `login-ayuda`.
- **Fundamento**: el equipo acordó expresamente esta forma (clarificación del 2026-11-30) y
  FR-028 la exige. Un enlace de texto al final del bloque de ayuda no altera la retícula de la
  portada (pantalla partida), ni el carrusel, ni sus animaciones: el carrusel vive en el panel de
  marca (`aside`) y el formulario en la columna derecha, de modo que agregar una línea dentro del
  formulario no reprograma ninguna transición del carrusel ni cambia su tiempo de carga. Agrupar
  la nota y el enlace en un bloque propio permite espaciar el enlace con su `margin-top` de 12 px
  de forma independiente del `gap` que el formulario aplica entre sus hijos.
- **Alternativas descartadas**:
  - *Pie de página completo en la portada*: la portada no pertenece al panel y la aclaración del
    equipo limitó la intervención a "únicamente un enlace discreto de texto".
  - *Enlace dentro de la barra lateral o superior*: no existen en la portada; obligaría a
    introducir el panel, es decir, a modificar el diseño completo de la portada.
  - *Enlace dentro del texto de la nota de ayuda existente*: mezclaría un texto preexistente con
    el enlace, menos discreto y menos fácil de localizar.

## D6. Estilos: reutilización del tema del Sprint 5

- **Decisión**: los estilos del aviso y del pie se agregan como un bloque nuevo dentro de
  `frontend/src/styles/tema.css`, usando únicamente los tokens ya definidos (`--color-*`,
  `--esp-*`, `--texto-*`, `--borde`, `--radio`, `--sombra`). La clase del enlace de la portada se
  declara en `Login.css`, que es el archivo de estilos propio de la portada y ya define su paleta
  oscura.
- **Fundamento**: FR-023 exige seguir el sistema de diseño vigente sin escribir colores ni
  espaciados a mano, y el Principio XI exige que los tokens se declaren en un único archivo de
  tema. `Login.css` mantiene su propia paleta oscura (la portada no usa el tema claro del panel),
  por lo que el enlace de la portada debe tomar sus colores de ese archivo y no del tema del
  panel: mezclar las dos paletas rompería el contraste de la portada.
- **Alternativas descartadas**:
  - *Archivo CSS nuevo para la página del aviso*: contradice la fuente única de estilos (FR-023).
  - *Estilos en línea en el JSX*: contradice FR-023 y el Principio XI.
  - *Reutilizar el tema claro del panel en la portada*: alteraría el diseño de la portada, que
    FR-029 prohíbe.

## D7. Marcadores de datos pendientes

- **Decisión**: los datos que el equipo debe definir aparecen en el aviso con marcadores visibles
  del tipo `[COMPLETAR: responsable]`, `[COMPLETAR: domicilio]`,
  `[COMPLETAR: medio de contacto ARCO]` y `[COMPLETAR: plazo de conservación]`, escritos como
  texto plano entre corchetes, y se repiten idénticos en el documento de `docs/`.
- **Fundamento**: es la forma acordada por el equipo (clarificación del 2026-11-30) y cumple
  FR-003, FR-009, FR-011 y SC-006: el apartado se muestra completo, se hace visible lo que falta
  y ningún dato se presenta como confirmado.
- **Alternativas descartadas**:
  - *Dejar el apartado vacío*: el visitante no distinguiría "aún no definido" de "no aplica"
    (FR-003).
  - *Escribir un valor de ejemplo*: se presentaría como dato confirmado y podría inducir a error
    (SC-006).
  - *Anotar en una nota aparte*: el marcador junto al dato es donde el equipo debe intervene.

## D8. Accesibilidad del enlace y del aviso

- **Decisión**: el pie y el enlace de la portada son enlaces de texto reales (`<a>`/`Link`) con
  foco visible por teclado y con la clase `focus-visible` que el tema ya define para el resto de
  componentes; el aviso usa encabezados jerárquicos (`h1` por el título del aviso y `h2` por
  cada apartado) para que su estructura sea navegable por encabezados con lector de pantalla.
- **Fundamento**: FR-024 y FR-025 exigen operabilidad con teclado, foco visible y contraste AA.
  El tema ya define el anillo de foco (token `--color-foco` y `--radio-foco`) y lo aplica con
  `:focus-visible` en los enlaces del panel, de modo que el pie hereda el mismo comportamiento.
- **Alternativas descartadas**:
  - *Enlace con evento `onClick` y `navigate()`*: no produce un enlace semántico, no es
    anunciable por lector de pantalla ni se puede abrir en una pestaña nueva.
  - *Botón con estilo de enlace*: mezcla semánticas y no cumple el texto visible esperado.

## D9. Estructura de los apartados del aviso

- **Decisión**: el contenido se modela como un arreglo de apartados, cada uno con `id`, `titulo` y
  `parrafos` (textos planos, sin HTML embebido), más un encabezado con la versión y la fecha. La
  página los recorre en orden y cada apartado se renderiza con su `id` para poder enlazarlo
  individualmente.
- **Fundamento**: el aviso tiene diez apartados fijos y numerados por `docs/sprint-6.md` §5 y por
  FR-002; modelarlos como datos evita duplicar el marcado y permite contarlos y verificarlos de
  forma automática (SC-003). El texto plano evita inyectar contenido y mantiene el aviso legible
  para lectores de pantalla.
- **Alternativas descartadas**:
  - *JSX con diez bloques escritos a mano*: el marcado se repite y el conteo de apartados deja de
    ser verificable de un vistazo.
  - *Markdown renderizado en tiempo de ejecución*: exigiría una dependencia de Markdown, que
    FR-042 prohíbe.

## D10. Verificación sin suite de interfaz

- **Decisión**: no se crea una suite de pruebas de interfaz. La validación se hace con la suite
  existente del backend (297 casos, gate de cierre), el flujo extremo a extremo de reportes, la
  comprobación de que `frontend/package.json` no cambió de dependencias, la revisión manual de la
  cobertura de pantallas y la comparación del contenido publicado contra el documento de `docs/`.
- **Fundamento**: el insumo del sprint y la especificación no piden pruebas de interfaz, y el
  proyecto no cuenta con infraestructura de pruebas de frontend (ni Vitest ni Testing Library
  instalados). Introducirla exigiría dependencias nuevas, que FR-042 prohíbe.
- **Alternativas descartadas**:
  - *Instalar Vitest y Testing Library*: son dependencias nuevas, prohibidas por FR-042 y por el
    Principio III; la cobertura de este sprint es de presentación y se valida mejor de forma manual
    y contrastada.
  - *Pruebas de extremo a extremo nuevas*: el flujo de extremo a extremo existente ya cubre que el
    panel sigue operando igual tras el cambio.

## D11. Etiquetado visual de los marcadores

- **Decisión**: los marcadores `[COMPLETAR: ...]` se muestran como texto plano visible dentro del
  párrafo del apartado, sin estilo adicional que los oculte ni los disimule.
- **Fundamento**: SC-006 exige que el 100 % de los datos no definidos aparezcan marcados de forma
  explícita y que ninguno se presente como dato confirmado. Un resaltado decorativo podría
  atenuar los corchetes o el texto, y por tanto incumplir el criterio.
- **Alternativas descartadas**:
  - *Resaltar el marcador con un chip de alerta*: mejoraría la lectura, pero el proyecto ya tiene
    el componente `Aviso` para ese uso y el texto del aviso debe poder copiarse y leerse como
    documento; el chip añade ruido visual a un documento normativo.
  - *Ocultar los marcadores en producción*: contradice FR-003 y SC-006 de forma directa.
