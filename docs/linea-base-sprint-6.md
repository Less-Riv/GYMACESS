# Línea base del Sprint 6 - Aviso de privacidad y pie de página (Fase A)

**Fecha**: 2026-11-30 | **Rama**: `sprint-6-privacidad`

Este documento registra el estado del proyecto **antes** de los cambios del Sprint 6, para poder
demostrar al cierre que nada se rompió y que no se introdujeron dependencias nuevas.

## 1. Rama de trabajo

```
$ git rev-parse --abbrev-ref HEAD
sprint-6-privacidad
```

Al iniciar el sprint no había cambios pendientes en `backend/`, `database/` ni en `scripts/`. Los
únicos archivos sin seguimiento eran `docs/sprint-6.md` y `specs/006-aviso-privacidad/`.

## 2. Suite de pruebas del backend (línea base)

```
$ cd backend && npm test
ℹ tests 297
ℹ suites 0
ℹ pass 297
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 197177.5773
```

**Resultado de la línea base**: 297/297 en verde, sin pruebas omitidas ni canceladas.

## 3. Compilación del frontend (línea base)

```
$ cd frontend && npm run build
vite v5.4.21 building for production...
✓ 84 modules transformed.
dist/index.html                   0.42 kB │ gzip:  0.28 kB
dist/assets/index-C2yEGDUT.css   49.57 kB │ gzip:  8.33 kB
dist/assets/index-LmOJbnW3.js  1,614.41 kB │ gzip: 419.34 kB
✓ built in 9.18s
```

**Resultado de la línea base**: el frontend compila sin errores. Queda el aviso informativo de
Vite por un fragmento mayor a 500 kB, previo a este sprint y sin relación con él.

## 4. Dependencias de `frontend/package.json` (línea base)

Dependencias de producción:

| Paquete | Versión declarada |
|---|---|
| `@vladmandic/face-api` | `^1.7.15` |
| `react` | `^18.3.1` |
| `react-dom` | `^18.3.1` |
| `react-router-dom` | `^6.28.0` |

Dependencias de desarrollo:

| Paquete | Versión declarada |
|---|---|
| `@vitejs/plugin-react` | `^4.3.4` |
| `vite` | `^5.4.11` |

**Resultado de la línea base**: cinco paquetes en total. Al cierre del sprint, esta lista debe
permanecer idéntica: el Sprint 6 no puede agregar ninguna dependencia (FR-042).

## 5. Estado de la portada y del panel

- `frontend/src/pages/Login.jsx` y `frontend/src/pages/Login.css` conservan su diseño y sus
  animaciones. Las capturas "antes" están en `docs/capturas/sprint-6/antes/`.
- Ninguna pantalla del panel tiene pie de página. El panel se compone de `Layout.jsx`,
  `BarraLateral.jsx` y `BarraSuperior.jsx`, con `Layout.jsx` como único contenedor común de las
  pantallas autenticadas.
- No existe la ruta `/privacidad` en `frontend/src/App.jsx`.

## 6. Referencias

- Especificación: `specs/006-aviso-privacidad/spec.md`
- Plan: `specs/006-aviso-privacidad/plan.md`
- Tareas: `specs/006-aviso-privacidad/tasks.md`
- Validación completa: `specs/006-aviso-privacidad/quickstart.md`
