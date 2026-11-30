---
description: "Lista de tareas del Sprint 5 - Rediseño visual profesional del panel"
---

# Tasks: Sprint 5 - Rediseño visual profesional del panel

**Input**: Documentos de diseño de `/specs/005-rediseno-visual-panel/`

**Prerrequisitos**: plan.md, spec.md, research.md, data-model.md, contracts/componentes-ui.md

**Pruebas**: esta funcionalidad no incluye pruebas nuevas (queda fuera del alcance de la
especificación). La verificación se hace con la suite existente del backend, el flujo extremo a
extremo y las comprobaciones de `quickstart.md`.

**Organización**: las tareas están agrupadas en las siete fases acordadas. Cada pantalla del
panel tiene **una tarea de migración**; las tareas de soporte (componentes, tema, limpieza y
verificación) se declaran explícitamente para que ninguna pantalla se migre "a medias".

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: puede ejecutarse en paralelo (archivos distintos, sin dependencias).
- **[Historia]**: historia de usuario del sprint a la que pertenece la tarea.
- Las rutas son exactas y relativas a la raíz del repositorio.

---

## Fase 0: Preparación y línea base

**Objetivo**: dejar el repositorio listo y capturar el estado inicial para poder comparar al
cierre.

- [ ] T001 [US5-08] Verificar la rama de trabajo `sprint-5-rediseno` y confirmar con `git status`
      que no hay cambios pendientes en `backend/`, `database/` ni en `scripts/`.
- [ ] T002 [US5-08] Ejecutar la línea base de pruebas del backend con `cd backend && npm test` y
      registrar la salida (297/297 en verde) en `docs/`.
- [ ] T003 [US5-08] Capturar las pantallas "antes" de las 15 pantallas del panel
      (`frontend/src/pages/`) con los roles administrador, recepcionista, entrenador y cliente, y
      guardarlas en `docs/capturas/sprint-5/antes/`.
- [ ] T004 [US5-08] Anotar en `docs/capturas/sprint-5/README.md` que `frontend/src/pages/Login.jsx`
      y `frontend/src/pages/Login.css` quedan fuera de alcance y no deben modificarse.

**Checkpoint**: línea base registrada y capturas "antes" guardadas.

---

## Fase 1: Sistema de diseño y Layout (bloqueante)

**Objetivo**: fuente única de estilos y componentes compartidos listos para migrar cualquier
pantalla. **Ninguna pantalla puede migrarse antes de completar esta fase.**

- [X] T005 [US5-01] Reescribir `frontend/src/styles/tema.css` con los tokens del tema claro
      (color, tipografía, espaciado 4/8/16/24/32, bordes, radios, sombras, estados) y las clases
      comunes con prefijo `panel-` (FR-001 a FR-007, research D1, D3, D4, D11).
- [X] T006 [P] [US5-01] Crear `frontend/src/components/Boton.jsx` con las variantes
      `primario`, `secundario`, `fantasma` y `peligro` (contracts/componentes-ui.md).
- [X] T007 [P] [US5-01] Crear `frontend/src/components/Campo.jsx` con etiqueta asociada, error
      junto al campo y texto de ayuda (FR-018).
- [X] T008 [P] [US5-01] Crear `frontend/src/components/Chip.jsx` con los tonos `neutro`, `exito`,
      `error`, `alerta` y `acento` (FR-036).
- [X] T009 [P] [US5-06] Crear `frontend/src/components/Aviso.jsx` con tipos `error`, `exito` e
      `info` y acción opcional de reintento (FR-034).
- [X] T010 [P] [US5-06] Crear `frontend/src/components/Cargando.jsx` con los estados de carga
      del panel (FR-032).
- [X] T011 [P] [US5-06] Crear `frontend/src/components/SinResultados.jsx` para el estado vacío
      con mensaje claro (FR-033).
- [X] T012 [US5-01] Crear `frontend/src/components/Tabla.jsx` con cabecera fija, resalte de
      fila, desplazamiento interno y estado vacío (FR-017).
- [X] T013 [P] [US5-01] Completar `frontend/src/components/iconos.jsx` con los iconos faltantes
      para que sea la fuente única del panel (research D6).
- [X] T014 [US5-02] Crear `frontend/src/config/navegacion.js` extrayendo de `frontend/src/App.jsx`
      los módulos, rutas, descripciones y condiciones de visibilidad por rol, copiándolos sin
      cambios (FR-011, research D9).
- [X] T015 [US5-02] Crear `frontend/src/components/BarraLateral.jsx` con las secciones del rol
      activo, sección activa resaltada y menú desplegable en pantallas pequeñas (FR-011, FR-012,
      FR-014).
- [X] T016 [US5-02] Crear `frontend/src/components/BarraSuperior.jsx` con marca, título de
      pantalla, nombre del usuario, rol y cierre de sesión (FR-013).
- [X] T017 [US5-02] Crear `frontend/src/components/Layout.jsx` componiendo `BarraLateral`,
      `BarraSuperior` y el área de contenido con el `Outlet` de React Router 6 (FR-010,
      research D8).
- [X] T018 [US5-02] Envolver las rutas autenticadas con `Layout` en `frontend/src/App.jsx`,
      conservando `frontend/src/components/RutaProtegida.jsx` y dejando `/login` fuera del panel
      (FR-010, FR-046).
- [X] T019 [P] [US5-01] Adaptar `frontend/src/components/ModalConfirmacion.jsx` al tema claro y
      al componente `Boton` (FR-035).
- [X] T020 [P] [US5-03] Adaptar `frontend/src/components/TarjetaIndicador.jsx` al tema claro
      conservando sus props y su rol accesible (FR-016).

**Checkpoint**: el panel navegable ya se ve con el tema claro y ninguna pantalla ha migrado
todavía. El frontend sigue compilando y la portada permanece intacta.

---

## Fase 2: Inicio (Dashboard)

**Objetivo**: la primera pantalla del panel ya muestra el lenguaje visual definitivo.

- [ ] T021 [US5-03] Migrar `frontend/src/pages/Dashboard.jsx` a los componentes compartidos:
      tarjetas de indicadores con tendencia, gráficas en SVG con el acento rojo y panel lateral
      de resumen, sin cambiar las consultas ni los indicadores que ya recibe (FR-016, FR-031).
- [X] T046 [US5-03] Rediseñar `frontend/src/pages/Inicio.jsx` como panel de resumen tipo
      dashboard: saludo con la fecha, tarjetas de indicadores con flecha de tendencia, gráfica
      de barras en SVG con el rojo de la marca, listas de últimos accesos y de membresías por
      vencer, y bloque de accesos rápidos, con el contenido filtrado por rol y usando solo los
      endpoints existentes (FR-016, FR-017, FR-031, FR-032).

**Checkpoint**: el Inicio muestra el diseño definitivo y los indicadores coinciden con los de
antes del rediseño.

---

## Fase 3: Clientes, ClienteDetalle y Membresías

- [ ] T022 [US5-04] Migrar `frontend/src/pages/Clientes.jsx` y
      `frontend/src/components/ClienteForm.jsx` a los componentes compartidos, conservando
      búsqueda, filtros, alta, edición y acceso al detalle (FR-019, FR-031).
- [ ] T023 [US5-04] Migrar `frontend/src/pages/ClienteDetalle.jsx` a los componentes
      compartidos, conservando ficha, membresías, pagos, accesos, entrenador y seguimiento
      (FR-020, FR-031).
- [ ] T024 [US5-04] Migrar `frontend/src/pages/Membresias.jsx` a los componentes compartidos,
      conservando alta, renovación y consulta de vigencias con los `Chip` de estado (FR-023,
      FR-036).

**Checkpoint**: las tres pantallas comparten el mismo lenguaje visual y los flujos de la
recepción funcionan igual que antes.

---

## Fase 4: Pagos, Punto de acceso y Accesos

- [ ] T025 [US5-04] Migrar `frontend/src/pages/Pagos.jsx` a los componentes compartidos,
      conservando el registro de pagos, la consulta y el cálculo de adeudos (FR-024, FR-031).
- [ ] T026 [US5-04] Migrar `frontend/src/pages/PuntoAcceso.jsx` y
      `frontend/src/components/CapturaFacial.jsx` a los componentes compartidos, conservando la
      captura, la identificación y el criterio de autorización (FR-025, FR-041).
- [ ] T027 [US5-04] Migrar `frontend/src/pages/Accesos.jsx` a los componentes compartidos,
      conservando el historial de accesos autorizados y rechazados (FR-026, FR-031).

**Checkpoint**: los tres flujos del control de acceso y el registro de pagos funcionan igual que
antes del rediseño.

---

## Fase 5: Entrenadores, Rutinas y Reportes

- [ ] T028 [US5-05] Migrar `frontend/src/pages/Entrenadores.jsx` a los componentes
      compartidos, conservando el directorio y la disponibilidad del personal (FR-027, FR-031).
- [ ] T029 [US5-05] Migrar `frontend/src/pages/Rutinas.jsx` y los formularios asociados
      (`frontend/src/components/RutinaForm.jsx`, `EjercicioForm.jsx`, `AsignarEntrenador.jsx`,
      `ObjetivosPanel.jsx`, `RegistroProgreso.jsx`) a los componentes compartidos, conservando
      rutinas, ejercicios, objetivos y progresos (FR-028, FR-031).
- [ ] T030 [US5-05] Migrar `frontend/src/pages/Reportes.jsx` y sus apoyos
      (`frontend/src/components/FiltroReporte.jsx`, `TablaReporte.jsx`) a los componentes
      compartidos, conservando selección de reporte, filtros por periodo y estado, paginación,
      totales y exportación a archivo (FR-030, FR-031, research D13).

**Checkpoint**: la consulta de una rutina y la generación y exportación de un reporte producen
los mismos datos que antes del rediseño.

---

## Fase 6: Usuarios, Personal y Mi cuenta

- [ ] T031 [US5-05] Migrar `frontend/src/pages/Usuarios.jsx` a los componentes compartidos,
      conservando la gestión de cuentas y la asignación de roles (FR-021, FR-031).
- [ ] T032 [US5-05] Migrar `frontend/src/pages/Personal.jsx` a los componentes compartidos,
      conservando la consulta de la carga de entrenadores y de las asignaciones (FR-022,
      FR-031).
- [ ] T033 [US5-04] Migrar `frontend/src/pages/MiCuenta.jsx` a los componentes compartidos,
      conservando perfil, membresía, pagos, adeudos, historial de accesos y entrenamiento del
      cliente (FR-029, FR-031).

**Checkpoint**: las quince pantallas del panel usan el sistema de diseño común.

---

## Fase 7: Accesibilidad, adaptación a celular y limpieza

- [ ] T034 [US5-07] Verificar y corregir la operación con teclado, el foco visible y el
      orden de tabulación en el panel y en las quince pantallas (FR-037).
- [ ] T035 [US5-07] Verificar y corregir el contraste AA del texto y del fondo, y añadir el
      texto alternativo a los botones de solo icono (FR-038, FR-039).
- [ ] T036 [US5-07] Verificar la adaptación a 360 px, 768 px y 1280 px sin desplazamiento
      horizontal de la página, incluida la tabla de reportes con muchas columnas (FR-040).
- [ ] T037 [US5-01] Eliminar los estilos duplicados: `frontend/src/estilos.css`,
      `frontend/src/pages/Clientes.css`, `Usuarios.css`, `Rutinas.css`, `MiCuenta.css`,
      `PuntoAcceso.css` e `Inicio.css`, quitando antes sus imports en `frontend/src/main.jsx` y
      `frontend/src/App.jsx` (FR-050).
- [ ] T038 [US5-01] Eliminar `frontend/src/components/EncabezadoPagina.jsx` cuando ninguna
      pantalla lo use y purgar del tema las clases que quedaron sin consumidor (FR-050).
- [ ] T039 [US5-08] Ejecutar la suite completa del backend con `cd backend && npm test` y
      confirmar 297/297 en verde, sin pruebas omitidas ni canceladas (FR-047).
- [ ] T040 [US5-08] Ejecutar el flujo extremo a extremo de reportes con
      `node scripts/validar-reportes-extremo-a-extremo.js` y confirmar que los resultados son los
      mismos que antes del rediseño (FR-048).
- [ ] T041 [US5-08] Confirmar con `git diff --name-only` que no hay cambios en `backend/`,
      `database/` ni en `frontend/src/pages/Login.jsx` y `frontend/src/pages/Login.css`
      (FR-042, FR-043, FR-044, FR-046).
- [ ] T042 [US5-08] Capturar las pantallas "después" de las 15 pantallas del panel en
      `docs/capturas/sprint-5/despues/` y dejarlas junto a las capturas "antes" (FR-052).
- [ ] T043 [US5-08] Redactar la guía breve de diseño en `docs/guia-diseno-sprint-5.md` con
      tokens, componentes y reglas de uso (FR-052).
- [ ] T044 [US5-08] Elaborar el informe de calidad del sprint en
      `docs/informe-calidad-sprint-5.md` con el registro de la suite de pruebas y la revisión de
      accesibilidad (FR-052).
- [ ] T045 [US5-08] Actualizar `docs/reglas.md` y `docs/project-context.md` con la existencia
      del Sprint 5, su alcance y las decisiones de diseño tomadas (FR-053).

---

## Dependencias y orden de ejecución

### Dependencias entre fases

- **Fase 0 (preparación)**: sin dependencias; puede empezar de inmediato.
- **Fase 1 (sistema de diseño y Layout)**: depende de la Fase 0. **Bloquea a todas las demás
  fases**: ninguna pantalla se migra antes de tener el tema y los componentes compartidos.
- **Fases 2 a 6 (pantallas)**: dependen de la Fase 1. Dentro de cada fase, las pantallas tocan
  archivos distintos y pueden trabajarse en paralelo si hay más de una persona; el orden de las
  fases es el_priorizado por el insumo del sprint (Inicio → Clientes, ClienteDetalle y
  Membresías → Pagos, Punto de acceso y Accesos → Entrenadores, Rutinas y Reportes → Usuarios,
  Personal y Mi cuenta).
- **Fase 7 (accesibilidad, celular y limpieza)**: depende de las Fases 2 a 6, porque la
  revisión se hace sobre el panel completo. La limpieza de CSS solo puede ejecutarse cuando
  ninguna pantalla importe los archivos por eliminar.

### Dependencias dentro de cada fase

- T005 (tema) precede a T006–T020: los componentes se escriben contra los tokens.
- T014 (configuración de navegación) precede a T015 (barra lateral) y a T017 (Layout).
- T015, T016 y T017 preceden a T018 (enrutado con `Layout`).
- T022–T033 dependen de los componentes compartidos y no dependen entre sí.

### Oportunidades de paralelismo

- T006–T013 se pueden ejecutar en paralelo entre sí (archivos distintos) una vez definido el
  contrato de `contracts/componentes-ui.md`.
- T019 y T020 se pueden ejecutar en paralelo.
- Dentro de las Fases 3 a 6, las tareas de pantallas distintas son paralelizables.
- La captura "antes" (T003) puede ejecutarse en paralelo con la Fase 1.

---

## Estrategia de implementación

### Entrega mínima verificable (primer hito)

1. Completar las Fases 0 y 1.
2. Completar la Fase 2 (Inicio).
3. **DETENERSE Y VALIDAR**: el panel ya se ve con el tema claro y el Inicio es la referencia del
   diseño para las demás pantallas.

### Entrega incremental

1. Fases 0 y 1 → base del panel lista.
2. Fase 2 → validar el Inicio de forma independiente.
3. Fase 3 → validar los flujos de recepción de forma independiente.
4. Fase 4 → validar el control de acceso y los pagos de forma independiente.
5. Fase 5 → validar rutinas y reportes de forma independiente.
6. Fase 6 → validar administración de cuentas y vista del cliente de forma independiente.
7. Fase 7 → validación integral, limpieza y entregables.

### Estrategia por commits

- Un commit por tarea o por grupo lógico de tareas, con mensajes Conventional Commits en
  español.
- Rama única `sprint-5-rediseno` con Pull Request al cierre (FR-051).
- No se mezclan en un mismo commit una migración de pantalla y la limpieza de CSS: la limpieza
  va al final, en la Fase 7, para que cada commit sea reversible por separado.

---

## Notas

- [P] indica tareas paralelizables.
- La etiqueta de historia permite rastrear cada tarea hasta las historias US-S5-01 a US-S5-08.
- Ninguna tarea modifica `backend/`, `database/`, `frontend/src/services/api.js` ni
  `frontend/src/pages/Login.jsx` y `Login.css`.
- Ninguna tarea agrega dependencias a `frontend/package.json`.
- Las tareas de las Fases 2 a 6 deben preservar exactamente las acciones, los datos y los
  resultados actuales de cada pantalla; el cambio es de presentación.
- Detenerse en cada checkpoint para validar la pantalla migrada antes de continuar.
