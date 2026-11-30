# Modelo de datos: Sprint 6 - Aviso de privacidad y pie de página (Fase A)

**Fecha**: 2026-11-30 | **Plan**: [plan.md](./plan.md) | **Especificación**: [spec.md](./spec.md)

## 1. Ausencia de cambios en los datos

Este sprint **no introduce entidades de negocio nuevas, ni tablas nuevas, ni campos nuevos, ni
cambios en los contratos de la API REST**. La base de datos MySQL y el backend permanecen
intactos (Principio II y IV de la constitución; FR-033, FR-034).

El modelo que sigue describe **entidades de contenido** y **el uso de los datos existentes**, que
es lo que esta entrega puede afectar.

## 2. Entidades de contenido

### 2.1 Apartado del aviso

- **Qué representa**: una sección temática del aviso de privacidad.
- **Atributos**: `id` (identificador estable y único dentro del aviso), `titulo` (encabezado
  visible) y `parrafos` (lista de textos planos).
- **Catálogo**: exactamente diez apartados, en el orden de `docs/sprint-6.md` §5:
  1. `responsable` — Identidad del responsable del tratamiento.
  2. `datos-recabados` — Datos personales que se recaban.
  3. `datos-sensibles` — Datos sensibles y consentimiento expreso.
  4. `finalidades-primarias` — Finalidades primarias del tratamiento.
  5. `finalidades-secundarias` — Finalidades secundarias (ninguna por defecto).
  6. `transferencias` — Transferencias a terceros (ninguna, salvo obligación legal).
  7. `derechos-arco` — Derechos de acceso, rectificación, cancelación y oposición.
  8. `revocacion` — Revocación del consentimiento y limitación del uso.
  9. `conservacion` — Conservación de los datos.
  10. `cambios` — Cambios al aviso.
- **Relaciones**: un aviso contiene diez apartados; cada apartado puede contener marcadores de
  dato pendiente (2.4) en sus párrafos.
- **Validación**: los `id` son únicos y no vacíos; la lista tiene exactamente diez entradas; cada
  apartado tiene al menos un párrafo (FR-002, SC-003).

### 2.2 Encabezado del aviso

- **Qué representa**: los metadatos del documento publicado.
- **Atributos**: `titulo` ("Aviso de privacidad"), `version` ("1.0") y `fechaActualizacion`
  ("2026-11-30").
- **Relaciones**: identifica la edición vigente del aviso y se muestra en la página (FR-013) y
  en el documento de `docs/` (FR-031).
- **Validación**: la versión y la fecha son valores literales, no calculados; el documento de
  `docs/` DEBE coincidir con ellos (SC-005, SC-009).

### 2.3 Aviso de privacidad

- **Qué representa**: el documento normativo completo, publicado en la ruta `/privacidad`.
- **Atributos**: encabezado (2.2) y lista de apartados (2.1).
- **Relaciones**: se presenta en la página `AvisoPrivacidad`; se referencia desde el pie de
  página (2.5) y desde el enlace de la portada (2.6); su copia textual vive en
  `docs/aviso-privacidad.md`.
- **Validación**: el contenido publicado y el documento de `docs/` deben coincidir en su 100 %
  (SC-009), incluidos los marcadores de dato pendiente.

### 2.4 Marcador de dato pendiente

- **Qué representa**: un dato que el equipo debe definir y que aún no tiene valor.
- **Atributos**: la cadena visible completa, del tipo `[COMPLETAR: responsable]`.
- **Catálogo de esta entrega**: `[COMPLETAR: responsable]`, `[COMPLETAR: domicilio]`,
  `[COMPLETAR: medio de contacto ARCO]` y `[COMPLETAR: plazo de conservación]`.
- **Relaciones**: aparece dentro del texto de un apartado; se usa en la página publicada y se
  repite idéntico en el documento de `docs/`.
- **Validación**: es texto plano visible, no se oculta ni se estiliza de forma que lo disimule;
  ningún dato marcado se presenta como confirmado (FR-003, FR-009, FR-011, SC-006).

### 2.5 Pie de página

- **Qué representa**: el bloque común de cierre de todas las pantallas autenticadas del panel.
- **Atributos**: un único enlace con el texto visible "Aviso de privacidad" y la ruta destino
  `/privacidad`.
- **Relaciones**: se monta dentro de `Layout`, por lo que toda pantalla del panel lo hereda
  (2.7); no depende del rol ni del contenido de la pantalla.
- **Validación**: el texto visible es exactamente "Aviso de privacidad" (FR-022); el enlace es
  alcanzable y activable solo con teclado, con el foco visible (FR-024).

### 2.6 Enlace de la portada

- **Qué representa**: el enlace de texto discreto en la portada de inicio de sesión.
- **Atributos**: texto visible "Aviso de privacidad", destino `/privacidad`, ubicación debajo del
  formulario.
- **Relaciones**: comparte el destino con el pie de página, pero no comparte su ubicación ni su
  estilo: la portada tiene su propia paleta y sus propias animaciones.
- **Validación**: no altera el diseño, el contenido ni las animaciones de la portada (FR-028,
  FR-029, SC-015).

### 2.7 Pantalla del panel

- **Qué representa**: una vista autenticada, sin cambios respecto al Sprint 5.
- **Atributos**: identificador, sección de navegación, datos que consume y permisos del rol.
- **Relaciones**: toda pantalla del panel se renderiza dentro de `Layout`, que monta el pie de
  página (2.5); por eso la cobertura del pie es completa y automática (FR-016, FR-017).
- **Validación**: ninguna pantalla cambia sus acciones, sus datos ni sus permisos; solo se les
  añade el pie de página (FR-039, SC-012).

## 3. Datos existentes que se leen

El aviso **no consulta la API REST**. La página es contenido estático versionado en el
repositorio, y su lectura de datos se limita a lo que ya existe en el frontend:

| Dato existente | Dónde vive | Uso en esta entrega |
|---|---|---|
| Token de sesión (JWT) | `localStorage`, vía `AuthContext` | Permite que un usuario autenticado vuelva al panel tras leer el aviso. La ruta pública no lo requiere. |
| Token de diseño | `frontend/src/styles/tema.css` | Define el aspecto del aviso y del pie de página. |
| Secciones de navegación | `frontend/src/config/navegacion.js` | No se modifica: el aviso no es una sección del menú lateral, es un destino enlazado desde el pie. |

## 4. Reglas de integridad

- La versión y la fecha de última actualización son literales únicos: aparecen en la página y en
  el documento de `docs/`, y ambos valores deben coincidir (FR-031, SC-005).
- Los marcadores `[COMPLETAR: ...]` se conservan literalmente entre la página y el documento
  (SC-009).
- El backend sigue siendo la autoridad de permisos: el pie de página es visible para todos los
  roles y no replica ni amplía ninguna regla de autorización (Principio V, FR-019).
- Ninguna entidad de este documento se persiste: no hay tablas, migraciones ni seeds (Principio
  IV, FR-034).
