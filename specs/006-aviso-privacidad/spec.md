# Especificación de la Funcionalidad: Sprint 6 - Aviso de privacidad y pie de página (Fase A)

**Rama de la funcionalidad**: `sprint-6-privacidad`

**Creada**: 2026-11-30

**Estado**: Borrador

**Entrada**: Descripción del usuario: "Lee docs/sprint-6.md y especifica el Sprint 6: Privacidad y protección de datos personales. Alcance de esta entrega: solo la Fase A (página pública /privacidad con el aviso de privacidad y pie de página con enlace en todas las pantallas del panel). Las Fases B y C quedan fuera de esta entrega. Solo se modifica frontend/ y docs/. El backend y la base de datos no se tocan."

## Alcance heredado y no reabierto

Este sprint parte de la base entregada en `specs/001-base-usuarios-clientes` (Sprint 1),
`specs/002-membresias-pagos-acceso-facial` (Sprint 2),
`specs/003-entrenadores-rutinas-dashboard` (Sprint 3), `specs/004-reportes-basicos` (Sprint 4) y
`specs/005-rediseno-visual-panel` (Sprint 5), que ya entregaron: autenticación con JWT, roles y
permisos validados en el backend, gestión de usuarios, clientes, membresías, pagos, adeudos,
información facial y control de acceso, auditoría, entrenadores, rutinas, dashboard, reportes
básicos, y un panel con sistema de diseño unificado (tema claro, acento rojo, tokens de diseño y
componentes base) en todas las pantallas autenticadas.

Esta especificación NO redefine ninguna de esas funcionalidades, NO modifica sus reglas de
negocio y NO cambia el comportamiento observable de ninguna pantalla del panel.

Conforme a `docs/sprint-6.md` y al alcance indicado por el equipo, esta funcionalidad:

* Se ejecuta **únicamente en `frontend/` y `docs/`**. `backend/`, `database/` y los scripts de
  validación de extremo a extremo no se modifican.
* Entrega **solo la Fase A** del Sprint 6: la página pública de aviso de privacidad, el pie de
  página con el enlace al aviso en todas las pantallas del panel y el enlace discreto de texto al
  aviso en la portada de inicio de sesión.
* **No altera** rutas, contratos ni datos de la API REST, ni la estructura o los datos de MySQL.
* **No agrega** funcionalidades al alcance funcional del MVP ni cambia reglas de negocio, roles o
  permisos.
* Exige mantener las **297 pruebas del backend en verde** y el comportamiento actual del
  reconocimiento facial, los pagos y los reportes.

Las Fases B (consentimiento expreso para datos biométricos) y C (derechos ARCO: acceso,
rectificación, cancelación y oposición) quedan **fuera de esta entrega** y se posponen para un
sprint posterior. En consecuencia, esta entrega **no** muestra casillas de consentimiento, **no**
registra evidencia de consentimiento en base de datos y **no** ofrece exportación ni anonimización
de datos personales.

> Nota de gobernanza: conforme a `docs/sprint-6.md`, la constitución vigente (v1.3.0) reconoce cinco
> sprints. La incorporación del Sprint 6 requiere la aprobación del equipo o del profesor y la
> actualización de `docs/reglas.md` y `docs/project-context.md` (número de sprints y versión de la
> constitución), igual que se hizo con los Sprints 4 y 5. Esa actualización documental forma parte
> de esta entrega.

## Clarificaciones

### Sesión 2026-11-30

- Q: ¿Se entregan solo la Fase A o también las Fases B y C? → A: Solo Fase A. El consentimiento
  expreso para datos biométricos (Fase B) y los derechos ARCO (Fase C) quedan fuera de esta entrega.
- Q: ¿El login lleva enlace al aviso y con qué tratamiento visual? → A: El login recibe únicamente
  un enlace discreto de texto "Aviso de privacidad", como último elemento del bloque del
  formulario y justo debajo del texto de ayuda de contraseña, sin modificar su diseño ni sus
  animaciones.
- Q: ¿Cómo se muestran los datos que el equipo aún no ha definido? → A: Con marcadores claros como
  `[COMPLETAR: responsable]`, visibles en el aviso y en el documento de `docs/`.
- Q: ¿Qué versión y fecha tiene el aviso? → A: Versión 1.0, con fecha de hoy (2026-11-30).

## Escenarios de usuario y pruebas *(obligatorio)*

### Historia de usuario 1 - Aviso de privacidad público (Prioridad: P1) [US-S6-01]

Como usuario o cliente, quiero consultar el aviso de privacidad del sistema, para saber qué datos
personales se recaban, para qué se usan, cómo se protegen y cómo ejercer mis derechos.

**Por qué esta prioridad**: es el núcleo de la entrega. Sin el aviso visible, el resto del trabajo
no aporta nada; el texto del aviso es el entregable principal y debe poder consultarse sin
necesidad de crear una cuenta.

**Prueba independiente**: se puede abrir la dirección `/privacidad` en el navegador sin iniciar
sesión y comprobar que se muestra el aviso completo, con su versión y su fecha de última
actualización.

**Escenarios de aceptación**:

1. **Dado** cualquier visitante que no ha iniciado sesión, **Cuando** abre `/privacidad`,
   **Entonces** ve el aviso de privacidad completo, sin que se le soliciten credenciales ni se le
   redirija al formulario de acceso.
2. **Dado** el aviso de privacidad abierto, **When** el visitante lo lee de principio a fin,
   **Entonces** encuentra los diez apartados exigidos: responsable, datos personales recabados,
   datos sensibles, finalidades primarias, finalidades secundarias, transferencias, derechos ARCO,
   revocación del consentimiento, conservación de datos y cambios al aviso.
3. **Dado** el aviso de privacidad abierto, **When** el visitante busca la referencia de la
   versión vigente, **Entonces** encuentra la versión y la fecha de última actualización visibles
   en la propia página.
4. **Dado** el aviso de privacidad abierto, **When** el visitante consulta sus derechos ARCO,
   **Entonces** encuentra cómo solicitar acceso, rectificación, cancelación y oposición, y a qué
   medio de contacto dirigirse.
5. **Dado** el aviso de privacidad abierto, **When** el visitante revisa los datos sensibles,
   **Entonces** encuentra que el rostro y los datos de progreso físico se tratan como sensibles y
   requieren consentimiento expreso.
6. **Dado** un visitante que llega a `/privacidad` desde el panel o desde la portada,
   **Cuando** regresa al sistema, **Entonces** puede volver al punto de partida sin quedarse
   encerrado en la página.

---

### Historia de usuario 2 - Pie de página con enlace al aviso (Prioridad: P1) [US-S6-02]

Como usuario del sistema, quiero ver en la parte inferior de todas las pantallas del panel un pie
de página con el enlace "Aviso de privacidad", para consultar el aviso en cualquier momento sin
pedir ayuda ni recordar la dirección.

**Por qué esta prioridad**: sin el pie de página, el aviso existaría pero quedaría escondido; el
enlace permanente es lo que hace que la transparencia sea realmente accesible. Además, el pie de
página es el mecanismo que garantiza la cobertura de "todas las pantallas" de forma uniforme.

**Prueba independiente**: se puede recorrer el panel autenticado con cualquier rol y comprobar
que el pie de página con su enlace aparece en todas las pantallas, y que el enlace lleva a la
página del aviso.

**Escenarios de aceptación**:

1. **Dado** un usuario autenticado en cualquier pantalla del panel, **When** llega al final de la
   página, **Entonces** encuentra un pie de página con el enlace "Aviso de privacidad".
2. **Dado** un usuario autenticado que hace clic en el enlace del pie de página, **When** se abre la
   página del aviso, **Entonces** el aviso se muestra completo y el usuario puede regresar al
   panel con la misma sesión iniciada.
3. **Dado** un recorrido por todas las pantallas del panel accesibles para un rol, **When** se
   revisa cada una, **Entonces** todas presentan el mismo pie de página con el mismo enlace.
4. **Dado** un usuario en una pantalla con contenido largo, **When** desplaza hasta el final,
   **Entonces** el pie de página queda visible al final del contenido y no queda oculto ni
   superpuesto.
5. **Dado** un usuario autenticado, **When** cierra la sesión, **Entonces** el enlace del aviso
   deja de ser visible junto con el resto del panel.

---

### Historia de usuario 3 - Aviso de privacidad coherente con el diseño del sistema (Prioridad: P2) [US-S6-03-A]

Como usuario, quiero que el aviso de privacidad se vea y se lea igual que el resto del sistema,
para no sentir que estoy en un sitio ajeno al que uso todos los días.

**Por qué esta prioridad**: el valor del sprint es que la transparencia sea visible y creíble; un
documento descarnado o con otro estilo rompe la percepción de cuidado y de unidad del producto.

**Prueba independiente**: se puede abrir el aviso con y sin sesión y compararlo visualmente con
las pantallas del panel.

**Escenarios de aceptación**:

1. **Dado** el aviso de privacidad abierto, **When** se compara con una pantalla del panel,
   **Entonces** comparte la tipografía, la escala de espaciado, los bordes, las sombras y el
   acento de color definidos en el sistema de diseño vigente.
2. **Dado** el aviso de privacidad abierto, **When** el usuario navega con el teclado,
   **Entonces** puede recorrer todos los apartados y activar los enlaces, con el foco visible.
3. **Dado** el aviso abierto en anchos de 360 px, 768 px y 1280 px, **When** el usuario lo revisa,
   **Entonces** el texto es legible, no hay cortes de línea y no aparece desplazamiento horizontal
   en la página.
4. **Dado** el aviso de privacidad abierto, **When** el usuario lee un texto largo, **Entonces** el
   contraste entre texto y fondo cumple un nivel AA.
5. **Dado** un visitante en la portada de inicio de sesión, **When** revisa el área debajo del
   formulario, **Entonces** encuentra un enlace de texto discreto "Aviso de privacidad" que abre
   la página del aviso, sin que el diseño ni las animaciones de la portada se alteren.

---

### Historia de usuario 4 - Documentación y trazabilidad del aviso (Prioridad: P2) [US-S6-04-A]

Como equipo, queremos que el aviso de privacidad se documente en el repositorio y que la
documentación del proyecto refleje la existencia de esta entrega, para que el texto publicado sea
revisable, versionable y auditable.

**Por qué esta prioridad**: el aviso es un documento normativo; sin copia en el repositorio no hay
forma de revisar cambios ni de demostrar qué se publicó.

**Prueba independiente**: se puede revisar el documento del aviso en la documentación del proyecto
y comprobar que coincide con el publicado en la aplicación.

**Escenarios de aceptación**:

1. **Dado** el sprint terminado, **When** se revisa la documentación del proyecto, **Entonces**
   existe un documento de aviso de privacidad cuyo texto coincide con el publicado en la
   aplicación.
2. **Dado** el sprint terminado, **When** se revisan las reglas del proyecto y el contexto maestro,
   **Entonces** ambos reflejan la existencia del Sprint 6, su alcance y la fase entregada.
3. **Dado** el sprint terminado, **When** se revisa el historial de cambios, **Entonces** el aviso
   publica el número de versión **1.0** y la fecha de última actualización **2026-11-30**, y esos
   valores quedan registrados en el documento de la documentación.
4. **Dado** el aviso publicado y el documento de la documentación, **When** se comparan, **Entonces**
   ambos contienen los mismos marcadores visibles `[COMPLETAR: ...]` en los datos que el equipo
   aún no ha definido.

---

### Historia de usuario 5 - Cierre y calidad (Prioridad: P3) [US-S6-07-A]

Como equipo, queremos comprobar que nada se rompió con la incorporación del aviso y del pie de
página, para entregar evidencia de calidad.

**Por qué esta prioridad**: es la garantía de que la entrega puede integrarse sin comprometer lo ya
construido.

**Prueba independiente**: se puede ejecutar la suite de pruebas y el flujo extremo a extremo, y
revisar el informe de calidad del sprint.

**Escenarios de aceptación**:

1. **Dado** el sprint terminado, **When** se ejecuta la suite de pruebas del backend,
   **Entonces** las 297 pruebas pasan en verde, sin pruebas omitidas ni canceladas.
2. **Dado** el sprint terminado, **When** se recorre el panel con cada uno de los roles,
   **Entonces** todas las pantallas siguen mostrando sus funciones, sus datos y sus permisos de
   siempre, ahora con el pie de página añadido.
3. **Dado** el sprint terminado, **When** se revisa el repositorio, **Entonces** no hay cambios en
   el backend ni en la base de datos, y las rutas de la API existentes no se ven afectadas.
4. **Dado** el sprint terminado, **When** se revisan los entregables, **Entonces** existe el aviso
   publicado, el pie de página en todas las pantallas, el documento del aviso en la documentación,
   la documentación del proyecto actualizada y el informe de calidad del sprint.

### Casos límite

* ¿Qué ocurre si el visitante no ha iniciado sesión y escribe `/privacidad` en el navegador? La
  página debe mostrarse completa, sin exigir credenciales y sin redirigir al formulario de
  acceso.
* ¿Qué ocurre si un usuario autenticado entra directamente a `/privacidad`? Debe ver el mismo
  aviso que el visitante anónimo, y debe poder volver al panel conservando su sesión.
* ¿Qué ocurre si el visitante escribe una dirección inexistente bajo la ruta del aviso? Debe
  aplicarse el mismo comportamiento que el resto de direcciones no válidas del sistema, sin
  mensajes de error técnico.
* ¿Qué ocurre en una pantalla con tabla o gráfico muy largos? El pie de página debe quedar al
  final del contenido y ser alcanzable desplazándose, sin quedar tapado por la barra lateral ni
  por la barra superior.
* ¿Qué ocurre si el contenido del aviso crece con el tiempo (por ejemplo, al agregar finalidades
  secundarias)? El pie de página y el encabezado de la página deben seguir mostrando la versión y
  la fecha correctas, sin desalinearse.
* ¿Qué ocurre con la portada de inicio de sesión? Su diseño, su contenido y sus animaciones se
  conservan; la única adición es el enlace de texto discreto "Aviso de privacidad" debajo del
  formulario, que no debe alterar la reproducción ni el tiempo de carga de la portada.
* ¿Qué ocurre si el texto del aviso necesita un dato que el equipo aún no define (por ejemplo, el
  domicilio del responsable o el plazo de conservación)? El aviso debe mostrar esos apartados con
  marcadores visibles del tipo `[COMPLETAR: responsable]`, en lugar de omitirlos o inventar el
  dato.
* ¿Qué ocurre si una pantalla del panel se agrega en el futuro? Debe heredar automáticamente el
  pie de página sin trabajo adicional, porque el pie se aplica en la estructura común del panel y
  no pantalla por pantalla.
* ¿Qué ocurre si el usuario navega con el teclado hasta el pie de página? El enlace al aviso debe
  ser alcanzable y activable solo con teclado, con el foco visible.

## Requisitos *(obligatorio)*

### Aviso de privacidad

- **FR-001**: El sistema DEBE ofrecer una página de aviso de privacidad en la dirección
  `/privacidad`, accesible sin iniciar sesión.
- **FR-002**: El aviso de privacidad DEBE presentarse completo en una sola página, con diez
  apartados claramente separables: responsable, datos personales recabados, datos sensibles,
  finalidades primarias, finalidades secundarias, transferencias, derechos ARCO, revocación del
  consentimiento, conservación de datos y cambios al aviso.
- **FR-003**: El apartado de responsable DEBE indicar el nombre de la institución o del gimnasio y
  su domicilio; los datos que el equipo aún no haya definido DEBEN mostrarse con marcadores
  visibles del tipo `[COMPLETAR: responsable]`, `[COMPLETAR: domicilio]` y
  `[COMPLETAR: medio de contacto ARCO]`, sin omitir el apartado ni inventar información.
- **FR-004**: El apartado de datos personales recabados DEBE enumerar, como mínimo, los datos de
  identificación y contacto, los de membresía y pagos, el historial de accesos, los datos de
  entrenamiento (rutinas, objetivos y progreso físico) y los datos biométricos (imagen del rostro y
  descriptor facial).
- **FR-005**: El aviso DEBE identificar el rostro y los datos de progreso físico como datos
  sensibles y DEBE indicar que su tratamiento requiere consentimiento expreso.
- **FR-006**: El aviso DEBE enumerar las finalidades primarias del tratamiento: control de acceso
  al gimnasio, gestión de membresías y pagos, seguimiento del entrenamiento y seguridad de las
  instalaciones.
- **FR-007**: El aviso DEBE indicar que no existen finalidades secundarias por defecto y que
  cualquier finalidad secundaria incorporada en el futuro deberá ofrecer una forma de negarse.
- **FR-008**: El aviso DEBE declarar que los datos no se comparten con terceros, salvo obligación
  legal.
- **FR-009**: El aviso DEBE explicar cómo solicitar los derechos de acceso, rectificación,
  cancelación y oposición, e indicar el medio de contacto disponible para esos efectos; el medio
  de contacto pendiente de confirmación por el equipo DEBE mostrarse con el marcador visible
  `[COMPLETAR: medio de contacto ARCO]`.
- **FR-010**: El aviso DEBE incluir el procedimiento de revocación del consentimiento y la
  limitación del uso de los datos una vez revocado.
- **FR-011**: El aviso DEBE indicar el criterio de conservación de los datos; el plazo concreto
  pendiente de confirmación por el equipo DEBE mostrarse con el marcador visible
  `[COMPLETAR: plazo de conservación]`.
- **FR-012**: El aviso DEBE indicar cómo se informarán los cambios al aviso.
- **FR-013**: El aviso DEBE mostrar de forma visible el número de versión y la fecha de última
  actualización del documento vigente. La versión inicial de esta entrega es **1.0**, con fecha de
  última actualización **2026-11-30**.
- **FR-014**: El aviso DEBE redactarse en lenguaje claro y legible, orientado a personas no técnicas,
  sin jerga legal innecesaria.
- **FR-015**: El aviso DEBE advertir que es un documento propuesto para un proyecto académico y que,
  antes de operar con personas reales, debe revisarlo el responsable del tratamiento o un asesor
  legal.

### Pie de página

- **FR-016**: Todas las pantallas autenticadas del panel DEBEN mostrar un pie de página con un
  enlace visible con el texto "Aviso de privacidad".
- **FR-017**: El pie de página DEBE aplicarse en la estructura común que envuelve a todas las
  pantallas del panel, de modo que toda pantalla nueva lo herede sin trabajo adicional.
- **FR-018**: El enlace del pie de página DEBE llevar a la página de aviso de privacidad.
- **FR-019**: El pie de página DEBE mantener el enlace disponible en todas las pantallas y para
  todos los roles, sin condicionar su visibilidad a permisos.
- **FR-020**: El pie de página NO DEBE ocultar, desplazar ni solapar el contenido de la pantalla,
  y DEBE ser alcanzable desplazándose hasta el final.
- **FR-021**: El pie de página DEBE salir de la vista junto con el resto del panel cuando el
  usuario cierra la sesión.
- **FR-022**: El texto visible del enlace DEBE ser "Aviso de privacidad".

### Presentación, accesibilidad y adaptación

- **FR-023**: La página del aviso y el pie de página DEBEN seguir el sistema de diseño vigente del
  panel (tema claro, acento rojo, tokens de tipografía, espaciado, bordes y sombras) y NO DEBEN
  introducir colores ni espaciados escritos a mano.
- **FR-024**: La página del aviso y el pie de página DEBEN poder operarse solo con teclado, con el
  foco visible y con el enlace al aviso activable por teclado.
- **FR-025**: La página del aviso y el pie de página DEBEN cumplir un contraste mínimo AA entre
  texto y fondo.
- **FR-026**: La página del aviso DEBE verse correctamente en anchos de 360 px, 768 px y 1280 px,
  sin desplazamiento horizontal de la página.
- **FR-027**: El pie de página DEBE verse correctamente en anchos de 360 px, 768 px y 1280 px, sin
  solaparse con la barra lateral, la barra superior ni el contenido.
- **FR-028**: La portada de inicio de sesión DEBE incluir, como último elemento del bloque del
  formulario, justo debajo del texto de ayuda de contraseña, un enlace discreto de texto con el
  texto "Aviso de privacidad" que conduzca a la página del aviso.
- **FR-029**: El enlace de la portada NO DEBE modificar el diseño, el contenido ni las animaciones
  de la portada, ni alterar la posición de los demás elementos del formulario.

### Documentación, trazabilidad y límites de alcance

- **FR-030**: El aviso de privacidad DEBE quedar documentado en el repositorio dentro de `docs/`,
  con un texto que coincida con el publicado en la aplicación.
- **FR-031**: El documento del aviso DEBE registrar el número de versión y la fecha de última
  actualización, que para la versión inicial son **1.0** y **2026-11-30**, y DEBE conservar los
  marcadores `[COMPLETAR: ...]` de los datos pendientes de definir.
- **FR-032**: `docs/reglas.md` y `docs/project-context.md` DEBEN quedar actualizados para reflejar
  la existencia del Sprint 6, su alcance y la fase entregada.
- **FR-033**: El sprint DEBE limitarse a los archivos de `frontend/` y `docs/`; `backend/`,
  `database/` y los scripts de validación de extremo a extremo NO DEBEN modificarse.
- **FR-034**: El sprint NO DEBE alterar rutas, contratos, códigos de respuesta ni datos de la API
  REST, ni la estructura o los datos de la base de datos.
- **FR-035**: El sprint NO DEBE modificar reglas de negocio, roles, permisos ni la validación de
  datos en el backend.
- **FR-036**: El sprint NO DEBE incluir la casilla de consentimiento para datos biométricos ni
  el registro de evidencia de consentimiento; eso corresponde a la Fase B, fuera de esta entrega.
- **FR-037**: El sprint NO DEBE incluir la exportación, rectificación, cancelación ni anonimización
  de datos personales; eso corresponde a la Fase C, fuera de esta entrega.
- **FR-038**: El cierre del sprint REQUIERE que las 297 pruebas del backend sigan en verde, sin
  pruebas omitidas ni canceladas; es un criterio de aceptación bloqueante.
- **FR-039**: El cierre del sprint REQUIERE que el reconocimiento facial, los pagos y los reportes
  funcionen igual que antes.
- **FR-040**: El sprint DEBE entregarse con un informe de calidad en `docs/`, con el registro de
  la suite de pruebas y la evidencia de que el panel sigue operando igual.
- **FR-041**: El trabajo DEBE realizarse en una rama `sprint-6-privacidad`, con commits pequeños y
  Pull Request al terminar.
- **FR-042**: NO DEBEN incorporarse dependencias de interfaz nuevas sin justificarlas
  previamente.

### Entidades clave

- **Aviso de privacidad**: documento normativo publicado en la aplicación, con versión, fecha de
  última actualización y diez apartados obligatorios.
- **Apartado del aviso**: sección temática del aviso (responsable, datos recabados, datos
  sensibles, finalidades primarias, finalidades secundarias, transferencias, derechos ARCO,
  revocación, conservación y cambios).
- **Pie de página**: bloque común de cierre de las pantallas del panel, que incluye el enlace al
  aviso de privacidad.
- **Enlace de aviso**: referencia visible con el texto "Aviso de privacidad" que conduce a la
  página del aviso.
- **Versión del aviso**: identificador de la edición vigente del documento, acompañado de su
  fecha de última actualización.
- **Marcador de dato pendiente**: indicación visible del tipo `[COMPLETAR: responsable]`,
  `[COMPLETAR: domicilio]`, `[COMPLETAR: medio de contacto ARCO]` o
  `[COMPLETAR: plazo de conservación]`, que señala los datos que el equipo
  todavía debe definir, en lugar de omitirlos o inventarlos.
- **Enlace de la portada**: enlace de texto discreto con el texto "Aviso de privacidad", ubicado
  dentro del bloque del formulario, justo debajo del texto de ayuda de contraseña, que conduce a
  la página del aviso sin alterar el diseño ni las animaciones de la portada.

## Criterios de éxito *(obligatorio)*

### Resultados medibles

- **SC-001**: El 100 % de las pantallas autenticadas del panel (Inicio, Clientes, detalle de cliente,
  Usuarios, Personal, Membresías, Tipos de membresía, Pagos, Punto de acceso, Accesos,
  Entrenadores, Rutinas, Dashboard, Mi cuenta y Reportes) muestran el pie de página con el enlace
  "Aviso de privacidad".
- **SC-002**: El 100 % de los roles del sistema (administrador, recepcionista, entrenador y
  cliente) ven el enlace del aviso en todas las pantallas a las que tienen acceso.
- **SC-003**: El 100 % de los diez apartados exigidos por `docs/sprint-6.md` §5 están presentes en
  el aviso publicado y son localizables por quien lo lee.
- **SC-004**: La página del aviso se abre correctamente sin credenciales en el 100 % de los
  intentos de acceso directo por dirección.
- **SC-005**: El aviso muestra de forma visible la versión **1.0** y la fecha de última
  actualización **2026-11-30** en el 100 % de sus visitas.
- **SC-006**: El 100 % de los datos que el equipo aún no ha definido aparecen con marcadores
  visibles del tipo `[COMPLETAR: ...]`, y ninguno se presenta como dato confirmado.
- **SC-007**: El aviso es legible y utilizable a 360 px, 768 px y 1280 px de ancho, sin
  desplazamiento horizontal de la página.
- **SC-008**: El 100 % del contenido del aviso y del pie de página es alcanzable y activable solo con
  teclado, con el foco visible.
- **SC-009**: El texto del aviso publicado y el documento de aviso de privacidad en la documentación
  coinciden en su 100 % de su contenido.
- **SC-010**: Las 297 pruebas del backend terminan en verde, sin pruebas omitidas ni canceladas.
- **SC-011**: El repositorio no registra ningún cambio en el backend ni en la base de datos al
  cerrar el sprint.
- **SC-012**: El 100 % de las funciones disponibles antes del sprint siguen disponibles y producen
  el mismo resultado tras la incorporación del aviso y del pie de página.
- **SC-013**: Un usuario encuentra el enlace al aviso en menos de 10 segundos desde cualquier
  pantalla del panel, sin ayuda externa.
- **SC-014**: El sprint entrega el aviso publicado, el pie de página en todas las pantallas, el
  documento del aviso en `docs/`, la documentación del proyecto actualizada y el informe de calidad
  con el registro de la suite de pruebas.
- **SC-015**: La portada de inicio de sesión muestra el enlace discreto "Aviso de privacidad"
  dentro del bloque del formulario, justo debajo del texto de ayuda de contraseña, en el 100 % de
  sus visitas, y conserva su diseño, su contenido y sus animaciones sin ninguna diferencia
  observable.

## Supuestos

* La entrega se limita a la Fase A. Las Fases B (consentimiento expreso para datos biométricos) y
  C (derechos ARCO) quedan para un sprint posterior, por lo que esta entrega no requiere cambios
  en el backend ni en la base de datos.
* El texto del aviso es una propuesta base para un proyecto académico. Antes de usar el sistema con
  personas reales debe revisarlo el responsable del tratamiento o un asesor legal y adecuarlo a la
  ley mexicana vigente de protección de datos personales en posesión de particulares.
* El contenido del aviso se toma de `docs/sprint-6.md` §5. Los datos que el equipo no ha definido
  (domicilio del responsable, medio de contacto para derechos ARCO y plazo de conservación) se
  publican con marcadores visibles del tipo `[COMPLETAR: responsable]`, en lugar de omitirlos o
  inventarlos.
* La versión inicial del aviso es **1.0** y su fecha de última actualización es **2026-11-30**;
  ambas se muestran en el aviso publicado y quedan registradas en el documento de `docs/`.
* La página del aviso es pública y no requiere autenticación; no por eso deja de respetar los
  permisos y roles ya validados en el backend para el resto del sistema.
* El aviso se publica en la ruta `/privacidad` y se documenta además en `docs/`, de modo que el
  texto sea revisable y versionable en el repositorio.
* El pie de página se aplica en la estructura común que envuelve todas las pantallas del panel, no
  pantalla por pantalla; así, las pantallas nuevas lo heredan automáticamente.
* La portada de inicio de sesión no pertenece al panel y su diseño y sus animaciones se conservan.
  La única modificación en ella es el enlace de texto discreto "Aviso de privacidad" debajo del
  formulario, acordado por el equipo.
* El diseño del aviso y del pie de página reutiliza el sistema de diseño vigente del Sprint 5
  (tema claro, acento rojo, tokens de `tema.css` y componentes base), sin dependencias de interfaz
  nuevas.
* La incorporación del Sprint 6 requiere la aprobación del equipo o del profesor. Mientras no se
  otorgue, esta entrega queda en estado de borrador y su integración en `main` depende de esa
  autorización.
* La actualización de `docs/reglas.md` y `docs/project-context.md` (número de sprints y versión de
  la constitución) se realiza en esta entrega y sigue el criterio de versionamiento de la
  constitución: la incorporación de una sección de alcance para el Sprint 6 es un cambio menor.
* El cierre del sprint exige la suite completa del backend en verde y la verificación de que el
  reconocimiento facial, los pagos y los reportes se comportan igual que antes.
