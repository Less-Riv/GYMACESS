# Plan de Implementación: Sprint 6 - Aviso de privacidad y pie de página (Fase A)

**Rama**: `sprint-6-privacidad` | **Fecha**: 2026-11-30 | **Especificación**: [spec.md](./spec.md)

**Entrada**: Especificación de la funcionalidad desde `/specs/006-aviso-privacidad/spec.md`

## Resumen

Se publica el aviso de privacidad de GymAccess en una ruta pública `/privacidad` y se agrega el
enlace al aviso en un pie de página común a todas las pantallas del panel, más un enlace
discreto de texto en la portada de inicio de sesión. El aviso se entrega como versión **1.0**
con fecha de última actualización **2026-11-30**, y los datos que el equipo aún no define se
publican con marcadores visibles del tipo `[COMPLETAR: responsable]`.

El contenido del aviso vive en un único módulo de configuración del frontend, de modo que la
versión, la fecha y los marcadores se mantengan en un solo lugar y el documento de `docs/` pueda
contrastarse contra él sin divergencia.

Enfoque técnico: React 18 + Vite 5 + React Router 6, sin dependencias nuevas; página pública
`AvisoPrivacidad` fuera del área protegida; componente `PiePagina` montado dentro del `Layout`
para que toda pantalla del panel lo herede automáticamente; estilos propios apoyados en los tokens
de `frontend/src/styles/tema.css`; el backend, la API REST y la base de datos no se tocan.

## Contexto técnico

**Lenguaje/Versión**: JavaScript (ES2022) con JSX, sin TypeScript.

**Dependencias principales**: React 18.3.1, react-dom 18.3.1, react-router-dom 6.28.0,
Vite 5.4.11 con `@vitejs/plugin-react` 4.3.4 y `@vladmandic/face-api` 1.7.15 (ya instalada, se
usa solo en el punto de acceso). **No se agrega ninguna dependencia nueva**, conforme al
Principio III y a FR-042.

**Almacenamiento**: N/A para este sprint. No hay persistencia nueva: el aviso es contenido
estático versionado en el repositorio. MySQL no se modifica y no hay migraciones.

**Pruebas**: suite de pruebas del backend (297 casos, se ejecuta sin cambios) y scripts de
validación de extremo a extremo existentes (`scripts/validar-reportes-extremo-a-extremo.js`).
No se crea una suite de pruebas de interfaz: queda fuera del alcance de la especificación.

**Plataforma objetivo**: navegador web moderno en escritorio (1280 px), tableta (768 px) y celular
(360 px), sobre Windows, Linux o macOS.

**Tipo de proyecto**: aplicación web (SPA de React con enrutamiento en el cliente).

**Metas de rendimiento**: la página del aviso es contenido estático y no hace ninguna consulta a
la API; su primer dibujado debe completarse en menos de 1 s en entorno local. El pie de página no
añade consultas ni escuchas, por lo que el rendimiento del panel no cambia respecto al Sprint 5.
La navegación a `/privacidad` y de vuelta debe sentirse inmediata (sin recarga de página).

**Restricciones**: solo se modifica `frontend/` y `docs/`; `backend/` y `database/` quedan
intactos; no se agregan dependencias; el diseño y las animaciones de la portada se conservan
salvo el enlace de texto acordado; las 297 pruebas del backend deben terminar en verde; el
reconocimiento facial, los pagos y los reportes deben comportarse igual que antes.

**Alcance/volumen**: 1 página nueva (`AvisoPrivacidad`), 1 componente nuevo (`PiePagina`), 1
módulo de contenido nuevo (`avisoPrivacidad.js`), 1 bloque nuevo de estilos en `tema.css`, 3
archivos existentes modificados (`App.jsx`, `Layout.jsx`, `Login.jsx`), 1 archivo de estilos de la
portada modificado (`Login.css`) y 4 documentos de `docs/` (aviso, reglas, contexto maestro e
informe de calidad). Aproximadamente 4.400 líneas de código de frontend actuales.

## Verificación de la constitución

*GATE: debe pasar antes de la Fase 0 (investigación). Se vuelve a evaluar tras la Fase 1
(diseño).*

| Principio / sección | Requisito | Verificación en este sprint | Estado |
|---|---|---|---|
| I. Alcance, MVP y Fuente de Verdad | El alcance no se amplía sin autorización | Solo se entrega la Fase A ya aprobada por el equipo; no se agregan funcionalidades al MVP ni se cambian reglas de negocio | PASA |
| II. Arquitectura con responsabilidades separadas | El frontend no requiere cambios en backend, API ni base de datos | El plan no modifica `services/api.js`, ni rutas, ni controladores; la página del aviso es contenido estático sin llamadas a la API | PASA |
| III. Stack tecnológico | Sin dependencias innecesarias | Cero paquetes nuevos en `frontend/package.json`; se reutilizan React, React Router y el tema existente | PASA |
| IV. Base de datos y persistencia | La base de datos no se toca | Sin migraciones, seeds ni consultas nuevas; el aviso se versiona como archivo en el repositorio | PASA |
| V. Seguridad y protección de información | Permisos validados en el backend; datos biométricos como sensibles | La ruta `/privacidad` es pública por diseño y no expone datos de ningún cliente; el pie no altera ninguna regla de autorización | PASA |
| VI. Roles y permisos | Se conservan los cuatro roles | El pie de página no se condiciona por rol; la visibilidad de secciones y sus permisos siguen igual | PASA |
| VII. Integridad de reglas de negocio | No se alteran reglas | El contenido del aviso describe las reglas existentes; no se implementa ninguna regla nueva | PASA |
| VIII. Reconocimiento facial y control de acceso | La captura facial sigue funcionando | No se toca `CapturaFacial.jsx` ni la pantalla de punto de acceso | PASA |
| IX. API y manejo de errores | Contrato y errores sin cambios | El aviso no consume la API; no hay códigos de respuesta ni mensajes de error nuevos | PASA |
| X. Pruebas | 297/297 en verde y sin regresiones | Gate de cierre: la suite completa se ejecuta sin omitir pruebas y el flujo extremo a extremo se valida | PASA (gate de cierre) |
| XI. UX/UI profesional y sencilla | Tokens, componentes base, accesibilidad y adaptación | `PiePagina` y `AvisoPrivacidad` se construyen con los tokens de `tema.css`; navegación por teclado, foco visible, contraste AA y sin desplazamiento horizontal a 360/768/1280 px | PASA |
| Gobernanza (cambio de alcance) | Toda ampliación de alcance requiere aprobación del equipo | La incorporación del Sprint 6 y la actualización de `docs/reglas.md` y `docs/project-context.md` forman parte de la entrega (FR-032) | PASA (con observación registrada) |

**Resultado de la puerta**: se pasa la puerta inicial. No hay violaciones que exijan registrarse
en el seguimiento de complejidad.

**Observación de gobernanza**: la constitución vigente (v1.3.0) reconoce cinco sprints. La
incorporación del Sprint 6 requiere la aprobación del equipo o del profesor, y su formalización
(versionado menor de la constitución y actualización del número de sprints en la documentación) es
parte del alcance de esta entrega, conforme a FR-032. Mientras no se otorgue, la entrega
permanece en estado de borrador y su integración en `main` depende de esa autorización.

**Re-evaluación tras la Fase 1 (diseño)**: el diseño no introduce entidades de negocio, endpoints,
dependencias ni capas nuevas. El modelo de datos (`data-model.md`) confirma que no hay cambios en
base de datos ni en la API, el contrato de interfaz (`contracts/pie-y-aviso.md`) mantiene la
separación de responsabilidades (todo el contenido es de presentación) y la guía de validación
(`quickstart.md`) incluye el gate de cierre de las 297 pruebas. La puerta se vuelve a pasar sin
violaciones.

## Estructura del proyecto

### Documentación (esta funcionalidad)

```text
specs/006-aviso-privacidad/
├── plan.md              # Este archivo (salida de /speckit.plan)
├── research.md          # Fase 0: decisiones de diseño de la investigación
├── data-model.md        # Fase 1: entidades de contenido y su relación con los datos actuales
├── quickstart.md        # Fase 1: guía de validación de la entrega
├── spec.md              # Especificación (salida de /speckit.specify)
├── contracts/
│   └── pie-y-aviso.md   # Fase 1: contrato de interfaz del pie y de la página del aviso
└── checklists/
    └── requirements.md  # Checklist de calidad de la especificación
```

### Código fuente (raíz del repositorio)

```text
frontend/
├── src/
│   ├── App.jsx                  # Se modifica: alta de la ruta pública /privacidad
│   ├── main.jsx                 # Sin cambios
│   ├── styles/
│   │   └── tema.css             # Se modifica: bloque de estilos del aviso y del pie
│   ├── components/
│   │   ├── Layout.jsx           # Se modifica: monta el PiePagina
│   │   ├── PiePagina.jsx        # NUEVO: pie común con el enlace al aviso
│   │   ├── Aviso.jsx            # Se reutiliza (sin cambios)
│   │   ├── Boton.jsx            # Se reutiliza (sin cambios)
│   │   ├── iconos.jsx           # Se reutiliza (sin cambios)
│   │   └── ...                  # Resto de componentes del Sprint 5 (sin cambios)
│   ├── config/
│   │   ├── avisoPrivacidad.js   # NUEVO: contenido, versión, fecha y marcadores
│   │   └── navegacion.js        # Sin cambios (el aviso no es una sección del menú)
│   ├── pages/
│   │   ├── AvisoPrivacidad.jsx  # NUEVO: página pública del aviso
│   │   ├── Login.jsx            # Se modifica: enlace de texto bajo el formulario
│   │   ├── Login.css            # Se modifica: estilo del enlace (único cambio en la portada)
│   │   └── ...                  # Resto de pantallas del Sprint 5 (sin cambios)
│   ├── context/AuthContext.jsx  # Sin cambios
│   └── services/api.js          # Sin cambios
└── package.json                 # Sin dependencias nuevas

backend/                          # NO SE MODIFICA
database/                         # NO SE MODIFICA
docs/
├── aviso-privacidad.md          # NUEVO: el aviso, con versión 1.0 y los marcadores
├── reglas.md                    # Se modifica: constitución con el Sprint 6 (cambio menor)
├── project-context.md           # Se modifica: número de sprints y alcance del Sprint 6
└── calidad/
    └── informe-calidad-sprint-6.md  # NUEVO: informe de calidad del sprint
```

**Decisión de estructura**: se mantiene la separación de tres partes del proyecto (Principio II).
La reorganización es interna a `frontend/`: una página en `pages/`, un componente en
`components/` y el contenido del aviso en `config/`, siguiendo el patrón ya usado por
`config/navegacion.js` para la fuente única de navegación. No se crean paquetes, ni workspaces,
ni una librería interna, porque el frontend es una única aplicación.

### Puntos de montaje

| Pieza | Archivo | Lugar exacto | Motivo |
|---|---|---|---|
| Ruta pública del aviso | `frontend/src/App.jsx` | Ruta hermana de `/login`, fuera del `<Route element={<Layout />}>` | El aviso es público y no debe pasar por `Layout`, que redirige a `/login` cuando no hay sesión (FR-001) |
| Pie de página | `frontend/src/components/Layout.jsx` | Inside de `.panel-cuerpo`, después de `<main className="panel-contenido">` | `.panel-cuerpo` es una columna flexible y `.panel-contenido` crece con `flex: 1`, de modo que el pie queda al final sin superimponerse (FR-016, FR-020) |
| Enlace de la portada | `frontend/src/pages/Login.jsx` | Dentro del bloque del formulario, como último elemento del bloque `.login-ayuda`, justo debajo del texto de ayuda de contraseña | El enlace queda bajo la nota de ayuda, al mismo margen, sin tocar la estructura de campos, el botón ni el carrusel (FR-028, FR-029) |
| Contenido del aviso | `frontend/src/config/avisoPrivacidad.js` | Módulo con versión, fecha, apartados y marcadores | Fuente única de la que beben la página y la revisión documental (FR-013, FR-031) |

### Orden de implementación

1. **Contenido**: `config/avisoPrivacidad.js` con la versión 1.0, la fecha 2026-11-30, los diez
   apartados y los marcadores `[COMPLETAR: ...]`.
2. **Estilos**: bloque nuevo en `frontend/src/styles/tema.css` con las clases del aviso y del pie,
   apoyadas solo en tokens existentes.
3. **Componente**: `components/PiePagina.jsx`.
4. **Página**: `pages/AvisoPrivacidad.jsx`.
5. **Montaje**: ruta `/privacidad` en `App.jsx` y `PiePagina` en `Layout.jsx`.
6. **Portada**: enlace de texto bajo el formulario en `Login.jsx` y su clase en `Login.css`.
7. **Documentación**: `docs/aviso-privacidad.md`, actualización de `docs/reglas.md` y
   `docs/project-context.md`.
8. **Verificación**: suite de 297 pruebas, flujo extremo a extremo, revisión de accesibilidad y
   tamaños de pantalla, contraste de la versión publicada contra el documento e informe de calidad.

## Seguimiento de complejidad

Sin violaciones de la constitución que requieran justificación: no hay proyecto nuevo, ni
dependencia nueva, ni capa de datos nueva, ni ampliación de alcance funcional más allá de la
Fase A ya aprobada.
