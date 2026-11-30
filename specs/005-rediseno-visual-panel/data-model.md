# Modelo de datos: Sprint 5 - Rediseño visual profesional del panel

**Fecha**: 2026-11-29 | **Plan**: [plan.md](./plan.md) | **Especificación**: [spec.md](./spec.md)

## 1. Ausencia de cambios en los datos

Este sprint **no introduce entidades de negocio nuevas, ni tablas nuevas, ni campos nuevos, ni
cambios en los contratos de la API REST**. La base de datos MySQL y el backend permanecen
intactos (Principio II y IV de la constitución; FR-042, FR-043 y FR-044).

El modelo que sigue describe **entidades de interfaz** y **el uso de los datos existentes**,
que es lo que el rediseño puede afectar.

## 2. Entidades de interfaz

### 2.1 Token de diseño

- **Qué representa**: un valor único de estilo que define la apariencia del panel.
- **Atributos**: nombre de la variable, categoría, valor y uso.
- **Categorías**: color (fondo, superficie, texto, acento, estados), tipografía (familia, escala),
  espaciado (escala de 4/8/16/24/32 px), bordes (ancho, color), radios y sombras.
- **Relaciones**: los componentes base y las pantallas solo consumen tokens; ningún componente
  escribe valores literales de estilo (FR-001, FR-002, FR-007).
- **Validación**: todo token declarado en el tema debe tener al menos un consumidor; los tokens
  sin uso se eliminan (FR-050).

### 2.2 Componente base

- **Qué representa**: una pieza de interfaz reutilizable del panel.
- **Atributos**: nombre, tipo de control, props admitidas y estados que puede representar.
- **Catálogo**: `Layout`, `BarraLateral`, `BarraSuperior`, `Boton`, `Tabla`, `Campo`, `Chip`,
  `Aviso`, `Cargando`, `SinResultados`.
- **Relaciones**: un componente base se compone de tokens y, opcionalmente, de otros componentes
  base (por ejemplo, `Aviso` usa `Boton` para la acción de reintento).
- **Validación**: un componente base no consulta datos, no valida reglas de negocio y no conoce
  roles ni permisos.

### 2.3 Sección de navegación

- **Qué representa**: una entrada del menú lateral.
- **Atributos**: ruta, nombre, descripción, icono y condición de visibilidad por rol.
- **Relaciones**: una sección apunta a una pantalla; los grupos de secciones se muestran solo si
  contienen alguna sección visible para el rol activo.
- **Validación**: la condición de visibilidad debe ser idéntica a la que ya existe en el
  enrutado actual; el backend sigue siendo la autoridad de autorización (FR-011, Principio V).

### 2.4 Pantalla del panel

- **Qué representa**: una vista autenticada migrada al sistema de diseño.
- **Atributos**: identificador, sección de navegación asociada, conjunto de datos que consume y
  estados de interfaz que presenta.
- **Catálogo**: Inicio (Dashboard), Usuarios, Personal, Clientes, ClienteDetalle, Membresías,
  TiposMembresia, Pagos, PuntoAcceso, Accesos, Entrenadores, Rutinas, MiCuenta y Reportes.
- **Relaciones**: cada pantalla vive dentro de un `Layout`, usa componentes base y conserva sus
  llamadas a la API actuales.
- **Validación**: una pantalla no modifica datos, reglas ni permisos; solo su presentación
  (FR-031, FR-042 a FR-045).

### 2.5 Indicador del panel

- **Qué representa**: un dato resumido que se presenta como tarjeta con valor y, cuando existe,
  su tendencia.
- **Atributos**: etiqueta, valor, sufijo y tendencia (al alza, a la baja o sin dato).
- **Relaciones**: se construye a partir de los indicadores que el panel ya recibe; no requiere
  consultas nuevas (FR-016).
- **Validación**: sin datos, la tarjeta muestra el cero con su etiqueta, como hoy.

### 2.6 Estado de interfaz

- **Qué representa**: la situación de una pantalla en un momento dado.
- **Valores**: cargando, con resultados, sin resultados y con error.
- **Relaciones**: cada pantalla que consulta información presenta al menos los estados de
  cargando, sin resultados y error (FR-032 a FR-034).
- **Validación**: el estado con error muestra un aviso comprensible, sin detalles técnicos, y
  ofrece reintentar.

## 3. Datos existentes reutilizados (sin cambios)

| Fuente de datos | Contenido | Consumido por | Cambio en este sprint |
|---|---|---|---|
| API REST de clientes | Listado, búsqueda, ficha | Clientes, ClienteDetalle | Ninguno |
| API REST de membresías y tipos | Listados, estados y vigencias | Membresías, TiposMembresia | Ninguno |
| API REST de pagos y adeudos | Pagos, ingresos, saldos | Pagos, MiCuenta | Ninguno |
| API REST de usuarios y roles | Cuentas y roles | Usuarios, BarraSuperior | Ninguno |
| API REST de personal y entrenadores | Carga y disponibilidad | Personal, Entrenadores | Ninguno |
| API REST de rutinas, objetivos y progresos | Rutinas y seguimiento | Rutinas, ClienteDetalle | Ninguno |
| API REST de accesos | Historial de entradas | Accesos, PuntoAcceso | Ninguno |
| API REST de dashboard | Indicadores agregados | Inicio | Ninguno |
| API REST de reportes | Reportes filtrados, paginados y exportables | Reportes | Ninguno |
| Sesión local (token JWT y usuario) | Identidad y rol | Layout, BarraLateral, BarraSuperior | Ninguno |

## 4. Reglas de validación derivadas de los requisitos

- **VR-01**: ningún componente de presentación realiza validación de negocio; la validación
  vigente en backend se mantiene como única autoridad (FR-045).
- **VR-02**: la interfaz no puede ocultar datos por permisos: si el backend rechaza una
  operación, el frontend solo presenta el aviso de error (Principio V).
- **VR-03**: todo estado de error mostrado al usuario no puede incluir la traza, el código
  interno ni el detalle de la excepción (FR-034, Principio IX).
- **VR-04**: los valores mostrados en tendencia, indicadores y gráficas provienen de los datos
  ya entregados por el backend; el panel no calcula métricas nuevas (FR-016).
- **VR-05**: el diseño no altera los datos exportados a archivo: la exportación sigue reflejando
  exactamente el conjunto filtrado que se muestra en pantalla (FR-030, RN-29).

## 5. Transiciones de estado

```text
Petición en curso  ──►  Cargando
Petición con datos ──►  Con resultados
Petición sin datos ──►  Sin resultados
Petición fallida  ──►  Aviso de error ──(reintentar)──►  Cargando

Petición en curso  ──►  Aviso de error   (fallo de red o del servidor)
```

Las transiciones dependen solo del resultado de la llamada ya existente en el cliente HTTP; no se
introduce estado nuevo en la capa de datos ni se altera el manejo de errores del backend.

## 6. Lo que este documento NO define

* Esquema de base de datos: no hay cambios (Principio IV).
* Nuevos endpoints, códigos de respuesta o contratos: no hay cambios (FR-043).
* Nuevos campos en las respuestas del backend: no hay cambios (FR-044).
