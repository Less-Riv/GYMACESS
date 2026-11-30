# Contrato de interfaz de los componentes compartidos del panel

**Fecha**: 2026-11-29 | **Plan**: [plan.md](./plan.md) | **Especificación**: [spec.md](./spec.md)

Este documento fija el contrato de los componentes compartidos que usa el panel. Un componente
que no cumpla este contrato no puede sustituir a otro.

## Reglas generales

1. Todos los componentes viven en `frontend/src/components/` y se importan por su nombre
   (`import Boton from './components/Boton.jsx'`).
2. Ningún componente consulta datos, valida reglas de negocio ni conoce roles y permisos.
3. Ningún componente escribe valores literales de color, tipografía o espaciado: todo sale de los
   tokens del tema (FR-007).
4. Todo componente interactivo es accesible con teclado, muestra el foco visible y expone un
   nombre accesible (texto visible, `aria-label` o texto alternativo en el icono).
5. Los textos visibles van en español; los identificadores del código, en inglés.
6. Los componentes no modificables en este sprint (`Login.jsx`, `Login.css`) no forman parte de
   este contrato.

## Componentes

### `Layout`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `tituloPagina` | `string` | No | Título visible en la barra superior; por defecto, "GymAccess". |
| `children` | `node` | No | Contenido principal; en el enrutado se usa el `Outlet` de React Router 6. |

Comportamiento: compone `BarraLateral` + `BarraSuperior` + área de contenido. Aplica el
contenedor de anchura máxima del panel. No controla la visibilidad de las secciones: recibe el
rol desde el contexto de sesión ya existente.

### `BarraLateral`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `secciones` | `array` | No | Secciones a mostrar; por defecto, las del módulo de navegación por rol. |
| `abierta` | `boolean` | No | Estado del menú superpuesto en pantallas pequeñas. |
| `alCerrar` | `function` | No | Callback al cerrar el menú en pantallas pequeñas. |

Comportamiento: muestra solo las secciones permitidas por el rol activo; resalta la sección de la
ruta actual; en anchos menores de 1024 px se muestra como botón de menú y panel superpuesto que
se cierra al elegir una sección, con Escape o al pulsar fuera. El orden de las secciones y sus
condiciones de visibilidad son los ya existentes.

### `BarraSuperior`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `titulo` | `string` | No | Título de la pantalla actual. |
| `children` | `node` | No | Acciones secundarias de la pantalla (por ejemplo, "Volver al listado"). |

Comportamiento: muestra la marca, el título de la pantalla, el nombre del usuario, su rol y la
acción de cierre de sesión, disponible en todas las pantallas autenticadas.

### `Boton`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `texto` o `children` | `string` / `node` | Sí | Contenido del botón. |
| `tipo` | `'primario' \| 'secundario' \| 'fantasma' \| 'peligro'` | No | Variante visual; por defecto `secundario`. |
| `onClick` | `function` | No | Acción al pulsar. |
| `deshabilitado` | `boolean` | No | Estado deshabilitado. |
| `tipoBoton` | `'button' \| 'submit' \| 'reset'` | No | Atributo `type`; por defecto `button`. |
| `icono` | `node` | No | Icono opcional a la izquierda. |
| `textoAlternativoIcono` | `string` | No | Nombre accesible cuando el botón solo tiene icono. |
| `anchoCompleto` | `boolean` | No | ocupa todo el ancho disponible. |

Comportamiento: variante `primario` en rojo de la marca con texto blanco (contraste AA);
`secundario` con borde; `fantasma` sin borde; `peligro` para acciones destructivas. Todos los
tipos son operable con teclado y muestran el foco visible.

### `Campo`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `etiqueta` | `string` | Sí | Etiqueta visible y asociada al control. |
| `tipo` | `string` | No | Tipo del control (`text`, `number`, `date`, `password`, `select`, `textarea`). |
| `valor` | `string` / `number` | No | Valor actual. |
| `alCambiar` | `function` | No | Callback con el nuevo valor. |
| `error` | `string` | No | Mensaje de error; se muestra junto al campo. |
| `ayuda` | `string` | No | Texto de ayuda bajo el campo. |
| `opciones` | `array` | No | Opciones para `select` (`{ valor, texto }`). |
| `placeholder` | `string` | No | Texto de ayuda dentro del control. |
| `deshabilitado` | `boolean` | No | Estado deshabilitado. |
| `requerido` | `boolean` | No | Marca de campo obligatorio. |

Comportamiento: la etiqueta se asocia al control (`id` generado), el error se anuncia junto al
campo y la ayuda se relaciona con el control. No valida reglas de negocio: solo muestra el error
que la pantalla le entrega.

### `Chip`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `texto` | `string` | Sí | Texto del chip. |
| `tono` | `'neutro' \| 'exito' \| 'error' \| 'alerta' \| 'acento'` | No | Tono semántico; por defecto `neutro`. |

Comportamiento: representa estados (activa, vencida, suspendida, cancelada, autorizado,
rechazado, roles). El mismo lenguaje visual se usa en todas las pantallas (FR-036).

### `Aviso`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `tipo` | `'error' \| 'exito' \| 'info'` | Sí | Variante del aviso. |
| `mensaje` | `string` | Sí | Texto comprensible para el usuario. |
| `alReintentar` | `function` | No | Si se indica, muestra el botón de reintento. |
| `children` | `node` | No | Contenido adicional. |

Comportamiento: muestra el aviso con el estilo del panel, sin datos técnicos internos, y
opcionalmente un botón de reintento construido con `Boton` (FR-034).

### `Cargando`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `mensaje` | `string` | No | Texto informativo; por defecto "Cargando…". |
| `alto` | `'compacto' \| 'medio' \| 'alto'` | No | Altura del bloque; por defecto `medio`. |

Comportamiento: indicador visual con el estilo del panel, con texto visible y rol `status`.

### `SinResultados`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `mensaje` | `string` | No | Texto del estado vacío; por defecto "No hay resultados para mostrar". |
| `descripcion` | `string` | No | Texto adicional o acción sugerida. |
| `children` | `node` | No | Acción opcional (por ejemplo, limpiar filtros). |

Comportamiento: representa el resultado sin datos; nunca se usa para representar un error
(FR-033).

### `Tabla`

| Prop | Tipo | Obligatoria | Descripción |
|---|---|---|---|
| `columnas` | `array` | Sí | Definición de columnas (`{ clave, etiqueta, ancho }`). |
| `filas` | `array` | Sí | Filas a mostrar. |
| `claveFila` | `function` | No | Función que devuelve la clave única de una fila. |
| `renderCelda` | `function` | No | Callback `(fila, columna)` para personalizar la celda. |
| `vacio` | `string` | No | Mensaje del estado vacío; por defecto el de `SinResultados`. |
| `cargando` | `boolean` | No | Muestra `Cargando` mientras se consulta. |
| `children` | `node` | No | Contenido bajo la tabla (paginación, por ejemplo). |

Comportamiento: contenedor con desplazamiento interno, cabecera fija, resalte de fila al pasar el
cursor y celda de acciones al final. Si `cargando` es verdadero muestra `Cargando`; si no hay
filas y no está cargando, muestra `SinResultados` (FR-017, FR-032, FR-033).

## Contrato de navegación (transversal)

- La definición de secciones y su condición de visibilidad por rol reside en un único módulo de
  configuración del frontend y es copiada literalmente del enrutado actual (FR-011).
- Ocultar una sección en el menú no constituye una medida de seguridad: el backend sigue
  validando cada operación (Principio V).
- El cierre de sesión está disponible en la barra superior de todas las pantallas
  autenticadas (FR-013).

## Contrato de estilos (transversal)

- Todos los tokens y clases del panel viven en `frontend/src/styles/tema.css`.
- Las clases nuevas llevan prefijo `panel-` para poder distinguirlas de las clases heredadas que
  se eliminan al cierre del sprint.
- Los archivos `estilos.css`, `Clientes.css`, `Usuarios.css`, `Rutinas.css`, `MiCuenta.css`,
  `PuntoAcceso.css` e `Inicio.css` se eliminan cuando ninguna pantalla los importe (FR-050).
