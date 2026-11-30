# Plan de Implementación: Sprint 5 - Rediseño visual profesional del panel

**Rama**: `sprint-5-rediseno` | **Fecha**: 2026-11-29 | **Especificación**: [spec.md](./spec.md)

**Entrada**: Especificación de la funcionalidad desde `/specs/005-rediseno-visual-panel/spec.md`

## Resumen

Rediseño visual completo del panel autenticado de GymAccess: se crea un único archivo de tema
con variables CSS (tema claro, acento rojo de la marca) y un conjunto de componentes compartidos
(`Layout`, `BarraLateral`, `BarraSuperior`, `Boton`, `Tabla`, `Campo`, `Chip`, `Aviso`, `Cargando`,
`SinResultados`) y se migran las 15 pantallas del panel a esos componentes. La portada
(`Login.jsx` y `Login.css`) queda intacta, el backend y la base de datos no se tocan y las 297
pruebas del backend deben seguir en verde.

Enfoque técnico: CSS propio con variables CSS (sin dependencias de interfaz nuevas), tema claro
reemplazando al tema oscuro actual en `frontend/src/styles/tema.css`, y migración incremental
pantalla por pantalla con commits pequeños.

## Contexto técnico

**Lenguaje/Versión**: JavaScript (ES2022) con JSX, sin TypeScript.

**Dependencias principales**: React 18.3.1, react-dom 18.3.1, react-router-dom 6.28.0,
Vite 5.4.11 con `@vitejs/plugin-react` 4.3.4 y `@vladmandic/face-api` 1.7.15 (ya instalada, se
usa para el reconocimiento facial del punto de acceso). **No se agrega ninguna dependencia
nueva**, conforme al Principio III y a FR-049.

**Almacenamiento**: N/A para este sprint. No hay persistencia nueva: se reutiliza la API REST
existente y el token JWT que ya se guarda en `localStorage`. MySQL no se modifica.

**Pruebas**: suite de pruebas del backend (297 casos, se ejecuta sin cambios) y scripts de
validación de extremo a extremo del Sprint 4 (`scripts/validar-reportes-extremo-a-extremo.js`).
No se crea una suite de pruebas de interfaz: queda fuera del alcance de la especificación.

**Plataforma objetivo**: navegador web moderno en escritorio (1280 px), tableta (768 px) y celular
(360 px), sobre Windows, Linux o macOS.

**Tipo de proyecto**: aplicación web (SPA de React con enrutamiento en el cliente).

**Metas de rendimiento**: el panel se dibuja con la misma información que hoy, sin consultas
adicionales; la navegación entre pantallas debe sentirse inmediata (sin recarga de página) y el
primer dibujado del panel debe completarse en menos de 2,5 s en entorno local.

**Restricciones**: solo se modifica `frontend/`; `backend/` y `database/` quedan intactos;
`Login.jsx` y `Login.css` no se modifican; no se agregan dependencias de interfaz; las 297
pruebas del backend deben terminar en verde y el flujo extremo a extremo de reportes debe seguir
funcionando.

**Alcance/volumen**: 15 pantallas del panel (Inicio, Usuarios, Personal, Clientes, ClienteDetalle,
Membresías, TiposMembresia, Pagos, PuntoAcceso, Accesos, Entrenadores, Rutinas, MiCuenta,
Reportes) más la portada de inicio de sesión que se conserva sin cambios; 10 componentes
compartidos nuevos; 8 archivos CSS a eliminar (7 duplicados + `estilos.css`); aproximadamente
4.300 líneas de código de frontend actuales.

## Verificación de la constitución

*GATE: debe pasar antes de la Fase 0 (investigación). Se vuelve a evaluar tras la Fase 1
(diseño).*

| Principio / sección | Requisito | Verificación en este sprint | Estado |
|---|---|---|---|
| I. Alcance, MVP y Fuente de Verdad | El Sprint 5 se limita a `frontend/` y no altera reglas de negocio | Solo se editan archivos de `frontend/`; ninguna pantalla cambia sus acciones ni sus datos | PASA |
| II. Arquitectura con responsabilidades separadas | El rediseño no requiere cambios en backend, API ni base de datos | El plan no modifica `services/api.js` ni las rutas; toda la lógica sigue viniendo de la API existente | PASA |
| III. Stack tecnológico | Sin dependencias innecesarias | Sistema de diseño con CSS propio; cero paquetes nuevos en `package.json` | PASA |
| IV. Base de datos y persistencia | La base de datos no se toca | Sin migraciones, seeds ni consultas nuevas | PASA |
| V. Seguridad | Los permisos se validan en el backend | El menú lateral replica la visibilidad por rol ya existente; el backend sigue siendo la autoridad y ninguna regla de autorización se replica en el frontend | PASA |
| VI. Roles y permisos | Se conservan los cuatro roles | La navegación se deriva de las mismas condiciones de rol ya implementadas | PASA |
| VII. Integridad de reglas de negocio | No se alteran reglas | Los componentes son de presentación; no hay validación de negocio nueva | PASA |
| VIII. Reconocimiento facial y control de acceso | La captura facial sigue funcionando | `CapturaFacial.jsx` se reorganiza visualmente sin tocar el procesamiento | PASA |
| IX. API y manejo de errores | Contrato y errores sin cambios | Se reutiliza el cliente HTTP existente; los errores se muestran con el componente `Aviso` sin exponer detalles técnicos | PASA |
| X. Pruebas | 297/297 en verde y sin regresiones | Gate de cierre: la suite completa se ejecuta sin omitir pruebas y el flujo extremo a extremo se valida | PASA (gate de cierre) |
| XI. UX/UI profesional y sencilla | Tokens, componentes base, accesibilidad y adaptación | Archivo único de tema, 10 componentes compartidos, navegación por teclado, foco visible, contraste AA y sin desplazamiento horizontal a 360/768/1280 px | PASA |
| Sección "Alcance del Sprint 5" | Solo `frontend/`, sin cambios en backend/BD, sin modificar la portada, sin regresiones | El plan de tareas solo toca `frontend/` y `docs/`; `Login.jsx` y `Login.css` quedan excluidos de la migración | PASA |

**Resultado de la puerta**: se pasa la puerta inicial. No hay violaciones que exijan
registrarse en el seguimiento de complejidad.

**Re-evaluación tras la Fase 1 (diseño)**: el diseño no introduce entidades de datos, endpoints,
dependencias ni capas nuevas. El contrato de componentes (`contracts/componentes-ui.md`) mantiene
la separación de responsabilidades (todos los componentes son de presentación), el modelo de
datos (`data-model.md`) confirma que no hay cambios en base de datos ni en la API, y la guía de
validación (`quickstart.md`) incluye el gate de cierre de las 297 pruebas. La puerta se vuelve a
pasar sin violaciones.

## Estructura del proyecto

### Documentación (esta funcionalidad)

```text
specs/005-rediseno-visual-panel/
├── plan.md              # Este archivo (salida de /speckit.plan)
├── research.md          # Fase 0: decisiones de diseño de la investigación
├── data-model.md        # Fase 1: entidades de interfaz y su relación con los datos actuales
├── quickstart.md        # Fase 1: guía de validación del rediseño
├── spec.md              # Especificación (salida de /speckit.specify)
├── contracts/
│   └── componentes-ui.md # Fase 1: contrato de interfaz de los componentes compartidos
└── checklists/
    └── requirements.md  # Checklist de calidad de la especificación
```

### Código fuente (raíz del repositorio)

```text
frontend/
├── src/
│   ├── main.jsx                 # Entrada: importa solo el tema único
│   ├── App.jsx                  # Rutas: panel (Layout) y portada intacta
│   ├── styles/
│   │   └── tema.css             # ÚNICO archivo de tema (tokens + clases del panel)
│   ├── components/
│   │   ├── Layout.jsx           # NUEVO: contenedor del panel
│   │   ├── BarraLateral.jsx     # NUEVO: menú por rol
│   │   ├── BarraSuperior.jsx    # NUEVO: cabecera con usuario y cierre de sesión
│   │   ├── Boton.jsx            # NUEVO: botón base
│   │   ├── Tabla.jsx            # NUEVO: tabla base
│   │   ├── Campo.jsx            # NUEVO: campo de formulario
│   │   ├── Chip.jsx             # NUEVO: estado/etiqueta
│   │   ├── Aviso.jsx            # NUEVO: aviso de error/exito/info con reintento
│   │   ├── Cargando.jsx         # NUEVO: estado de carga
│   │   ├── SinResultados.jsx    # NUEVO: estado vacío
│   │   ├── iconos.jsx           # Fuente única de iconos (se conserva)
│   │   ├── EncabezadoPagina.jsx # Se retira (lo reemplaza BarraSuperior)
│   │   ├── TarjetaIndicador.jsx # Se adapta al tema claro
│   │   ├── ModalConfirmacion.jsx# Se adapta al tema claro
│   │   ├── TablaReporte.jsx     # Se apoya en Tabla
│   │   ├── FiltroReporte.jsx    # Se apoya en Campo y Boton
│   │   ├── CapturaFacial.jsx    # Se reorganiza con el panel
│   │   ├── ClienteForm.jsx      # Se apoya en Campo
│   │   ├── EjercicioForm.jsx    # Se apoya en Campo
│   │   ├── RutinaForm.jsx       # Se apoya en Campo
│   │   ├── AsignarEntrenador.jsx# Se apoya en Campo y Chip
│   │   ├── ObjetivosPanel.jsx   # Se apoya en Chip y Boton
│   │   ├── RegistroProgreso.jsx # Se apoya en Campo y Boton
│   │   └── RutaProtegida.jsx    # Se conserva (permisos)
│   ├── pages/                   # 15 pantallas migradas al panel
│   ├── context/AuthContext.jsx  # Se conserva
│   └── services/api.js          # Se conserva sin cambios
└── package.json                 # Sin dependencias nuevas

backend/                          # NO SE MODIFICA
database/                         # NO SE MODIFICA
docs/                             # Guía de diseño, capturas e informe de calidad
```

**Decisión de estructura**: se mantiene la separación de tres partes del proyecto (Principio II).
La reorganización es interna a `frontend/`: un único archivo de tema en `frontend/src/styles/` y
los componentes compartidos en `frontend/src/components/`. No se crean paquetes, ni workspaces,
ni una librería interna, porque el frontend es una única aplicación.

### Archivos CSS que se eliminan al cierre

| Archivo | Motivo | Condición de eliminación |
|---|---|---|
| `frontend/src/estilos.css` | Estilos base genéricos superados por el tema único | Ninguna pantalla lo importa (se quita su import en `main.jsx`) |
| `frontend/src/pages/Clientes.css` | Estilos propios de Clientes y ClienteDetalle | Ninguna pantalla lo importa |
| `frontend/src/pages/Usuarios.css` | Estilos propios de Usuarios | Ninguna pantalla lo importa |
| `frontend/src/pages/Rutinas.css` | Estilos propios de Rutinas | Ninguna pantalla lo importa |
| `frontend/src/pages/MiCuenta.css` | Estilos propios de MiCuenta | Ninguna pantalla lo importa |
| `frontend/src/pages/PuntoAcceso.css` | Estilos propios de PuntoAcceso | Ninguna pantalla lo importa |
| `frontend/src/pages/Inicio.css` | Estilos de la pantalla de módulos, sustituida por el panel | `App.jsx` deja de importarlo |

### Orden de migración

1. **Tokens y tema**: reescribir `frontend/src/styles/tema.css` como tema claro con variables
   (color, tipografía, espaciado, bordes, radios, sombras) y las clases comunes del panel.
2. **Componentes base**: `Boton`, `Campo`, `Chip`, `Aviso`, `Cargando`, `SinResultados`, `Tabla`.
3. **Estructura del panel**: `Layout`, `BarraLateral`, `BarraSuperior` y el enrutado en `App.jsx`
   conservando `RutaProtegida` y la portada intacta.
4. **Pantallas por prioridad**: Inicio (Dashboard) → Clientes → ClienteDetalle → Pagos →
   Membresías → TiposMembresia → Reportes → Usuarios → Personal → Entrenadores → Rutinas →
   Accesos → PuntoAcceso → MiCuenta.
5. **Limpieza**: eliminación de los estilos duplicados ya sin uso y de `EncabezadoPagina.jsx`.
6. **Verificación**: suite de 297 pruebas, flujo extremo a extremo, revisión de accesibilidad y
   tamaños de pantalla, capturas antes/después e informe de calidad.

## Seguimiento de complejidad

Sin violaciones de la constitución que requieran justificación: no hay proyecto nuevo, ni
dependencia nueva, ni capa de datos nueva, ni ampliación de alcance funcional.
