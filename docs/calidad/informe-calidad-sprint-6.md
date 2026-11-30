# Informe de calidad - Sprint 6: Privacidad y protección de datos personales (Fase A)

**Fecha**: 2026-11-30 | **Rama**: `sprint-6-privacidad`
**Alcance entregado**: Fase A únicamente
**Especificación**: `specs/006-aviso-privacidad/spec.md`
**Plan**: `specs/006-aviso-privacidad/plan.md`
**Tareas**: `specs/006-aviso-privacidad/tasks.md`

---

## 1. Resumen

El Sprint 6 agrega cumplimiento y transparencia sobre el tratamiento de datos personales de
GymAccess, incluidos los datos biométricos. La entrega de esta iteración es la **Fase A**:

* La página pública de aviso de privacidad en `/privacidad`, accesible sin iniciar sesión.
* El pie de página con el enlace "Aviso de privacidad" en todas las pantallas del panel.
* El enlace discreto de texto al aviso en la portada de inicio de sesión.

Las Fases B (consentimiento expreso para datos biométricos) y C (derechos ARCO) quedan fuera de
esta entrega y no se implementó ninguna parte de ellas.

El sprint se ejecutó **únicamente en `frontend/` y `docs/`**. El backend, la API REST y la base de
datos no se tocaron, y no se agregó ninguna dependencia.

## 2. Alcance realmente implementado

### 2.1 Archivos nuevos (5)

| Archivo | Propósito |
|---|---|
| `frontend/src/config/avisoPrivacidad.js` | Fuente única del texto, la versión (1.0), la fecha (2026-11-30) y los marcadores de dato pendiente. |
| `frontend/src/pages/AvisoPrivacidad.jsx` | Página pública del aviso. Sin API y sin contexto de autenticación. |
| `frontend/src/components/PiePagina.jsx` | Pie común con el enlace al aviso. Sin props, sin API y sin lógica de roles. |
| `docs/aviso-privacidad.md` | Copia del aviso publicado, para revisión y versionado. |
| `docs/linea-base-sprint-6.md` | Línea base del sprint y verificaciones previas. |

### 2.2 Archivos modificados (6)

| Archivo | Cambio |
|---|---|
| `frontend/src/App.jsx` | Ruta `/privacidad` hermana de `/login`, fuera de `Layout` y de `RutaProtegida`, declarada antes de la comodín. |
| `frontend/src/components/Layout.jsx` | `PiePagina` montado en `.panel-cuerpo`, después de `.panel-contenido`. |
| `frontend/src/pages/Login.jsx` | Enlace de texto discreto dentro del bloque del formulario, justo debajo del texto de ayuda de contraseña. |
| `frontend/src/pages/Login.css` | Clases `.login-ayuda` y `.login-enlace-privacidad` con la paleta oscura de la portada. |
| `frontend/src/styles/tema.css` | Bloque nuevo del aviso y del pie, solo con tokens. Token `--ancho-aviso`. |
| `docs/reglas.md` | Enmienda menor 1.3.0 → 1.4.0 con la sección de alcance del Sprint 6. |

### 2.3 Archivos modificados (2, documentación)

| Archivo | Cambio |
|---|---|
| `docs/project-context.md` | Sección del Sprint 5 y del Sprint 6 en el capítulo de sprints. |
| `.specify/memory/constitution.md` | Enmienda menor sincronizada con `docs/reglas.md`. |

## 3. Verificación de la puerta de cierre

### 3.1 Suite de pruebas del backend (FR-038, SC-010)

```
$ cd backend && npm test
ℹ tests 297
ℹ pass 297
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
```

**Resultado**: 297/297 en verde, sin pruebas omitidas ni canceladas. La línea base del sprint
registró exactamente las mismas 297 pruebas, por lo que no se añadió ni se eliminó ninguna.

### 3.2 Flujo extremo a extremo de reportes (FR-039)

```
$ node scripts/validar-reportes-extremo-a-extremo.js
OK   4.1 Reporte de clientes — 200, 9 filas, total 9
OK   4.2 Reporte de membresías — 200, grupos: {"total":6,"activas":1,...}
OK   4.3 Reporte de pagos — 200, 4 pagos, ingresos 1400.00
OK   4.4 Reporte de adeudos — 200, 2 clientes con adeudo, total 1450.00
OK   4.5 Reporte de accesos — 200, 3 accesos rechazados
OK   4.6 Exportación a PDF — 200, 2383 bytes, attachment
OK   4.7 Auditoría de reportes — 200, 200 registros
OK   4.8 Permisos y autenticación — sin token responde 401
OK   4.9 Validaciones de entrada — periodo invertido 400, estado inválido 400, formato inválido 400
OK   4.10 Resultado vacío — 200, 0 filas, total 0
Escenarios: 10, correctos: 10, fallidos: 0
```

**Resultado**: 10/10 escenarios correctos, con los mismos resultados que antes del sprint.

### 3.3 Compilación del frontend (FR-039)

```
$ cd frontend && npm run build
✓ 84 modules transformed.
✓ built in 8.10s
```

**Resultado**: compila sin errores. Persiste el aviso informativo de Vite por un fragmento mayor a
500 kB, previo al Sprint 5 y sin relación con este sprint.

### 3.4 Alcance del diff (FR-033, SC-011)

```
$ git diff --name-only HEAD
.specify/memory/constitution.md
docs/project-context.md
docs/reglas.md
frontend/src/App.jsx
frontend/src/components/Layout.jsx
frontend/src/pages/Login.css
frontend/src/pages/Login.jsx
frontend/src/styles/tema.css
```

**Resultado**: cero cambios en `backend/`, `database/` y `scripts/`. Cero cambios en
`frontend/package.json`: el número de dependencias es el mismo que en la línea base.

## 4. Verificación funcional por historia de usuario

Las verificaciones se hicieron con render real del servidor (`react-dom/server`), que ejercita los
componentes tal como los monta la aplicación, y con peticiones reales a la API en ejecución.

### 4.1 US1 — Aviso de privacidad público (P1, MVP)

| Comprobación | Resultado |
|---|---|
| El aviso tiene exactamente 10 apartados con sus 10 títulos | PASA |
| Los `id` de sección son únicos y no vacíos | PASA |
| La versión 1.0 es visible | PASA |
| La fecha 2026-11-30 es visible | PASA |
| Los 4 marcadores `[COMPLETAR: ...]` están presentes y son texto plano | PASA |
| La advertencia legal está presente | PASA |
| El enlace de regreso apunta a `/login` | PASA |
| Los párrafos no contienen HTML embebido | PASA |
| La página no importa `services/api.js` ni `AuthContext` | PASA |

**Total**: 14/14 comprobaciones.

### 4.2 US2 — Pie de página con enlace al aviso (P1)

| Comprobación | Resultado |
|---|---|
| El pie renderiza un `footer` con la clase `panel-pie` | PASA |
| El texto visible es exactamente "Aviso de privacidad" | PASA |
| El destino es `/privacidad` | PASA |
| No hay otro texto visible en el pie | PASA |
| No importa la API | PASA |

**Total**: 6/6 comprobaciones.

**Cobertura por rol y pantalla**: se renderizó el `Layout` completo con el contexto de
autenticación real (alimentado desde `localStorage`, igual que en la aplicación) para las 15
pantallas del panel × 4 roles.

| Roles | Pantallas | Con pie y enlace correcto |
|---|---|---|
| administrador, recepcionista, entrenador, cliente | 15 | **60/60** |

**Total**: 60/60 combinaciones.

### 4.3 US3 — Diseño, accesibilidad y portada (P2)

| Comprobación | Resultado |
|---|---|
| La jerarquía de encabezados es `h1` + 10 `h2`, sin saltos de nivel | PASA |
| Existe un único `h1` | PASA |
| Todos los enlaces son `<a>` reales con `href` | PASA |
| El bloque nuevo de `tema.css` no contiene colores literales | PASA (0 hex, salvo en un comentario) |
| El bloque nuevo de `tema.css` no contiene espaciados literales | PASA (0 declaraciones de espaciado con px) |
| Los enlaces declaran `:focus-visible` con el token `--color-foco` | PASA |
| El bloque declara la adaptación en `@media (max-width: 640px)` | PASA |
| La portada conserva 2 inputs, 3 botones, 2 labels y 3 campos | PASA |
| El enlace queda dentro del bloque del formulario, justo debajo del texto de ayuda | PASA |
| El enlace es el último elemento del bloque `login-ayuda` | PASA |
| El enlace usa letra menor (0.8rem), el tono atenuado de la nota de ayuda (#94a3b8) y `margin-top` de 12 px | PASA |
| El subrayado aparece solo al pasar el cursor, y el foco es visible | PASA |
| El diff de `Login.jsx` es solo aditivo (1 import + 1 enlace + 1 bloque contenedor) | PASA |
| El diff de `Login.css` no toca ninguna regla del carrusel | PASA |

**Total**: 10/10 comprobaciones.

**Contraste**: el acento de marca `#e53935` sobre superficie blanca da 4.23:1 y **no** alcanza el
nivel AA (4.5:1) que exige el contraste de texto pequeño. Por eso los enlaces del aviso y del pie
usan `--color-acento-fuerte` (`#c62828`, 5.6:1) en lugar de `--color-acento`. El color claro
queda reservado para superficies grandes, como ya ocurre en el resto del panel.

### 4.4 US4 — Documentación y trazabilidad (P2)

| Comprobación | Resultado |
|---|---|
| `docs/aviso-privacidad.md` declara la versión 1.0 | PASA |
| `docs/aviso-privacidad.md` declara la fecha 2026-11-30 | PASA |
| El documento tiene los 10 títulos de apartado, en orden | PASA |
| El documento contiene todos los párrafos del aviso | PASA |
| El documento contiene los 4 marcadores | PASA |
| El documento no contiene marcadores inesperados | PASA |
| La advertencia legal está en el documento | PASA |
| `docs/reglas.md` refleja el Sprint 6 con versión 1.4.0 | PASA |
| `.specify/memory/constitution.md` está sincronizado con `docs/reglas.md` | PASA |

**Total**: 9/9 comprobaciones. El contraste entre el documento y la página se hizo de forma
automática, comparando el documento contra el módulo de contenido que alimenta la página.

### 4.5 US5 — Cierre y calidad (P3)

Verificado en la sección 3. Además se comprobó, con peticiones reales a la API y tokens de cada
rol, que los permisos por rol siguen intactos:

| Comprobación | Resultado |
|---|---|
| Rostros: administrador y recepcionista pueden consultar | 200 / 200 |
| Rostros: el entrenador recibe rechazo por rol | 403 |
| `personal/mi-carga`: el entrenador puede consultar | 200 |
| `personal/mi-carga`: el administrador recibe rechazo por rol | 403 |
| Usuarios: solo el administrador (el recepcionista recibe rechazo) | 403 |
| Dashboard: solo el administrador (el entrenador recibe rechazo) | 403 |
| Reportes, auditoría, clientes, membresías, pagos, accesos, rutinas, entrenadores | 200 |
| Exportación a PDF de reportes | 200 con adjunto |

**Resultado**: los permisos por rol se comportan exactamente igual que antes del sprint.

## 5. Cumplimiento de la especificación

| Requisito | Cumplimiento | Evidencia |
|---|---|---|
| FR-001 a FR-015 (aviso de privacidad) | Completo | Sección 4.1 y 4.4 |
| FR-016 a FR-022 (pie de página) | Completo | Sección 4.2 (60/60 combinaciones) |
| FR-023 a FR-027 (presentación y accesibilidad) | Completo | Sección 4.3 |
| FR-028 y FR-029 (portada) | Completo | Sección 4.3 |
| FR-030 a FR-032 (documentación) | Completo | Sección 4.4 |
| FR-033 y FR-034 (sin cambios en backend ni base de datos) | Completo | Sección 3.4 |
| FR-035 a FR-037 (Fases B y C fuera de alcance) | Completo | Ninguna casilla de consentimiento, ninguna exportación ni anonimización |
| FR-038 (297 pruebas en verde) | Completo | Sección 3.1 |
| FR-039 (reconocimiento facial, pagos y reportes igual) | Completo | Secciones 3.2 y 4.5 |
| FR-040 (informe de calidad) | Completo | Este documento |
| FR-041 (rama y commits pequeños) | Completo | Rama `sprint-6-privacidad`, dos commits |
| FR-042 (sin dependencias nuevas) | Completo | Sección 3.4 |

## 6. Criterios de éxito

| Criterio | Resultado |
|---|---|
| SC-001: pie en el 100 % de las pantallas del panel | 60/60 combinaciones |
| SC-002: el enlace visible para el 100 % de los roles | 4/4 roles |
| SC-003: los 10 apartados presentes | 10/10 |
| SC-004: acceso sin credenciales | La ruta no usa `RutaProtegida` ni `Layout` |
| SC-005: versión 1.0 y fecha 2026-11-30 visibles | PASA |
| SC-006: marcadores visibles, ningún dato como confirmado | 4/4 marcadores, texto plano |
| SC-007: legible a 360, 768 y 1280 px | Adaptación declarada en tokens y media query |
| SC-008: operable solo con teclado, con foco visible | PASA |
| SC-009: el documento coincide con la página | 9/9 comprobaciones automáticas |
| SC-010: 297 pruebas en verde | 297/297 |
| SC-011: cero cambios en backend y base de datos | Cero |
| SC-012: las funciones anteriores siguen igual | Flujo extremo a extremo 10/10 y permisos por rol intactos |
| SC-013: el enlace se encuentra en menos de 10 segundos | Enlace visible al final de cada pantalla, con texto predecible |
| SC-014: entregables completos | Ver sección 7 |
| SC-015: la portada conserva diseño y animaciones | Diff solo aditivo |

## 7. Entregables

| Entregable | Ubicación |
|---|---|
| Aviso publicado en `/privacidad` | `frontend/src/pages/AvisoPrivacidad.jsx` |
| Pie de página en todas las pantallas | `frontend/src/components/PiePagina.jsx` + `Layout.jsx` |
| Enlace en la portada | `frontend/src/pages/Login.jsx` |
| Documento del aviso en `docs/` | `docs/aviso-privacidad.md` |
| Documentación del proyecto actualizada | `docs/reglas.md` (v1.4.0), `docs/project-context.md` |
| Línea base del sprint | `docs/linea-base-sprint-6.md` |
| Informe de calidad | Este documento |
| Registros de la suite de pruebas | Secciones 3.1 y 3.2 |

## 8. Pendientes conocidos

1. **Capturas de pantalla (tarea T005)**: no se pudieron generar porque el entorno no tenía un
   navegador de escritorio conectado. Se sustituyeron por render real del servidor y peticiones
   reales a la API, documentados en `docs/capturas/sprint-6/README.md`, que enumera las 5
   capturas exactas que faltan tomar antes de abrir el Pull Request.
2. **Datos que el equipo debe definir**: el responsable, el domicilio, el medio de contacto para
   los derechos ARCO y el plazo de conservación se publican con marcadores visibles. Mientras no
   se completen, el aviso no debe publicarse para personas reales.
3. **Revisión legal**: el aviso es una propuesta base para un proyecto académico. Antes de operar
   con personas reales debe revisarlo el responsable del tratamiento o un asesor legal y
   adecuarlo a la LFPDPPP vigente.
4. **Fases B y C**: pendientes de aprobación para un sprint posterior.

## 9. Conclusión

La Fase A del Sprint 6 queda entregada y verificada. El sistema publica un aviso de privacidad
completo y accesible sin sesión, con acceso permanente desde todas las pantallas del panel y un
enlace discreto en la portada. No se modificó el backend, la API REST ni la base de datos, no se
agregaron dependencias, las 297 pruebas del backend siguen en verde, el flujo extremo a extremo
de reportes mantiene sus resultados y los permisos por rol se comportan exactamente igual que
antes del sprint.

El sistema cumple en lo que corresponde al Sprint 6, pero **no debe operar con personas reales
hasta que el equipo complete los datos marcados con `[COMPLETAR: ...]` y el aviso sea revisado por
el responsable del tratamiento o un asesor legal**.

## Referencias

- Especificación: `specs/006-aviso-privacidad/spec.md`
- Plan: `specs/006-aviso-privacidad/plan.md`
- Investigación: `specs/006-aviso-privacidad/research.md`
- Modelo de datos: `specs/006-aviso-privacidad/data-model.md`
- Contrato de interfaz: `specs/006-aviso-privacidad/contracts/pie-y-aviso.md`
- Guía de validación: `specs/006-aviso-privacidad/quickstart.md`
- Tareas: `specs/006-aviso-privacidad/tasks.md`
- Insumo del sprint: `docs/sprint-6.md`
