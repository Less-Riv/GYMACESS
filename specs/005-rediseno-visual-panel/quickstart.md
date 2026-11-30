# Guía rápida de validación: Sprint 5 - Rediseño visual profesional del panel

**Fecha**: 2026-11-29 | **Plan**: [plan.md](./plan.md) | **Especificación**: [spec.md](./spec.md)

Esta guía sirve para verificar que el rediseño quedó completo, coherente y sin regresiones.
No contiene código de implementación: los detalles técnicos están en
[contracts/componentes-ui.md](./contracts/componentes-ui.md) y
[data-model.md](./data-model.md).

## 1. Requisitos previos

- Node.js 20 o superior.
- MySQL local en ejecución con la base de datos del proyecto y el usuario dedicado
  configurado en `backend/.env` (ver `backend/.env.example`).
- Dependencias instaladas: `npm install` en la raíz, en `backend/` y en `frontend/`.
- Rama de trabajo: `sprint-5-rediseno`.

## 2. Comandos de arranque

| Propósito | Comando | Directororio |
|---|---|---|
| Iniciar el backend | `npm run dev` | `backend/` |
| Iniciar el frontend | `npm run dev` | `frontend/` |
| Compilar el frontend | `npm run build` | `frontend/` |

El frontend se sirve en el puerto por defecto de Vite y consume la API REST existente sin
cambios; no hay variables de entorno nuevas.

## 3. Verificación del sistema de diseño y los componentes base

1. Confirmar que existe un único archivo de tema con las variables CSS en
   `frontend/src/styles/tema.css` y que ninguna pantalla escribe colores o espaciados literales
   (salvo excepciones justificadas).
2. Confirmar que existen los diez componentes del contrato:
   `Layout`, `BarraLateral`, `BarraSuperior`, `Boton`, `Tabla`, `Campo`, `Chip`, `Aviso`,
   `Cargando` y `SinResultados`.
3. Confirmar que ninguna pantalla importa un archivo CSS distinto del tema.
4. Confirmar que `frontend/package.json` no tiene dependencias nuevas respecto a las del Sprint 4.

**Resultado esperado**: la lista de comprobaciones se cumple en su totalidad y el proyecto no
declara dependencias nuevas.

## 4. Verificación de la navegación

1. Iniciar sesión como administrador: la barra lateral debe mostrar usuarios, tipos de membresía,
   reportes, dashboard y el resto de secciones administrativas.
2. Iniciar sesión como recepcionista: no deben aparecer las secciones exclusivas del
   administrador.
3. Iniciar sesión como entrenador: solo las secciones de consulta que ya tenía.
4. Iniciar sesión como cliente: la sección de mi cuenta y su contenido.
5. Comprobar que la sección de la pantalla actual se distingue visualmente y que el cierre de
   sesión está disponible desde cualquier pantalla.
6. Repetir el recorrido con el ancho de ventana en 360 px: el menú debe pasar a botón de menú y
   permitir llegar a todas las secciones.

**Resultado esperado**: el menú coincide exactamente con los permisos ya validados en el
backend para cada rol y funciona en los tres anchos.

## 5. Verificación visual por pantalla

Recorrer las quince pantallas del panel: Inicio (Dashboard), Usuarios, Personal, Clientes,
ClienteDetalle, Membresías, TiposMembresia, Pagos, PuntoAcceso, Accesos, Entrenadores, Rutinas,
MiCuenta y Reportes.

En cada una, comprobar:

- Fondo claro, tarjetas blancas con bordes redondeados y sombra suave, acento rojo de la marca.
- Mismos estilos de botón, campo, tabla, tarjeta, chip de estado y aviso.
- Tablas con cabecera fija, resalte de fila y acciones al final de la fila.
- Formularios con etiquetas visibles, error junto al campo y botón principal a la derecha.
- Indicador de carga, estado de "sin resultados" y aviso de error con opción de reintentar.
- Ningún desplazamiento horizontal de la página a 360 px, 768 px y 1280 px.

**Resultado esperado**: todas las pantallas cumplen el mismo lenguaje visual y ninguna conserva
estilos propios del diseño anterior.

## 6. Verificación de la portada intacta

1. Confirmar con `git diff --name-only` que `frontend/src/pages/Login.jsx` y
   `frontend/src/pages/Login.css` no aparecen entre los archivos modificados.
2. Abrir la portada y comprobar que el diseño y las animaciones son los de siempre.

**Resultado esperado**: la portada no registra diferencias y sus animaciones se reproducen
igual.

## 7. Verificación sin regresiones en el backend

1. Suite completa del backend:

   ```bash
   cd backend
   npm test
   ```

   **Resultado esperado**: 297 pruebas en verde, sin pruebas omitidas ni canceladas.
2. Flujo extremo a extremo de los reportes (con el backend en ejecución):

   ```bash
   node scripts/validar-reportes-extremo-a-extremo.js
   ```

   **Resultado esperado**: finaliza correctamente y con los mismos resultados que antes del
   rediseño.
3. Comprobar el alcance del cambio:

   ```bash
   git diff --name-only <rama-base>...HEAD
   ```

   **Resultado esperado**: solo aparecen archivos de `frontend/` y de `docs/`; no hay cambios en
   `backend/`, `database/` ni en los scripts de validación.

## 8. Verificación de accesibilidad

1. Recorrer el panel solo con teclado: todas las secciones, formularios y acciones deben ser
   alcanzables, con el foco siempre visible.
2. Revisar el contraste de texto y fondo: debe cumplir el nivel AA.
3. Confirmar que los campos tienen etiqueta asociada y que los botones de solo icono tienen
   texto alternativo.

**Resultado esperado**: no hay elementos inaccesibles por teclado ni por contraste.

## 9. Limpieza final

1. Confirmar que ningún archivo importa `estilos.css`, `Clientes.css`, `Usuarios.css`,
   `Rutinas.css`, `MiCuenta.css`, `PuntoAcceso.css` o `Inicio.css`.
2. Eliminar esos archivos y el import restante en `frontend/src/main.jsx`.
3. Eliminar `EncabezadoPagina.jsx` cuando ninguna pantalla lo use.
4. Confirmar que no quedan estilos sin uso ni código comentado.

**Resultado esperado**: el frontend conserva un único archivo de tema y los componentes
compartidos; no queda estilo duplicado.

## 10. Entregables del sprint

| Entregable | Ubicación esperada |
|---|---|
| Guía breve de diseño | `docs/` |
| Capturas de "antes" y "después" | `docs/` |
| Informe de calidad del sprint | `docs/informe-calidad-sprint-5.md` |
| Registro de la suite de pruebas | `docs/` y salida de `npm test` |
| Documentación del proyecto actualizada | `docs/reglas.md` y `docs/project-context.md` |

## 11. Cierre del sprint

El sprint se da por terminado cuando las quince pantallas del panel usan el sistema de diseño
común, la portada permanece intacta, el backend y la base de datos no registran cambios, las 297
pruebas pasan en verde, el flujo extremo a extremo funciona y los entregables de la sección 10
están en el repositorio.
