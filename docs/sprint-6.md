<!--
Plantilla de insumo para /speckit.specify.
NO lo pongas dentro de specs/ (esa carpeta la genera Spec Kit).
Guárdalo como docs/sprint-6.md
-->

# Insumo de especificación - Sprint 6: Privacidad y protección de datos personales

> **Referencias obligatorias para el agente:**
>
> * Contexto maestro: `docs/project-context.md`
> * Constitución: `docs/reglas.md` (y `.specify/memory/constitution.md`)
> * Sprints anteriores: `docs/sprint-1.md` a `docs/sprint-5.md`
> * Este documento describe únicamente el alcance de este sprint.

> **Nota de alcance (borrador para validar con el equipo):** la constitución vigente (v1.3.0) establece cinco sprints. Este Sprint 6 agrega **cumplimiento y transparencia sobre datos personales**, no funcionalidades del gimnasio, y solo es válido si el equipo o el profesor lo autorizan. En ese caso `docs/reglas.md` y `docs/project-context.md` deben actualizarse (número de sprints y versión de la constitución), igual que se hizo con los Sprints 4 y 5.
>
> **Nota legal:** el texto del aviso de privacidad es una **propuesta base** para un proyecto académico. Antes de usar el sistema con personas reales debe revisarlo el responsable del tratamiento o un asesor legal, y adecuarlo a la ley mexicana vigente de protección de datos personales en posesión de particulares (LFPDPPP) y su normativa.

## 1. Contexto del sprint

GymAccess guarda datos personales de clientes y personal: nombre, correo, teléfono, pagos, historial de accesos, rutinas y progresos. Además, el acceso facial procesa **rostros y descriptores faciales**, que son **datos biométricos**, considerados sensibles. Hoy el sistema funciona y está desplegado, pero **no informa al usuario cómo se tratan esos datos ni recaba su consentimiento**.

Este sprint agrega el aviso de privacidad, el consentimiento para el uso de datos biométricos y las herramientas básicas para que el titular ejerza sus derechos.

**Prerrequisito:** el Sprint 5 está integrado en `main`, la suite del backend pasa completa (297/297) y el sistema está desplegado.

La arquitectura se mantiene: `frontend/` (React + Vite), `backend/` (Node.js + Express, ES Modules) y `database/` (MySQL).

## 2. Objetivo

Que GymAccess muestre en todo momento un **aviso de privacidad accesible**, pida **consentimiento expreso** antes de registrar el rostro de un cliente y permita atender las solicitudes de **acceso, rectificación, cancelación y oposición (ARCO)**, con evidencia verificable de que el consentimiento se otorgó.

## 3. Alcance por fases (para decidir prioridad)

| Fase | Contenido | Toca |
|---|---|---|
| **A. Mínima (obligatoria)** | Página de aviso de privacidad y pie de página con enlace en todo el sistema | Solo `frontend/` |
| **B. Consentimiento** | Casilla de consentimiento antes de registrar el rostro, con registro de fecha y versión del aviso | `frontend/` + `backend/` + `database/` (migración nueva) |
| **C. Derechos ARCO** | Exportar los datos de un cliente y eliminar/anonimizar sus datos y rostro | `frontend/` + `backend/` |

> **Recomendación para llegar a tiempo:** entregar la **Fase A** primero (es solo frontend y no arriesga nada), y las Fases B y C solo si queda tiempo. La Fase A por sí sola ya cumple con "agregar el aviso de privacidad en la parte de abajo de la aplicación".

## 4. Historias de usuario del sprint

### US-S6-01 — Aviso de privacidad
Como usuario o cliente, quiero consultar el aviso de privacidad del sistema, para saber qué datos se recaban, para qué se usan y cómo ejercer mis derechos.

### US-S6-02 — Pie de página con aviso de privacidad
Como usuario, quiero ver en la parte inferior de todas las pantallas un pie de página con el enlace "Aviso de privacidad", para consultarlo en cualquier momento.

### US-S6-03 — Consentimiento para datos biométricos
Como recepcionista, quiero que el sistema me exija confirmar que el cliente aceptó el uso de su rostro antes de registrarlo, para cumplir con el consentimiento expreso que requieren los datos sensibles.

### US-S6-04 — Evidencia del consentimiento
Como administrador, quiero que quede registrado cuándo, quién y bajo qué versión del aviso se otorgó el consentimiento de cada cliente, para poder comprobarlo.

### US-S6-05 — Derechos ARCO: acceso
Como administrador, quiero exportar los datos personales de un cliente en un archivo, para responder a una solicitud de acceso.

### US-S6-06 — Derechos ARCO: cancelación
Como administrador, quiero eliminar o anonimizar los datos de un cliente, incluido su rostro, para responder a una solicitud de cancelación sin romper el historial financiero.

### US-S6-07 — Calidad y cierre
Como equipo, queremos comprobar que nada se rompió y documentar la privacidad del sistema, para entregar evidencia de calidad.

## 5. Contenido del aviso de privacidad (propuesta base)

El aviso debe contener, en lenguaje claro:

1. **Responsable:** nombre del gimnasio / institución y domicilio. *(Dato a completar por el equipo.)*
2. **Datos personales que se recaban:** identificación y contacto; datos de membresía y pagos; historial de accesos; datos de entrenamiento (rutinas, objetivos, progreso físico); y **datos biométricos** (imagen del rostro y descriptor facial).
3. **Datos sensibles:** el rostro y los datos de progreso físico se tratan como sensibles y requieren **consentimiento expreso**.
4. **Finalidades primarias:** control de acceso al gimnasio, gestión de membresías y pagos, seguimiento del entrenamiento, y seguridad de las instalaciones.
5. **Finalidades secundarias:** ninguna por defecto. Si se agregan, debe haber forma de negarse.
6. **Transferencias:** indicar que no se comparten con terceros, salvo obligación legal. *(Validar con el equipo.)*
7. **Derechos ARCO:** cómo solicitar acceso, rectificación, cancelación u oposición, y a qué medio de contacto.
8. **Revocación del consentimiento** y limitación del uso.
9. **Conservación:** por cuánto tiempo se guardan los datos. *(Dato a completar por el equipo.)*
10. **Cambios al aviso:** cómo se informará y la **fecha de última actualización** y **versión** del aviso.

## 6. Flujo demostrable al cierre del sprint

1. Abrir el sistema y ver el pie de página con "Aviso de privacidad" en todas las pantallas.
2. Abrir el aviso y leerlo completo (contiene los 10 puntos del apartado 5).
3. Intentar registrar el rostro de un cliente **sin** marcar el consentimiento y comprobar que el sistema lo impide.
4. Marcar el consentimiento y registrar el rostro; verificar que quedó guardado con fecha y versión del aviso.
5. Exportar los datos de un cliente (Fase C).
6. Eliminar o anonimizar a un cliente y comprobar que su rostro desaparece y que los reportes de pagos siguen cuadrando.

## 7. Alcance técnico del sprint

| Área | Qué se hace |
|---|---|
| `frontend/src/pages/` | Nueva pantalla `AvisoPrivacidad` (ruta pública `/privacidad`, accesible sin iniciar sesión). |
| `frontend/src/components/` | Componente `PiePagina` con el enlace al aviso, incluido en el `Layout` del panel. |
| `frontend/src/App.jsx` | Ruta `/privacidad` fuera del área protegida. |
| `frontend/src/pages/` (registro facial) | Casilla de consentimiento obligatoria antes de capturar el rostro (Fase B). |
| `database/migraciones/` | Migración nueva (Fase B): campos de consentimiento (fecha, versión del aviso, quién lo registró) asociados al cliente o a su rostro. **No se modifican migraciones existentes.** |
| `backend/` | Validar el consentimiento al registrar un rostro y registrarlo en auditoría (Fase B). Endpoints de exportación y cancelación/anonimización (Fase C). |
| Pruebas | Pruebas nuevas para cada regla de negocio nueva; las 297 existentes siguen en verde. |

## 8. Criterios de aceptación

### 8.1 Aviso y pie de página (Fase A)
* Existe la ruta pública `/privacidad` con el aviso completo.
* El pie de página con el enlace "Aviso de privacidad" aparece en **todas** las pantallas del panel.
* El aviso muestra la **versión** y la **fecha de última actualización**.
* La ruta `/privacidad` es accesible **sin iniciar sesión**.
* El diseño sigue el sistema de diseño del Sprint 5 (tema claro, acento rojo, tokens de `tema.css`).
* Es legible y utilizable con teclado y en anchos de 360, 768 y 1280 px.

### 8.2 Login
* **Decisión pendiente para `/speckit.clarify`:** el login (portada) se mantuvo sin cambios en el Sprint 5. Agregar el enlace al aviso ahí es lo ideal, pero modifica la portada. Opción recomendada: **solo un enlace discreto de texto al pie del formulario, sin tocar el diseño ni las animaciones**.

### 8.3 Consentimiento (Fase B)
* No se puede registrar un rostro sin marcar el consentimiento (validación en **frontend y backend**).
* Se guarda quién registró el consentimiento, cuándo y con qué versión del aviso.
* El registro del consentimiento aparece en la auditoría.
* Los rostros ya registrados antes de este sprint quedan marcados como **"consentimiento pendiente"**, sin borrarse.

### 8.4 Derechos ARCO (Fase C)
* El administrador puede exportar los datos de un cliente (JSON o CSV).
* El administrador puede anonimizar a un cliente: se eliminan nombre, contacto y rostro; se conservan los pagos y accesos de forma anónima para que los reportes sigan cuadrando.
* Toda exportación y anonimización queda en la auditoría.
* Solo el rol administrador puede hacerlo.

### 8.5 Sin regresiones
* La suite del backend sigue pasando completa (297 pruebas previas + las nuevas).
* El reconocimiento facial, los pagos y los reportes funcionan igual que antes.
* No se modifican migraciones existentes ni rutas de API existentes.

## 9. Fuera de alcance

* Asesoría legal o validación jurídica del aviso.
* Cifrado en reposo de la base de datos (queda como mejora futura).
* Gestión de cookies o analítica (el sistema no usa).
* Traducción a otros idiomas.
* Cambios en el diseño o las animaciones de la portada.

## 10. Decisiones pendientes para `/speckit.clarify`

1. ¿Se hacen solo la **Fase A** o también B y C? *(recomendación: A segura; B si hay tiempo; C como trabajo futuro.)*
2. ¿El login lleva el enlace al aviso como texto discreto? *(recomendación: sí, sin tocar su diseño.)*
3. ¿Quién es el responsable que aparece en el aviso y cuál es el medio de contacto ARCO?
4. ¿Por cuánto tiempo se conservan los datos de clientes inactivos?
5. ¿El consentimiento se guarda en `clientes` o en `rostros`?
6. ¿La anonimización es borrado lógico o físico?

## 11. Restricciones técnicas heredadas

* React 18 + Vite 5 + React Router 6, JavaScript.
* Backend Node.js + Express con ES Modules, MySQL 8.
* No agregar dependencias pesadas sin justificarlo.
* El frontend se comunica con el backend solo mediante la API REST existente.
* Migraciones **nuevas**, nunca editar las existentes.
* No registrar contraseñas, descriptores faciales ni imágenes en logs.
* Commits pequeños, en una rama `sprint-6-privacidad`, con Pull Request al terminar.

## 12. Entregables esperados

* Aviso de privacidad publicado en `/privacidad` y también en `docs/aviso-privacidad.md`.
* Pie de página en todas las pantallas.
* (Fase B) Consentimiento con evidencia en base de datos y auditoría.
* (Fase C) Exportación y anonimización de datos.
* Informe de calidad del sprint y registro de la suite de pruebas.
* `docs/reglas.md` y `docs/project-context.md` actualizados.

## 13. Criterios de cierre del sprint

* Historias US-S6-01 y US-S6-02 en estado Listo en Jira (mínimo).
* US-S6-03 a US-S6-06 en Listo si se incluyen las Fases B y C.
* Suite completa en verde.
* Pull Request revisado e integrado en `main`.
* Despliegue en Railway actualizado y verificado.
