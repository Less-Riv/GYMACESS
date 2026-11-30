# Especificación de la Funcionalidad: Sprint 5 - Rediseño visual profesional del panel

**Rama de la funcionalidad**: `sprint-5-rediseno`

**Creada**: 2026-11-29

**Estado**: Borrador

**Entrada**: Descripción del usuario: "Lee docs/sprint-5.md y especifica el Sprint 5: rediseño profesional de TODAS las pantallas del panel. Tema claro con acento rojo, estilo dashboard con barra lateral, tarjetas de indicadores, gráficas y listas. Pantallas incluidas: Inicio (Dashboard), Usuarios, Personal, Clientes, ClienteDetalle, Membresías, TiposMembresia, Pagos, PuntoAcceso, Accesos, Entrenadores, Rutinas, MiCuenta y Reportes. La portada (Login.jsx y Login.css) NO se modifica y conserva sus animaciones. Solo se modifica frontend/. El backend y la base de datos no se tocan. Mantén las 297 pruebas del backend en verde."

## Alcance heredado y no reabierto

Este sprint parte de la base entregada en `specs/001-base-usuarios-clientes` (Sprint 1),
`specs/002-membresias-pagos-acceso-facial` (Sprint 2),
`specs/003-entrenadores-rutinas-dashboard` (Sprint 3) y
`specs/004-reportes-basicos` (Sprint 4), que ya entregaron: inicio de sesión con JWT, roles y
permisos validados en el backend, gestión de usuarios, registro, consulta y modificación de
clientes, tipos de membresía, membresías y sus estados, pagos y adeudos, información facial,
identificación, control de acceso con registro de accesos, auditoría funcional, gestión de
entrenadores, asignaciones, rutinas, objetivos, progresos, vista propia del cliente, consulta de
la carga del personal, dashboard administrativo y los reportes básicos con filtros, paginación y
exportación a PDF.

Esta especificación NO redefine ninguna de esas funcionalidades y NO modifica sus reglas de
negocio. Lo único nuevo de este sprint es la capa de presentación del panel: un sistema de
diseño único y su aplicación profesional a todas las pantallas autenticadas.

Conforme a `docs/sprint-5.md` y a la constitución v1.3.0 (principios I, II, X, XI y sección
"Alcance del Sprint 5: Rediseño Visual"), esta funcionalidad:

* Se ejecuta **únicamente en `frontend/`**. `backend/`, `database/` y los scripts de validación
  de extremo a extremo no se modifican.
* **No altera** rutas, contratos ni datos de la API REST, ni la estructura o los datos de MySQL.
* **No agrega** funcionalidades nuevas al alcance funcional del MVP ni cambia reglas de negocio,
  roles o permisos.
* **No modifica** la portada de inicio de sesión (`Login.jsx` y `Login.css`), que conserva su
  diseño y sus animaciones actuales.
* Exige mantener las **297 pruebas del backend en verde** y el flujo extremo a extremo del
  Sprint 4 funcionando.

Fuera de este sprint quedan, conforme a `docs/sprint-5.md` §8: nuevas funcionalidades, cambios en
la API o en la base de datos, cualquier cambio en la portada o inicio de sesión, cambio de
logotipo o de nombre del producto, aplicación móvil nativa, tema claro/oscuro conmutable,
traducción a otros idiomas y la incorporación de una librería de componentes de interfaz sin
justificación previa.

## Escenarios de usuario y pruebas *(obligatorio)*

### Historia de usuario 1 - Sistema de diseño unificado (Prioridad: P1) [US-S5-01]

Como equipo, queremos definir el color, la tipografía, el espaciado, los bordes, las sombras y
los componentes base en un único lugar, para que todas las pantallas del panel se vean iguales y
las correcciones futuras se apliquen en un solo punto.

**Por qué esta prioridad**: es el fundamento del rediseño. Sin un sistema de diseño único, cada
pantalla seguiría teniendo su propio estilo y el sprint no aportaría consistencia.

**Prueba independiente**: se puede revisar el archivo único de tema y los componentes base, y
comprobar que los colores, tamaños y espacios del panel provienen de ahí, sin valores escritos
a mano en las pantallas.

**Escenarios de aceptación**:

1. **Dado** el panel abierto con cualquier rol, **Cuando** el usuario recorre distintas
   pantallas, **Entonces** todas comparten la misma paleta, la misma escala de espaciado, la misma
   tipografía y los mismos estilos de botón, campo, tabla, tarjeta y estado.
2. **Dado** una pantalla del panel, **Cuando** se revisa su definición visual, **Entonces** los
   colores y espaciados provienen del archivo único de tema y no hay valores escritos a mano
   salvo excepciones justificadas y documentadas.
3. **Dado** una pantalla del panel, **When** el usuario la compara con la de referencia del
   diseño, **Entonces** el acento rojo de la marca se usa en el elemento activo del menú, en los
   botones principales y en las series principales de las gráficas.

---

### Historia de usuario 2 - Navegación con barra lateral y barra superior (Prioridad: P1) [US-S5-02]

Como usuario, quiero una barra lateral con las secciones permitidas para mi rol y una barra
superior con mi nombre, mi rol y el cierre de sesión, para moverme por el sistema sin perderme y
sin ver secciones que no me corresponden.

**Por qué esta prioridad**: la navegación es el esqueleto del panel; sin ella, el resto de
pantallas no tienen dónde apoyarse.

**Prueba independiente**: se puede iniciar sesión con un rol concreto y comprobar qué secciones
aparecen en la barra lateral, cuál queda activa y que el cierre de sesión está disponible.

**Escenarios de aceptación**:

1. **Dado** un usuario autenticado, **Cuando** entra al panel, **Entonces** ve una barra lateral
   con las secciones permitidas para su rol y una barra superior con su nombre, su rol y el
   cierre de sesión.
2. **Dado** un usuario de rol administrador, **When** revisa la barra lateral, **Entonces** ve las
   secciones de usuarios, tipos de membresía, reportes, dashboard y resto de secciones
   administrativas, igual que los permisos que ya tiene.
3. **Dado** un usuario de rol entrenador, **When** revisa la barra lateral, **Entonces** no le
   aparecen las secciones reservadas al administrador ni a la recepcionista.
4. **Dado** un usuario en cualquier pantalla del panel, **When** observa la barra lateral,
   **Entonces** la sección de la pantalla actual se distingue visualmente del resto.
5. **Dado** un usuario autenticado, **When** busca la salida del sistema, **Entonces** el cierre
   de sesión está disponible sin salir de la pantalla en la que se encuentra.

---

### Historia de usuario 3 - Inicio (Dashboard) con indicadores, gráficas y resumen (Prioridad: P1) [US-S5-03]

Como usuario, quiero un inicio claro y ordenado, con tarjetas de indicadores, gráficas y un panel
lateral de resumen, para entender de inmediato el estado del gimnasio y llegar rápido a lo
importante.

**Por qué esta prioridad**: es la primera pantalla que ve el usuario al entrar y define el
estilo esperado del resto del panel.

**Prueba independiente**: se puede abrir el inicio con un usuario administrador y comprobar la
disposición de las tarjetas, las gráficas y el resumen lateral con la información disponible.

**Escenarios de aceptación**:

1. **Dado** un usuario administrador en el inicio, **When** carga la pantalla, **Entonces** ve
   tarjetas de indicadores con su tendencia, al menos una gráfica y un panel lateral de resumen.
2. **Dado** el inicio con información disponible, **When** el usuario compara el diseño con la
   referencia, **Entonces** el fondo es claro, las tarjetas son blancas con bordes redondeados y
   sombra suave, y el acento es el rojo de la marca.
3. **Dado** el inicio, **When** el usuario interactúa con un indicador, **Entonces** puede
   llegar a la sección de detalle correspondiente sin perder su sesión ni su contexto.

---

### Historia de usuario 4 - Gestión de clientes, membresías y pagos (Prioridad: P2) [US-S5-04]

Como recepcionista, quiero que las pantallas de clientes, membresías, pagos y punto de acceso
tengan tablas, filtros y formularios consistentes, para trabajar más rápido y con menos errores.

**Por qué esta prioridad**: son las pantallas de uso diario del personal de recepción, y el
beneficio se nota en la carga de trabajo cotidiana.

**Prueba independiente**: se puede registrar un cliente, asignarle una membresía y registrar un
pago usando los formularios renovados, con el mismo resultado que antes del rediseño.

**Escenarios de aceptación**:

1. **Dado** un recepcionista en la pantalla de clientes, **When** busca y filtra, **Entonces**
   encuentra la lista en una tabla con cabecera fija, resalte de fila y acciones al final.
2. **Dado** el formulario de alta o edición de un cliente, **When** el usuario lo completa,
   **Entonces** las etiquetas son visibles, los errores aparecen junto al campo y el botón
   principal queda a la derecha.
3. **Dado** un recepcionista, **When** registra un pago y asigna una membresía, **Entonces** el
   resultado se muestra con el diseño del panel y el dato queda igual que antes del rediseño.
4. **Dado** la pantalla de punto de acceso, **When** el usuario captura el rostro o verifica un
   código, **Entonces** el resultado se presenta con el diseño del panel y se mantiene el mismo
   criterio de autorización.

---

### Historia de usuario 5 - Entrenadores, rutinas y reportes (Prioridad: P2) [US-S5-05]

Como entrenador y como administrador, quiero que las pantallas de entrenadores, rutinas y reportes
sigan el mismo diseño, para tener una experiencia uniforme en toda la aplicación.

**Por qué esta prioridad**: completa la cobertura del panel y evita que queden zonas con el
estilo anterior.

**Prueba independiente**: se puede generar un reporte con filtros, recorrerlo y exportarlo, con
el mismo resultado que antes del rediseño.

**Escenarios de aceptación**:

1. **Dado** un entrenador en rutinas, **When** crea o revisa una rutina, **Entonces** el
   formulario, la lista de ejercicios y los datos del cliente usan el mismo diseño del panel.
2. **Dado** un administrador en reportes, **When** elige un reporte, aplica filtros y avanza de
   página, **Entonces** la tabla, los totales y la paginación siguen el diseño del panel y los
   datos son los mismos que antes del rediseño.
3. **Dado** un administrador en reportes, **When** exporta el resultado a archivo, **Entonces** el
   archivo generado es idéntico en contenido al que se mostraba en pantalla.

---

### Historia de usuario 6 - Estados de la interfaz (Prioridad: P3) [US-S5-06]

Como usuario, quiero ver indicadores de carga, mensajes de "sin resultados" y avisos de error
claros con opción de reintentar, para saber siempre qué está pasando y qué hacer a continuación.

**Por qué esta prioridad**: mejora la percepción de calidad, pero el sistema ya responde; es
accesorio frente a la consistencia visual.

**Prueba independiente**: se puede forzar una consulta sin resultados y una consulta con error,
y comprobar el formato uniforme del estado vacío y del aviso de error.

**Escenarios de aceptación**:

1. **Dado** una pantalla que está consultando información, **When** la consulta está en curso,
   **Entonces** se muestra un indicador de carga con el diseño del panel.
2. **Dado** una consulta que no arroja resultados, **When** termina, **Entonces** se muestra un
   mensaje claro de "sin resultados" y no un mensaje de error.
3. **Dado** una consulta que falla, **When** termina, **Entonces** se muestra un aviso de error
   comprensible, sin detalles técnicos, y con una opción para reintentar.

---

### Historia de usuario 7 - Accesibilidad y adaptación a pantallas (Prioridad: P3) [US-S5-07]

Como usuario, quiero poder usar el sistema con teclado, con buen contraste y desde distintos
tamaños de pantalla, para que la herramienta sea cómoda y accesible.

**Por qué esta prioridad**: la constitución exige que la interfaz sea clara y usable; el
rediseño es la oportunidad natural para cumplir estos criterios de una vez.

**Prueba independiente**: se puede recorrer el panel solo con teclado y abrirlo en distintos
anchos de ventana, comprobando foco visible, contraste y ausencia de desplazamiento horizontal.

**Escenarios de aceptación**:

1. **Dado** un usuario que no usa el ratón, **When** recorre el panel, **Entonces** puede
   desplazarse entre secciones, abrir formularios y activar acciones solo con el teclado, con el
   foco siempre visible.
2. **Dado** el panel abierto en una ventana angosta de celular, **When** el usuario navega,
   **Entonces** el menú se adapta y sigue permitiendo llegar a todas las secciones.
3. **Dado** el panel abierto a 360 px, 768 px y 1280 px de ancho, **When** se recorre cualquier
   pantalla, **Entonces** no aparece desplazamiento horizontal en la página.

---

### Historia de usuario 8 - Cierre y calidad del rediseño (Prioridad: P3) [US-S5-08]

Como equipo, queremos comprobar que el rediseño no rompió ninguna funcionalidad y documentar el
antes y el después, para entregar evidencia de calidad.

**Por qué esta prioridad**: es la garantía de que el sprint se puede entregar sin comprometer lo
ya construido.

**Prueba independiente**: se puede ejecutar la suite de pruebas y el flujo extremo a extremo, y
revisar el informe de calidad con las capturas entregadas.

**Escenarios de aceptación**:

1. **Dado** el rediseño terminado, **When** se ejecuta la suite de pruebas del backend,
   **Entonces** las 297 pruebas pasan en verde, sin pruebas omitidas ni canceladas.
2. **Dado** el rediseño terminado, **When** se ejecuta el flujo extremo a extremo de reportes,
   **Entonces** finaliza correctamente y sus resultados son los mismos que antes del rediseño.
3. **Dado** el rediseño terminado, **When** se revisa el repositorio, **Entonces** no hay
   cambios en el backend ni en la base de datos, y la portada de inicio de sesión conserva su
   contenido original.
4. **Dado** el rediseño terminado, **When** se revisan los entregables del sprint, **Entonces**
   existen la guía breve de diseño, las capturas de "antes" y "después", el informe de calidad y
   la documentación del proyecto actualizada.

### Casos límite

* ¿Qué ocurre si el usuario no tiene permiso para una sección pero conserva el enlace directo
  en el navegador? La pantalla debe conservar el comportamiento de rechazo ya existente y
  mostrar el mismo aviso de falta de permisos, con el nuevo diseño.
* ¿Qué ocurre si la sección activa es la única visible para el rol? La barra lateral debe
  mostrar esa sección y su estado activo de todos modos.
* ¿Qué ocurre si una tabla tiene más columnas que el ancho disponible? Debe permitirse el
  desplazamiento interno de la tabla, sin provocar desplazamiento horizontal de la página.
* ¿Qué ocurre si la captura de rostro no detecta a nadie o falla la cámara? El resultado debe
  mostrarse con el formato uniforme de estados, sin exponer información técnica, y el flujo
  debe poder reintentarse.
* ¿Qué ocurre si un filtro de reportes deja el conjunto vacío? Debe mostrarse el estado de "sin
  resultados" con el mismo formato del resto de pantallas, no un error.
* ¿Qué ocurre si el usuario cambia de rol en otra sesión? El menú y los permisos mostrados
  deben seguir correspondiendo al rol de la sesión activa.
* ¿Qué ocurre si una pantalla queda sin datos por un fallo de comunicación? Debe mostrarse el
  aviso de error con opción de reintentar, sin contenido parcial inconsistente.
* ¿Qué ocurre con las animaciones de la portada? La portada se mantiene exactamente igual; el
  rediseño del panel no debe alterar su reproducción ni su tiempo de carga.

## Requisitos *(obligatorio)*

### Sistema de diseño

- **FR-001**: El panel DEBE definir color, tipografía, espaciado, bordes, radios y sombras en un
  único archivo de tema compartido por todas las pantallas.
- **FR-002**: El tema del panel DEBE ser claro en todas las pantallas autenticadas.
- **FR-003**: El rojo de la marca DEBE ser el color de acento del panel (elemento activo del
  menú, botones principales, series principales de las gráficas, enlaces) y DEBE existir una
  variante suave para fondos secundarios.
- **FR-004**: El panel DEBE usar una única familia tipográfica sans-serif con una escala definida
  de título, subtítulo, texto y texto pequeño.
- **FR-005**: El panel DEBE usar un único conjunto de iconos de forma consistente.
- **FR-006**: El espaciado y los radios DEBEN seguir una escala uniforme y definida.
- **FR-007**: NO DEBEN quedar colores ni espaciados escritos directamente en las pantallas, salvo
  casos justificados y documentados en el sprint.
- **FR-008**: Las pantallas DEBEN construirse sobre componentes base reutilizables: botón,
  campo, tabla, tarjeta, chip de estado, aviso, modal de confirmación, estado de carga y estado
  de vacío.
- **FR-009**: El conjunto de componentes base DEBE ser compartido por todas las pantallas del
  panel, de modo que un cambio de estilo se aplique de una sola vez.

### Navegación y estructura

- **FR-010**: Todas las pantallas autenticadas DEBEN mostrarse dentro de un panel con barra
  lateral y barra superior.
- **FR-011**: La barra lateral DEBE mostrar únicamente las secciones permitidas por el rol del
  usuario, de forma coherente con los permisos ya validados en el backend.
- **FR-012**: La sección activa DEBE distinguirse visualmente del resto.
- **FR-013**: La barra superior DEBE mostrar el nombre del usuario, su rol y la acción de cierre
  de sesión, disponible en todas las pantallas autenticadas.
- **FR-014**: La barra lateral DEBE adaptarse a pantallas pequeñas mediante un menú desplegable
  que conserve el acceso a todas las secciones.
- **FR-015**: El panel DEBE mantener la navegación hacia la portada de inicio de sesión fuera de
  la zona autenticada, sin modificar la portada en sí.

### Pantallas del panel

- **FR-016**: El inicio (dashboard) DEBE presentar tarjetas de indicadores con su tendencia,
  gráficas y un panel lateral de resumen, usando la información que el sistema ya entrega.
- **FR-017**: Los listados DEBEN mostrarse en tablas con cabecera fija, resalte de la fila al
  pasar el cursor, desplazamiento interno cuando sea necesario y las acciones al final de la
  fila.
- **FR-018**: Los formularios DEBEN mostrar etiquetas visibles, los mensajes de error junto al
  campo correspondiente y el botón principal a la derecha.
- **FR-019**: La pantalla de clientes DEBE conservar su búsqueda, sus filtros y el acceso al
  detalle del cliente, con el diseño del panel.
- **FR-020**: El detalle de cliente DEBE conservar la información de ficha, membresías, pagos,
  accesos, entrenador y seguimiento de entrenamiento, con el diseño del panel.
- **FR-021**: La pantalla de usuarios DEBE conservar la gestión de cuentas y la asignación de
  roles, con el diseño del panel.
- **FR-022**: La pantalla de personal DEBE conservar la consulta de la carga de entrenadores y de
  las asignaciones, con el diseño del panel.
- **FR-023**: Las pantallas de membresías y de tipos de membresía DEBEN conservar el registro,
  la renovación y la consulta de vigencias, con el diseño del panel.
- **FR-024**: La pantalla de pagos DEBE conservar el registro, la consulta y el cálculo de
  adeudos, con el diseño del panel.
- **FR-025**: La pantalla de punto de acceso DEBE conservar la captura facial y la validación de
  acceso, con el diseño del panel.
- **FR-026**: La pantalla de accesos DEBE conservar el historial de entradas autorizadas y
  rechazadas, con el diseño del panel.
- **FR-027**: La pantalla de entrenadores DEBE conservar el directorio y la disponibilidad del
  personal, con el diseño del panel.
- **FR-028**: La pantalla de rutinas DEBE conservar la gestión de rutinas, ejercicios, objetivos
  y progresos, con el diseño del panel.
- **FR-029**: La pantalla de mi cuenta DEBE conservar la información propia del cliente (perfil,
  membresía, pagos, adeudos, historial de accesos y entrenamiento), con el diseño del panel.
- **FR-030**: La pantalla de reportes DEBE conservar la selección de reporte, los filtros por
  periodo y estado, la paginación, los totales y la exportación a archivo, con el diseño del
  panel.
- **FR-031**: Ninguna pantalla DEBE agregar, quitar ni alterar las acciones y los datos que
  ofrece hoy.

### Estados de la interfaz

- **FR-032**: Toda pantalla que consulta información DEBE mostrar un estado de carga con el
  formato del panel.
- **FR-033**: Cuando una consulta no arroja resultados, el sistema DEBE mostrar un mensaje claro
  de "sin resultados" y NO un mensaje de error.
- **FR-034**: Cuando una operación falla, el sistema DEBE mostrar un aviso de error comprensible
  para el usuario, sin exponer información técnica interna, y ofrecer una opción de reintentar.
- **FR-035**: Las operaciones que eliminan información DEBEN solicitar confirmación antes de
  ejecutarse.
- **FR-036**: Los estados de las membresías y de los accesos DEBEN representarse con el mismo
  lenguaje visual (color y etiqueta) en todas las pantallas.

### Accesibilidad y adaptación

- **FR-037**: Todo el panel DEBE poder operarse con teclado y el foco DEBE ser visible.
- **FR-038**: El contraste entre texto y fondo DEBE cumplir el nivel AA.
- **FR-039**: Los campos DEBEN tener etiqueta asociada y los botones de solo icono DEBEN tener
  texto alternativo.
- **FR-040**: El panel DEBE verse correctamente a 360 px, 768 px y 1280 px de ancho, sin
  desplazamiento horizontal de la página.
- **FR-041**: El panel DEBE conservar la posibilidad de usar el reconocimiento facial sin que el
  rediseño altere su funcionamiento.

### Límites de alcance y calidad

- **FR-042**: El sprint DEBE limitarse a los archivos de `frontend/`; `backend/`, `database/` y
  los scripts de validación de extremo a extremo NO DEBEN modificarse.
- **FR-043**: El sprint NO DEBE alterar rutas, contratos, códigos de respuesta ni datos de la
  API REST.
- **FR-044**: El sprint NO DEBE alterar la estructura ni los datos de la base de datos.
- **FR-045**: El sprint NO DEBE modificar reglas de negocio, roles, permisos ni la validación de
  datos en el backend.
- **FR-046**: `Login.jsx` y `Login.css` NO DEBEN modificarse; la portada conserva su diseño y sus
  animaciones.
- **FR-047**: El cierre del sprint REQUIERE que las 297 pruebas del backend sigan en verde, sin
  pruebas omitidas ni canceladas; es un criterio de aceptación bloqueante.
- **FR-048**: El cierre del sprint REQUIERE que el flujo extremo a extremo de reportes siga
  funcionando con los mismos resultados.
- **FR-049**: NO DEBEN incorporarse dependencias de interfaz nuevas sin justificarlas
  previamente; la recomendación es trabajar con estilos propios del panel.
- **FR-050**: NO DEBE quedar código comentado ni estilos sin uso al cierre del sprint.
- **FR-051**: El trabajo DEBE realizarse en una rama `sprint-5-rediseno`, con commits pequeños
  por pantalla o por componente y Pull Request al terminar.
- **FR-052**: El sprint DEBE entregar una guía breve de diseño en `docs/`, capturas de "antes" y
  "después" de las pantallas principales, un informe de calidad del sprint y el registro de la
  suite de pruebas.
- **FR-053**: La documentación del proyecto (reglas y contexto maestro) DEBE quedar actualizada
  con la existencia del Sprint 5 y su alcance.

### Entidades clave

- **Token de diseño**: valor único de estilo (color, tipografía, espaciado, borde, radio o sombra)
  definido una sola vez y reutilizado por todas las pantallas del panel.
- **Componente base**: pieza de interfaz reutilizable (botón, campo, tabla, tarjeta, chip de
  estado, aviso, modal, estado de carga, estado de vacío) que define el comportamiento visual
  común del panel.
- **Pantalla del panel**: vista autenticada del sistema, caracterizada por su sección de
  navegación, su contenido funcional y su estado de interfaz.
- **Sección de navegación**: entrada del menú lateral asociada a una pantalla y a los roles que
  pueden verla.
- **Indicador del panel**: dato resumido que se presenta como tarjeta con valor y tendencia.
- **Estado de interfaz**: situación de una pantalla (cargando, con resultados, sin resultados, con
  error) representada con el lenguaje visual común del panel.

## Criterios de éxito *(obligatorio)*

### Resultados medibles

- **SC-001**: El 100 % de las pantallas listadas en el alcance (Inicio, Usuarios, Personal,
  Clientes, detalle de cliente, Membresías, Tipos de membresía, Pagos, Punto de acceso, Accesos,
  Entrenadores, Rutinas, Mi cuenta y Reportes) usan el sistema de diseño común, sin estilos
  propios heredados del diseño anterior.
- **SC-002**: El 100 % de los colores, tipografías y espaciados del panel provienen de la fuente
  única de estilos, con cero valores escritos a mano fuera de las excepciones justificadas.
- **SC-003**: La portada de inicio de sesión conserva su contenido y sus animaciones, con cero
  diferencias respecto a la versión previa del sprint.
- **SC-004**: El repositorio no registra ningún cambio en el backend ni en la base de datos al
  cerrar el sprint.
- **SC-005**: Las 297 pruebas del backend terminan en verde, sin pruebas omitidas ni canceladas.
- **SC-006**: El flujo extremo a extremo de reportes finaliza con los mismos resultados que antes
  del rediseño.
- **SC-007**: El 100 % de las funciones disponibles antes del rediseño siguen disponibles y
  producen el mismo resultado tras el rediseño.
- **SC-008**: El 100 % del panel es operable solo con teclado, con el foco visible y con
  contraste AA en todas las pantallas.
- **SC-009**: Ninguna pantalla del panel presenta desplazamiento horizontal de la página a 360 px,
  768 px y 1280 px de ancho.
- **SC-010**: El 100 % de las pantallas que consultan información muestran estado de carga, estado
  de "sin resultados" y aviso de error con opción de reintentar.
- **SC-011**: La barra lateral muestra exclusivamente las secciones permitidas por el rol, con
  coincidencia total con los permisos ya validados en el backend para los cuatro roles.
- **SC-012**: El usuario puede identificar la sección activa en menos de un segundo desde
  cualquier pantalla.
- **SC-013**: El tiempo que tarda un recepcionista en registrar un cliente, asignarle una
  membresía y registrar un pago no aumenta respecto a la versión previa del sprint.
- **SC-014**: El sprint entrega la guía de diseño, el informe de calidad, las capturas de "antes"
  y "después" y la documentación del proyecto actualizada.

## Supuestos

* El sistema ya entrega la información que el panel necesita; el rediseño no requiere datos
  nuevos ni consultas nuevas, y las gráficas se construyen con los indicadores que ya están
  disponibles.
* Los roles, permisos y reglas de negocio actuales se conservan; el menú lateral replica la
  visibilidad por rol que ya existe, sin ampliarla ni restringarla.
* La aprobación del Sprint 5 y su fecha se registran en la constitución v1.3.0, que ya autoriza
  este sprint limitado a `frontend/`.
* Se trabaja con estilos propios del panel y sin dependencias de interfaz nuevas, siguiendo la
  recomendación de la constitución y del insumo del sprint; cualquier dependencia que se agregue
  debe justificarse antes.
* La pantalla que recibe al usuario después de iniciar sesión se convierte en el panel con barra
  lateral; el menú lateral pasa a ser el medio único de navegación entre módulos y la portada
  conserva su función de entrada.
* En pantallas anchas, la barra lateral permanece visible; en pantallas angostas se convierte en
  un menú desplegable que mantiene el acceso a todas las secciones.
* Si el tiempo no alcanza para migrar todas las pantallas con el mismo nivel de detalle, el orden
  de prioridad acordado es Inicio, Clientes, Pagos y Reportes, y el resto se completa en la
  medida en que se posponga el cierre del sprint.
* Los usuarios del sistema (administrador, recepcionista, entrenador y cliente) ya están
  familiarizados con el contenido de las pantallas; el sprint cambia la presentación, no el
  trabajo que deben hacer.
