# Investigación: Sprint 5 - Rediseño visual profesional del panel

**Fecha**: 2026-11-29 | **Plan**: [plan.md](./plan.md)

Esta fase resuelve todas las decisiones de diseño abiertas y documenta el criterio aplicado.
Cada decisión registra la opción elegida, su fundamento y las alternativas descartadas.

## D1. Mecanismo de estilos del panel

- **Decisión**: un único archivo de tema (`frontend/src/styles/tema.css`) que declara variables
  CSS en `:root` y las clases comunes del panel; cada componente compartido aporta sus clases en
  ese mismo archivo, agrupadas por bloque y documentadas con un comentario de encabezado.
- **Fundamento**: el insumo del sprint y la constitución exigen una fuente única de estilos
  (FR-001, FR-007) y el proyecto ya usa esta vía con `tema.css`. Mantener un solo archivo evita
 imports dispersos y hace que la eliminación de estilos duplicados sea trivial.
- **Alternativas descartadas**:
  - *CSS Modules por componente*: aísla estilos, pero rompe la fuente única de tokens y obliga a
    referencias cruzadas para estados compartidos (por ejemplo, el botón dentro de una tabla).
  - *Estilos en línea en cada componente*: multiplica la duplicación que este sprint elimina.
  - *Un archivo por componente*: contradice el requisito de un único archivo de tema.

## D2. Librería de componentes de interfaz

- **Decisión**: no incorporar ninguna librería de componentes; los componentes base se escriben
  a mano con CSS propio.
- **Fundamento**: FR-049 y el Principio III de la constitución prohíben dependencias sin
  justificar, y la recomendación del insumo del sprint es CSS propio. Además, una librería
  arrastraría estilos propios que habría que sobreescribir, contradiciendo el control del
  acento rojo.
- **Alternativas descartadas**:
  - *Biblioteca de componentes completa*: حجم, estilos por defecto y tema a sobreescribir.
  - *Librería de iconos*: los iconos SVG ya están en `components/iconos.jsx` y cubren las
    secciones del menú; un paquete externo solo añade peso.

## D3. Paleta y tema

- **Decisión**: tema claro para todo el panel. Fondo de página gris muy claro, superficies
  blancas, bordes suaves y sombra discreta. El rojo de la marca (`#e53935`) se conserva como
  acento: elemento activo del menú, botones principales, series principales de las gráficas y
  enlaces. Se mantiene una variante suave del rojo para fondos secundarios, verde para
  tendencias al alza, rojo para tendencias a la baja y ámbar para avisos.
- **Fundamento**: FR-002, FR-003 y el insumo del sprint (tema claro con acento rojo). El valor del
  acento ya está definido en el tema actual, por lo que se conserva para no alterar la
  identidad visual de la marca.
- **Alternativas descartadas**:
  - *Mantener el tema oscuro actual*: contradice la dirección de diseño del sprint.
  - *Tema conmutable claro/oscuro*: el insumo lo deja como mejora opcional y fuera de alcance.

## D4. Tipografía

- **Decisión**: una sola familia sans-serif del sistema (`system-ui` con respaldo en
  `Segoe UI`, `Roboto` y `Helvetica Neue`) y una escala fija de cuatro tamaños (título, subtítulo,
  texto, texto pequeño).
- **Fundamento**: el insumo menciona "una sola familia sans-serif (por ejemplo Inter)". Cargar
  Inter desde una CDN o desde un paquete añadiría una dependencia y una dependencia de red, lo
  que contradice el Principio III. La pila del sistema resuelve el mismo objetivo tipográfico
  sin coste ni descarga externa.
- **Alternativas descartadas**:
  - *Inter autoalojada como paquete*: dependencia nueva para el mismo resultado visual.
  - *Inter por CDN*: el panel no debe depender de red para verse correctamente.

## D5. Gráficas del panel

- **Decisión**: las gráficas se dibujan con SVG generado en JSX a partir de los valores que el
  panel ya recibe; no se incorpora ninguna librería de gráficas.
- **Fundamento**: el insumo pide "gráficas de barras y líneas" dentro del diseño, y la
  prohibición de dependencias de interfaz. SVG en línea es suficiente para barras, líneas y
  áreas del tamaño que maneja el dashboard actual y mantiene el acento rojo de la serie
  principal.
- **Alternativas descartadas**:
  - *Librería de gráficas*: dependencia prohibida por FR-049 y por la constitution.
  - *Canvas*: más complejidad de accesibilidad (el contenido no queda en el DOM) sin ganancia
    visual a esta escala.

## D6. Iconografía

- **Decisión**: `frontend/src/components/iconos.jsx` se convierte en la fuente única de iconos;
  se completa con los iconos que falten y se reutiliza en menú, botones de icono y tarjetas.
- **Fundamento**: ya existe un conjunto SVG en línea, sin dependencia, y el insumo pide "un solo
  conjunto (`iconos.jsx`) usado de forma consistente".
- **Alternativas descartadas**:
  - *Paquete de iconos*: dependencia nueva.
  - *Emojis o caracteres*: no son consistentes entre sistemas operativos.

## D7. Componentes compartidos y su forma

- **Decisión**: diez componentes en archivos propios dentro de `frontend/src/components/`:
  `Layout`, `BarraLateral`, `BarraSuperior`, `Boton`, `Tabla`, `Campo`, `Chip`, `Aviso`,
  `Cargando` y `SinResultados`. Cada uno expone una interfaz de props pequeña y estable
  (documentada en `contracts/componentes-ui.md`) y solo presentación: ninguno consulta datos ni
  valida reglas de negocio.
- **Fundamento**: FR-008, FR-009 y el bloque de alcance técnico del insumo del sprint. Separar
  cada componente en su propio archivo permite revisarlos y probarlos por separado.
- **Alternativas descartadas**:
  - *Un único archivo con todos los componentes*: dificulta la revisión por commit y se aparta
    del estándar ya usado en el repositorio.
  - *Componente "Tarjeta" genérico con muchas variantes*: menos explícito que un componente por
    responsabilidad visual.

## D8. Estructura del panel y enrutado

- **Decisión**: `Layout` envuelve las rutas autenticadas mediante el `Outlet` de React Router 6
  y compone `BarraLateral` + `BarraSuperior` + el área de contenido. `App.jsx` conserva las rutas
  actuales y el envoltorio `RutaProtegida` (que aplica los roles); la ruta `/login` y la
  portada quedan fuera del `Layout`.
- **Fundamento**: React Router 6 ya está en uso y `RutaProtegida` centraliza la autorización por
  rol; montar el `Layout` por encima no altera la lógica de rutas ni los permisos.
- **Alternativas descartadas**:
  - *Envolver cada pantalla por separado*: repetiría la composición 15 veces.
  - *Cambiar a enrutado por archivo*: cambiaría el enrutamiento actual sin necesidad.

## D9. Fuente de verdad de la navegación por rol

- **Decisión**: la definición de módulos, rutas y condición de visibilidad por rol que hoy vive
  en `App.jsx` se extrae a un módulo de configuración compartido (`frontend/src/config/navegacion.js`)
  y la consumen tanto la barra lateral como cualquier vista que necesite listar secciones. Las
  condiciones de visibilidad se **copian literalmente**, sin ampliarlas ni restringirlas.
- **Fundamento**: FR-011 y lasection "Límites de alcance": la visibilidad del menú replica los
  permisos que el backend ya valida, y el Principio V recuerda que ocultar opciones no es una
  medida de seguridad, por lo que el backend sigue siendo la autoridad.
- **Alternativas descartadas**:
  - *Consultar los permisos al backend*: añadiría un endpoint, lo que está prohibido en este
    sprint.
  - *Reescribir las condiciones "para mejorarlas"*: cambiaría permisos, fuera de alcance.

## D10. Menú en pantallas pequeñas

- **Decisión**: la barra lateral permanece visible a partir de 1024 px de ancho; por debajo se
  convierte en un botón de menú que abre un panel superpuesto con el mismo contenido y se
  cierra al elegir una sección o al pulsar Escape o fuera del panel. El contenido principal
  ocupa el ancho completo, sin barra lateral fija.
- **Fundamento**: FR-014 y FR-040 (360 px, 768 px y 1280 px sin desplazamiento horizontal).
- **Alternativas descartadas**:
  - *Barra lateral contraída a iconos*: con muchas secciones resulta poco legible y no cabe
    bien a 360 px.
  - *Menú horizontal superior*: con catorce secciones no es viable en móvil.

## D11. Contraste y foco visible

- **Decisión**: la paleta se fija con valores que cumplen contraste AA (texto principal `#111827`
  sobre superficie blanca o fondo `#f4f6f8`, texto secundario `#4b5563`, acento `#e53935` solo
  como color de superficie o de borde en textos grandes, y blanco sobre acento para botones
  primarios). El foco se muestra con un contorno de 2 px del acento más un desplazamiento de 2 px,
  sin eliminar el contorno por defecto.
- **Fundamento**: FR-037, FR-038 y el Principio XI. Se evita aplicar el rojo de la marca como
  color de texto pequeño sobre blanco para no romper el nivel AA.
- **Alternativas descartadas**:
  - *Aplicar el rojo a todo texto activo*: baja contraste en textos pequeños.

## D12. Estados de interfaz

- **Decisión**: tres componentes específicos —`Cargando`, `SinResultados` y `Aviso`— más el estado
  vacío integrado en `Tabla`. `Aviso` admite tipo (error, éxito, información), mensaje y una
  acción opcional de reintento. El botón de reintento reutiliza el componente `Boton`.
- **Fundamento**: FR-032 a FR-035 y las historias US-S5-06 y US-S5-08.
- **Alternativas descartadas**:
  - *Mensajes escritos a mano en cada pantalla*: es exactamente la duplicación que se elimina.
  - *Notificaciones tipo toast*: requieren temporizadores y no se anuncian de forma fiable a los
    lectores de pantalla.

## D13. Componente `Tabla` y su relación con `TablaReporte`

- **Decisión**: `Tabla` es el componente base (contenedor con desplazamiento interno, cabecera
  fija, resalte de fila y acciones al final). `TablaReporte` se conserva porque conoce el
  contrato de los reportes del Sprint 4 (columnas, filas, paginación), pero se apoya en `Tabla`
  y en `Cargando`/`SinResultados` en lugar de definir su propio marcado.
- **Fundamento**: FR-014, FR-017 y FR-030 sin duplicar la lógica de paginación ya verificada.
- **Alternativas descartadas**:
  - *Reescribir la paginación en `Tabla`*: arriesga el comportamiento ya validado del Sprint 4.

## D14. Eliminación de estilos duplicados

- **Decisión**: al final de la migración se borran `estilos.css`, `Clientes.css`, `Usuarios.css`,
  `Rutinas.css`, `MiCuenta.css`, `PuntoAcceso.css` e `Inicio.css`, y se retira `EncabezadoPagina.jsx`
  cuando ninguna pantalla lo use. Cada borrado va precedido de la comprobación de que no queda
  ningún `import` del archivo.
- **Fundamento**: FR-050 (nada de estilos sin uso) y el bloque de alcance técnico del insumo.
- **Alternativas descartadas**:
  - *Conservar los archivos "por si acaso"*: contradice FR-050 y mantiene la duplicación.

## D15. Idioma y nomenclatura del código

- **Decisión**: identificadores de código en inglés y comentarios, textos visibles y documentación
  en español, con las clases CSS en español y con prefijo `panel-` para distinguirlas de las
  clases heredadas que se van eliminando.
- **Fundamento**: convención del proyecto (AGENTS.md) y legibilidad para el equipo del curso.
- **Alternativas descartadas**:
  - *Clases en inglés*: mezcla con el resto del proyecto y con la documentación en español.

## D16. Color de la barra lateral del panel

- **Decisión**: la barra lateral usa el rojo de la marca con degradado vertical de `#c62828`
  (arriba) a `#8e1b1b` (abajo). Los valores viven en tokens del tema
  (`--color-lateral-inicio`, `--color-lateral-fin`, `--color-lateral-texto`,
  `--color-lateral-texto-tenue`, `--color-lateral-hover`, `--color-lateral-activo-fondo`,
  `--color-lateral-activo-texto`, `--color-lateral-foco`), nunca como colores sueltos en el
  componente. El enlace activo se muestra con fondo blanco y texto e icono en `#c62828`; el
  hover usa `rgba(255, 255, 255, 0.12)`; el foco de teclado es un contorno blanco.
- **Fundamento**: la imagen de referencia usa barra lateral en color de marca con el elemento
  activo en blanco. El degradado da profundidad sin romper el estilo sobrio del panel.
- **Contraste (medido sobre el degradado)**: enlaces con `rgba(255,255,255,0.88)` alcanzan 4.64:1
  en la parte superior y 7.30:1 en la inferior; el hover con texto blanco puro alcanza 4.72:1;
  el elemento activo (`#c62828` sobre blanco) y el logo alcanzan 5.62:1. Todos cumplen el nivel
  AA.
- **Desviación documentada**: los títulos de sección se implementaron con rosa claro `#ffe0e0`
  (4.54:1) en lugar de `rgba(255,255,255,0.65)`, que medía 3.14:1 sobre la parte superior del
  degradado y por tanto no cumplía AA para texto pequeño. Con `#ffe0e0` se conserva la intención
  visual de un título apagado y rosado dentro de una barra roja.
- **Alternativas descartadas**:
  - *Barra lateral blanca con acento rojo*: era el diseño inicial, pero la referencia pide la
    barra en color de marca.
  - *Rojo plano sin degradado*: menos profesional y sin la profundidad de la referencia.
  - *Mantener `rgba(255,255,255,0.65)` en los títulos*: incumple el contraste AA exigido por la
    especificación (FR-038).
