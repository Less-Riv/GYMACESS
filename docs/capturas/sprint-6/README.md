# Capturas del Sprint 6 - Aviso de privacidad y pie de página (Fase A)

**Fecha**: 2026-11-30 | **Rama**: `sprint-6-privacidad`

Este directorio aloja las capturas de pantalla del antes y del después del Sprint 6.

## Estado actual

Las capturas **no pudieron generarse en esta sesión**: el entorno de trabajo no tenía un
navegador de escritorio conectado, que es la herramienta disponible para capturar la interfaz.

Como sustituto, la comparación "antes" y "después" se verificó por medios equivalentes y
reproducibles, que quedan registrados en `docs/linea-base-sprint-6.md`:

| Aspecto | Método de verificación |
|---|---|
| La portada conserva su estructura | Diff de `frontend/src/pages/Login.jsx`: solo se agrega un import y un enlace; 2 inputs, 3 botones, 2 labels y 3 campos siguen intactos. |
| La portada conserva sus animaciones | Diff de `frontend/src/pages/Login.css`: solo se agrega el bloque `.login-enlace-privacidad`; ninguna regla del carrusel se modifica. |
| El contenido del aviso | Renderizado real con `react-dom/server`: 10 apartados, versión 1.0, fecha 2026-11-30 y los 4 marcadores `[COMPLETAR: ...]`. |
| El pie de página | Renderizado real con `react-dom/server`: un `footer` con un enlace a `/privacidad` y el texto exacto "Aviso de privacidad". |
| Accesibilidad del aviso | Jerarquía de encabezados `h1` + diez `h2` sin saltos de nivel; los enlaces son `<a>` reales con `href`. |
| Estilos sin literales | El bloque nuevo de `tema.css` no contiene colores ni espaciados literales: solo tokens. |
| Sin regresiones | 297/297 pruebas del backend en verde y 10/10 escenarios del flujo extremo a extremo de reportes. |

## Qué falta

Queda pendiente de completar, cuando haya un navegador disponible:

1. Captura de la portada **antes** (estado del Sprint 5) en `antes/login-antes.png`.
2. Captura de la portada **después** (con el enlace al aviso) en `despues/login-despues.png`.
3. Captura de la página `/privacidad` en `despues/aviso-privacidad.png`.
4. Captura del pie de página en una pantalla del panel en `despues/pie-pagina-panel.png`.
5. Capturas del aviso a 360 px, 768 px y 1280 px en `despues/aviso-{360,768,1280}.png`.

Estas capturas forman parte de la tarea T005 y del entregable del informe de calidad
(FR-040), y deben tomarse antes de abrir el Pull Request.

## Referencias

- Línea base y verificaciones: `docs/linea-base-sprint-6.md`
- Guía de validación: `specs/006-aviso-privacidad/quickstart.md`
- Tareas: `specs/006-aviso-privacidad/tasks.md`
