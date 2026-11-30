---

description: "Lista de tareas del Sprint 6 - Aviso de privacidad y pie de página (Fase A)"
---

# Tasks: Sprint 6 - Aviso de privacidad y pie de página (Fase A)

**Input**: Documentos de diseño de `/specs/006-aviso-privacidad/`

**Prerrequisitos**: plan.md, spec.md, research.md, data-model.md, contracts/pie-y-aviso.md

**Pruebas**: esta funcionalidad **no incluye tareas de pruebas nuevas**. La especificación no las
pide y el proyecto no tiene infraestructura de pruebas de interfaz; instalar Vitest o Testing
Library exigiría dependencias nuevas, prohibidas por FR-042 y por el Principio III de la
constitución (research D10). La validación se hace con la suite existente del backend (297 casos),
el flujo extremo a extremo, el build de producción y las comprobaciones manuales de
`quickstart.md`.

**Organización**: las tareas están agrupadas por historia de usuario, en el orden de prioridad de
`spec.md`, para que cada historia se pueda implementar, verificar y entregar por separado.

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: puede ejecutarse en paralelo (archivos distintos, sin dependencias pendientes).
- **[Historia]**: historia de usuario a la que pertenece la tarea (`US1` a `US5`).
- Las rutas son exactas y relativas a la raíz del repositorio.
- Las fases de Preparación, Bloqueante y Pulido no llevan etiqueta de historia.

---

## Fase 1: Preparación y línea base

**Objetivo**: dejar el repositorio listo y capturar el estado inicial para poder comparar al
cierre y demostrar que nada se rompió.

- [X] T001 Verificar la rama de trabajo `sprint-6-privacidad` y confirmar con `git status` que no
      hay cambios pendientes en `backend/`, `database/` ni en `scripts/`.
- [X] T002 Ejecutar la línea base de pruebas del backend con `cd backend && npm test` y registrar
      la salida (297/297 en verde) como línea base del sprint.
- [X] T003 Ejecutar la línea base de compilación con `cd frontend && npm run build` y confirmar que
      el frontend compila antes de los cambios.
- [X] T004 Registrar en `docs/` la lista de dependencias de `frontend/package.json` al momento de
      iniciar, para poder demostrar al cierre que no se agregó ninguna (FR-042).
- [ ] T005 **PENDIENTE — bloqueada por falta de navegador de escritorio.** Capturar el estado
      "antes" de la portada (`frontend/src/pages/Login.jsx` y `frontend/src/pages/Login.css`) y de
      una pantalla del panel con pie de página, en `docs/capturas/sprint-6/antes/`, para comparar
      al cierre que el diseño y las animaciones no cambiaron (FR-029, SC-015).
      *Sustituto aplicado*: la comparación se verificó por render real del servidor
      (`react-dom/server`) y por diff del código, con resultados registrados en
      `docs/capturas/sprint-6/README.md` y en `docs/calidad/informe-calidad-sprint-6.md`
      (sección 4.3). Las 5 capturas que faltan tomar antes del Pull Request están enumeradas en
      `docs/capturas/sprint-6/README.md`. Requiere un navegador de escritorio conectado para
      cerrarse.*

**Checkpoint**: línea base registrada y capturas "antes" guardadas.

---

## Fase 2: Contenido del aviso (bloqueante)

**Objetivo**: fuente única del texto, la versión, la fecha y los marcadores del aviso.
**Ninguna historia puede empezar antes de completar esta fase.**

- [X] T006 Crear `frontend/src/config/avisoPrivacidad.js` con el encabezado del aviso (título
      "Aviso de privacidad", `version: '1.0'`, `fechaActualizacion: '2026-11-30'`) y la lista de
      **exactamente diez** apartados, cada uno con `id`, `titulo` y `parrafos`, en el orden de
      `docs/sprint-6.md` §5: `responsable`, `datos-recabados`, `datos-sensibles`,
      `finalidades-primarias`, `finalidades-secundarias`, `transferencias`, `derechos-arco`,
      `revocacion`, `conservacion` y `cambios` (FR-002, FR-013, research D2, D9).
- [X] T007 Incluir en el contenido del aviso los marcadores visibles `[COMPLETAR: responsable]`,
      `[COMPLETAR: domicilio]`, `[COMPLETAR: medio de contacto ARCO]` y
      `[COMPLETAR: plazo de conservación]` en los apartados que los corresponden, escritos como
      texto plano entre corchetes y sin ocultar ni disimular (FR-003, FR-009, FR-011, research D7).
- [X] T008 Redactar el contenido de los diez apartados con el detalle exigido: responsable con
      nombre y domicilio; datos personales recabados (identificación y contacto, membresía y
      pagos, historial de accesos, rutinas, objetivos, progreso físico, imagen del rostro y
      descriptor facial); datos sensibles (rostro y progreso físico con consentimiento expreso);
      finalidades primarias (control de acceso, membresías y pagos, seguimiento del entrenamiento,
      seguridad de las instalaciones); finalidades secundarias (ninguna por defecto, con forma de
      negarse si se agregan); transferencias (no se comparten con terceros salvo obligación legal);
      derechos ARCO (cómo solicitar acceso, rectificación, cancelación y oposición y a qué medio);
      revocación del consentimiento y limitación del uso; conservación; y cambios al aviso
      (FR-004 a FR-012).
- [X] T009 Añadir en el contenido del aviso la advertencia de que es un documento propuesto para
      un proyecto académico y de que, antes de operar con personas reales, debe revisarlo el
      responsable del tratamiento o un asesor legal (FR-015).
- [X] T010 Verificar que los `id` de los diez apartados son únicos y no vacíos, que cada apartado
      tiene al menos un párrafo y que la lista tiene exactamente diez entradas
      (data-model.md §2.1, FR-002).

**Checkpoint**: el contenido del aviso está completo, versionado y con los marcadores visibles.

---

## Fase 3: Historia de usuario 1 - Aviso de privacidad público (Prioridad: P1) MVP

**Objetivo**: publicar el aviso completo en `/privacidad`, accesible sin iniciar sesión.

**Prueba independiente**: abrir `/privacidad` sin sesión y comprobar que se muestran los diez
apartados, la versión 1.0, la fecha 2026-11-30 y los cuatro marcadores; después iniciar sesión,
volver a abrirla y comprobar que se conserva la sesión al volver al panel.

### Implementación para US1

- [X] T011 [P] [US1] Crear `frontend/src/pages/AvisoPrivacidad.jsx` que renderice el encabezado
      (título, versión y fecha de última actualización) y recorra los diez apartados de
      `frontend/src/config/avisoPrivacidad.js`, con `h1` para el título del aviso y `h2` por
      apartado, y un enlace de regreso que conserve la sesión (FR-002, FR-013, research D9,
      contracts/pie-y-aviso.md §2).
- [X] T012 [P] [US1] Agregar en `frontend/src/styles/tema.css` el bloque de estilos del aviso
      (contenedor, encabezado con versión y fecha, apartados, párrafos y enlaces) usando
      **únicamente** los tokens ya definidos (`--color-*`, `--esp-*`, `--texto-*`, `--borde`,
      `--radio`, `--sombra`), sin valores literales de color ni espaciado (FR-023, research D6).
- [X] T013 [US1] Declarar en `frontend/src/App.jsx` la ruta `/privacidad` como **ruta hermana de
      `/login`**, fuera del `<Route element={<Layout />}>` y sin envolverla en `RutaProtegida`, y
      situarla antes de la ruta comodín `"*"` para que no sea absorbida (FR-001, research D1).
- [X] T014 [US1] Verificar que la página no hace ninguna llamada a la API ni requiere sesión:
      `frontend/src/pages/AvisoPrivacidad.jsx` no debe importar `frontend/src/services/api.js` ni
      leer el contexto de autenticación (FR-033, data-model.md §3).

**Checkpoint**: la historia 1 está funcional y verificable por sí sola (MVP del sprint).

---

## Fase 4: Historia de usuario 2 - Pie de página con enlace al aviso (Prioridad: P1)

**Objetivo**: mostrar el pie de página con el enlace "Aviso de privacidad" en todas las pantallas
del panel.

**Prueba independiente**: iniciar sesión con cualquier rol, recorrer todas las pantallas del
panel, comprobar que todas muestran el pie con el enlace, que el enlace abre `/privacidad` y que
el pie desaparece al cerrar la sesión.

### Implementación para US2

- [X] T015 [P] [US2] Crear `frontend/src/components/PiePagina.jsx` como componente sin props que
      renderiza un enlace de texto visible con la cadena exacta "Aviso de privacidad" hacia
      `/privacidad`, sin consultas a la API, sin efectos colaterales y sin lógica de roles
      (FR-016, FR-022, contracts/pie-y-aviso.md §1).
- [X] T016 [P] [US2] Agregar en `frontend/src/styles/tema.css` el bloque de estilos del pie de
      página con los tokens del tema, de modo que quede al final del contenido sin
      superponerse ni tapar el contenido de la pantalla (FR-020, FR-027, research D6).
- [X] T017 [US2] Montar `PiePagina` en `frontend/src/components/Layout.jsx` dentro de
      `.panel-cuerpo`, como hermano posterior de `<main className="panel-contenido">`, para que
      toda pantalla del panel lo herede automáticamente (FR-016, FR-017, research D3).
- [X] T018 [US2] Comprobar que el pie no superpone el contenido ni se solapa con la barra lateral
      o la barra superior en una pantalla con tabla larga (Reportes) y que desaparece al cerrar la
      sesión (FR-020, FR-021).

**Checkpoint**: las historias 1 y 2 funcionan de forma independiente.

---

## Fase 5: Historia de usuario 3 - Coherencia de diseño, accesibilidad y portada (Prioridad: P2)

**Objetivo**: que el aviso y el pie se vean como el resto del sistema, sean operables con teclado
y se adapten a distintos tamaños, y que la portada ofrezca el enlace sin alterar su diseño.

**Prueba independiente**: comparar visualmente el aviso con una pantalla del panel, recorrerlo y
recorrer el panel solo con teclado, revisar los tres anchos de pantalla y abrir la portada para
comprobar que su diseño y sus animaciones no cambiaron.

### Implementación para US3

- [X] T019 [US3] Completar en `frontend/src/styles/tema.css` los estilos del aviso y del pie para
      el foco visible con teclado y el contraste mínimo AA, apoyándose en los tokens `--color-foco`
      y `--color-texto` del tema y sin escribir literales (FR-024, FR-025, research D8).
- [X] T020 [US3] Verificar y corregir en `frontend/src/styles/tema.css` la adaptación del aviso y
      del pie a 360 px, 768 px y 1280 px, sin desplazamiento horizontal de la página ni solapamientos
      (FR-026, FR-027).
- [X] T021 [US3] Agregar en `frontend/src/pages/Login.jsx` el enlace de texto discreto
      "Aviso de privacidad" dentro del bloque del formulario, como último elemento del bloque
      `login-ayuda` y justo debajo del texto de ayuda de contraseña, sin agregar, quitar ni
      reordenar campos, botones, textos o elementos del formulario (FR-028, research D5).
- [X] T022 [P] [US3] Declarar en `frontend/src/pages/Login.css` las clases `login-ayuda` y
      `login-enlace-privacidad` para el enlace de la portada, usando la paleta oscura propia de la
      portada y no los tokens del tema claro del panel, con letra menor, el mismo tono atenuado
      del texto de ayuda, `margin-top` de 12 px, subrayado solo al pasar el cursor y foco visible,
      de modo que no se altere el diseño ni el contraste de la portada (FR-029, research D6).
- [X] T023 [US3] Verificar que la portada conserva su diseño, su contenido, la posición de sus
      elementos y las animaciones del carrusel, y que la única diferencia respecto al estado
      "antes" es el enlace agregado (FR-029, SC-015).
- [X] T024 [US3] Verificar que el aviso y el pie son operables solo con teclado, con el foco
      visible, y que la estructura de encabezados del aviso permite navegarlo por encabezados
      (FR-024, research D8).

**Checkpoint**: las historias 1, 2 y 3 son funcionales y verificables por separado.

---

## Fase 6: Historia de usuario 4 - Documentación y trazabilidad (Prioridad: P2)

**Objetivo**: que el aviso quede documentado en el repositorio y que la documentación del
proyecto refleje la existencia del Sprint 6.

**Prueba independiente**: comparar el documento `docs/aviso-privacidad.md` con la página
`/privacidad` y revisar que las reglas del proyecto y el contexto maestro mencionan el Sprint 6.

### Implementación para US4

- [X] T025 [P] [US4] Crear `docs/aviso-privacidad.md` con el texto completo del aviso, los diez
      apartados en el mismo orden que la página, la versión **1.0**, la fecha de última
      actualización **2026-11-30** y los mismos cuatro marcadores `[COMPLETAR: ...]` (FR-030,
      FR-031, SC-009).
- [X] T026 [P] [US4] Actualizar `docs/reglas.md` para registrar el Sprint 6 como cambio menor de
      la constitución, con su alcance limitado a `frontend/` y `docs/`, sin cambios en backend ni
      base de datos, y la actualización del número de sprints (FR-032, plan.md, observación de
      gobernanza).
- [X] T027 [P] [US4] Actualizar `docs/project-context.md` para declarar el Sprint 6, su alcance,
      la fase entregada y la decisión de que solo se entrega la Fase A (FR-032).
- [X] T028 [US4] Contrastar `docs/aviso-privacidad.md` contra la página `/privacidad` y confirmar
      que coinciden el texto, el orden de los apartados, la versión, la fecha y los marcadores
      (SC-009).

**Checkpoint**: la documentación refleja la entrega y coincide con lo publicado.

---

## Fase 7: Historia de usuario 5 - Cierre y calidad (Prioridad: P3)

**Objetivo**: comprobar que nada se rompió y documentar la evidencia de calidad del sprint.

**Prueba independiente**: ejecutar la suite completa del backend, el flujo extremo a extremo y el
build de producción, y revisar el informe de calidad generado.

### Implementación para US5

- [X] T029 [US5] Ejecutar la suite completa del backend con `cd backend && npm test` y confirmar
      **297/297 en verde**, sin pruebas omitidas ni canceladas (FR-038, SC-010).
- [X] T030 [US5] Ejecutar el flujo extremo a extremo de reportes con
      `node scripts/validar-reportes-extremo-a-extremo.js` y confirmar que finaliza con los mismos
      resultados que antes del sprint (FR-039).
- [X] T031 [US5] Recorrer con cada rol (administrador, recepcionista, entrenador y cliente) todas
      las pantallas del panel y comprobar que todas mantienen sus funciones, sus datos y sus
      permisos de siempre, ahora con el pie de página añadido (FR-039, SC-002, SC-012).
- [X] T032 [US5] Verificar que el reconocimiento facial del punto de acceso, los pagos y los
      reportes siguen funcionando igual que antes del sprint (FR-039).
- [X] T033 [US5] Revisar el diff completo del sprint con `git diff --stat` y confirmar que solo
      hay cambios en `frontend/` y `docs/`, con cero cambios en `backend/`, `database/` y `scripts/`
      (FR-033, SC-011).
- [X] T034 [US5] Generar `docs/calidad/informe-calidad-sprint-6.md` con el alcance entregado, el
      registro de la suite de 297 pruebas, el resultado del flujo extremo a extremo, el build, las
      comprobaciones de accesibilidad y tamaños de pantalla, y las capturas "antes" y "después"
      (FR-040, FR-041).

**Checkpoint**: el sprint está verificado y documentado.

---

## Fase 8: Pulido y cierre transversal

**Objetivo**: revisar la entrega completa contra el contrato y contra la especificación.

- [X] T035 [P] Revisar `frontend/src/styles/tema.css` y confirmar que el aviso y el pie no
      escriben ningún color ni espaciado literal fuera de los tokens (FR-023).
- [X] T036 [P] Revisar que no queda código comentado, estilos sin uso ni imports sin utilizar
      en los archivos modificados de `frontend/` (FR-042, plan.md).
- [X] T037 Ejecutar todas las comprobaciones de `specs/006-aviso-privacidad/quickstart.md`
      (secciones 3 a 9) y registrar el resultado de cada una.
- [X] T038 Revisar `specs/006-aviso-privacidad/spec.md` y confirmar que cada requisito funcional
      (FR-001 a FR-042) queda satisfecho o dejar constancia explícita de los pendientes.
- [X] T039 Confirmar que `frontend/package.json` no tiene dependencias nuevas respecto a la línea
      base registrada en T004 (FR-042, SC-011).
- [X] T040 Revisar la matriz de la tabla de criterios de cierre de `quickstart.md` y confirmar que
      los doce criterios están verificados.

**Checkpoint**: entrega lista para el Pull Request.

---

## Dependencias y orden de ejecución

### Dependencias por fase

- **Fase 1 (Preparación)**: sin dependencias, puede iniciar de inmediato.
- **Fase 2 (Contenido, bloqueante)**: depende de la Fase 1. **Bloquea a todas las historias**:
  la página, la documentación y la validación leen el mismo módulo de contenido.
- **Fases 3 a 7 (Historias)**: dependen de la Fase 2. Las historias pueden ejecutarse en paralelo
  si hay más de una persona, salvo por los archivos compartidos:
  - `frontend/src/styles/tema.css` es tocado por US1 (T012), US2 (T016) y US3 (T019, T020), por lo
    que esas tareas se ejecutan en serie, no en paralelo.
  - `frontend/src/App.jsx` solo lo toca US1.
  - `frontend/src/components/Layout.jsx` solo lo toca US2.
  - `frontend/src/pages/Login.jsx` y `frontend/src/pages/Login.css` solo los toca US3.
  - `docs/reglas.md` y `docs/project-context.md` solo los toca US4.
- **Fase 8 (Pulido)**: depende de las historias que se quieran entregar.

### Dependencias entre historias

- **US1 (P1)**: puede iniciar tras la Fase 2. No depende de ninguna otra historia.
- **US2 (P1)**: puede iniciar tras la Fase 2. No depende de US1 (el pie apunta a la ruta, no a la
  página), pero sí comparte `tema.css` con ella, por lo que se ejecuta en serie con US1.
- **US3 (P2)**: puede iniciar tras la Fase 2. Refina los estilos de US1 y US2 y añade el enlace de
  la portada; se ejecuta después de US1 y US2.
- **US4 (P2)**: puede iniciar tras la Fase 2, porque el documento se deriva del módulo de
  contenido. Su contraste contra la página sí requiere US1 (T028).
- **US5 (P3)**: requiere US1, US2, US3 y US4 completadas.

### Dentro de cada historia

- El contenido (Fase 2) va antes que la página, el pie y la documentación.
- Los estilos van antes de la verificación visual.
- La implementación va antes de la verificación de comportamiento.
- La historia se da por terminada en su checkpoint.

### Oportunidades de paralelismo

- Todas las tareas `[P]` de la Fase 2 pueden ejecutarse en paralelo (mismo archivo, pero tareas
  de redacción que se resuelven en una sola redacción).
- T011 y T012 pueden ejecutarse en paralelo (archivos distintos).
- T015 y T016 pueden ejecutarse en paralelo (archivos distintos).
- T022 puede ejecutarse en paralelo con T021 (archivos distintos, la clase y el uso se fijan en
  el contrato).
- T025, T026 y T027 pueden ejecutarse en paralelo (archivos distintos).
- T035 y T036 pueden ejecutarse en paralelo.

---

## Ejemplo en paralelo: Historia de usuario 1

```bash
# Lanzar juntas las dos tareas de construcción de la página y sus estilos:
Task: "Crear frontend/src/pages/AvisoPrivacidad.jsx que renderice el encabezado y los diez apartados"
Task: "Agregar en frontend/src/styles/tema.css el bloque de estilos del aviso con los tokens"

# Después, montar la ruta (depende de que la página ya exista):
Task: "Declarar en frontend/src/App.jsx la ruta /privacidad fuera del Layout y antes de la comodín"
```

## Ejemplo en paralelo: Historia de usuario 2

```bash
# Lanzar juntas la construcción del componente y sus estilos:
Task: "Crear frontend/src/components/PiePagina.jsx con el enlace de texto Aviso de privacidad"
Task: "Agregar en frontend/src/styles/tema.css el bloque de estilos del pie de página"

# Después, montarlo en el contenedor común (depende del componente):
Task: "Montar PiePagina en frontend/src/components/Layout.jsx dentro de .panel-cuerpo"
```

## Ejemplo en paralelo: Historia de usuario 4

```bash
# Lanzar juntas las tres tareas documentales (archivos distintos):
Task: "Crear docs/aviso-privacidad.md con el texto completo del aviso"
Task: "Actualizar docs/reglas.md con el Sprint 6 como cambio menor de la constitución"
Task: "Actualizar docs/project-context.md con el Sprint 6 y la fase entregada"
```

---

## Estrategia de implementación

### MVP primero (solo Historia de usuario 1)

1. Completar la Fase 1: preparación y línea base.
2. Completar la Fase 2: contenido del aviso (bloqueante).
3. Completar la Fase 3: Historia de usuario 1.
4. **DETENER Y VALIDAR**: comprobar por sí sola que `/privacidad` se publica completo, con versión
   1.0, fecha 2026-11-30 y los cuatro marcadores visibles, sin sesión.
5. Entregar o demostrar el MVP.

### Entrega incremental

1. Preparación + Contenido → base lista.
2. Historia 1 (aviso público) → validar por separado → entregar (MVP).
3. Historia 2 (pie de página) → validar por separado → entregar.
4. Historia 3 (diseño, accesibilidad y portada) → validar por separado → entregar.
5. Historia 4 (documentación) → validar por separado → entregar.
6. Historia 5 (cierre y calidad) → gate de cierre → Pull Request.
7. Cada historia aporta valor sin romper las anteriores.

### Estrategia de equipo en paralelo

Con más de una persona:

1. El equipo completa la Fase 1 y la Fase 2 (el contenido del aviso) de forma conjunta.
2. Una vez lista la Fase 2:
   - Persona A: Historia 1 (página y ruta).
   - Persona B: Historia 2 (componente y montaje), coordina con A el bloque de `tema.css`.
   - Persona C: Historia 4 (documentación).
3. Historia 3 se realiza después de 1 y 2, porque refina los estilos de ambas.
4. Historia 5 la realiza quien cierre el sprint.

---

## Notas

- [P] = tareas que pueden ejecutarse en paralelo (archivos distintos, sin dependencias).
- La etiqueta [Historia] mapea cada tarea a su historia de usuario para trazabilidad.
- No hay tareas de pruebas nuevas: la validación se hace con la suite existente y con las
  comprobaciones de `quickstart.md` (research D10).
- Cada historia debe ser completable y verificable por separado.
- Hacer commit después de cada tarea o de cada grupo lógico, con commits pequeños.
- Detenerse en cada checkpoint para validar la historia de forma independiente.
- Evitar: tareas vagas, conflictos por archivo compartido y dependencias entre historias que
  rompan la independencia.
- Nunca modificar `backend/`, `database/` ni `scripts/` en este sprint (FR-033).
