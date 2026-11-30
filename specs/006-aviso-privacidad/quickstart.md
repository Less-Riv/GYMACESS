# Guía rápida de validación: Sprint 6 - Aviso de privacidad y pie de página (Fase A)

**Fecha**: 2026-11-30 | **Plan**: [plan.md](./plan.md) | **Especificación**: [spec.md](./spec.md)

Esta guía sirve para verificar que el aviso de privacidad quedó publicado, que el pie de página
aparece en todas las pantallas del panel y que nada se rompió. No contiene código de
implementación: los detalles técnicos están en [contracts/pie-y-aviso.md](./contracts/pie-y-aviso.md)
y en [data-model.md](./data-model.md).

## 1. Requisitos previos

- Node.js 20 o superior.
- MySQL local en ejecución con la base de datos del proyecto y el usuario dedicado configurado
  en `backend/.env` (ver `backend/.env.example`).
- Dependencias instaladas: `npm install` en `backend/` y en `frontend/`.
- Rama de trabajo: `sprint-6-privacidad`.

## 2. Comandos de arranque

| Propósito | Comando | Directorio |
|---|---|---|
| Iniciar el backend | `npm run dev` | `backend/` |
| Iniciar el frontend | `npm run dev` | `frontend/` |
| Compilar el frontend | `npm run build` | `frontend/` |

El frontend consume la API REST existente sin cambios. La página del aviso no hace ninguna
llamada a la API, por lo que puede verificarse incluso con el backend detenido.

## 3. Verificación de que no hubo cambios fuera de alcance

1. Revisar el diff del sprint: solo deben aparecer archivos de `frontend/` y de `docs/`.
2. Confirmar que `git diff --stat` no reporta cambios en `backend/` ni en `database/`.
3. Confirmar que `frontend/package.json` no tiene dependencias nuevas respecto al Sprint 5.
4. Confirmar que `frontend/src/services/api.js` no fue modificado.

**Resultado esperado**: cero cambios en el backend y en la base de datos, y cero dependencias
nuevas.

## 4. Verificación de la página pública del aviso

1. Abrir `/privacidad` en el navegador **sin iniciar sesión**: el aviso debe mostrarse completo,
   sin pedir credenciales y sin redirigir al formulario de acceso.
2. Contar los apartados: deben ser exactamente diez, con los títulos de `docs/sprint-6.md` §5.
3. Confirmar que se muestran de forma visible la **versión 1.0** y la fecha de última
   actualización **2026-11-30**.
4. Buscar los marcadores `[COMPLETAR: responsable]`, `[COMPLETAR: domicilio]`,
   `[COMPLETAR: medio de contacto ARCO]` y `[COMPLETAR: plazo de conservación]`: deben estar
   visibles como texto plano, en sus respectivos apartados.
5. Iniciar sesión con cualquier rol, abrir `/privacidad` y comprobar que el aviso se muestra
   igual y que se puede volver al panel con la sesión activa.
6. Recorrer el aviso solo con teclado: todos los apartados y enlaces deben ser alcanzables, con
   el foco visible.
7. Revisar el aviso a 360 px, 768 px y 1280 px: el texto debe ser legible, sin cortes de línea y
   sin desplazamiento horizontal.

**Resultado esperado**: el aviso completo se muestra sin sesión, con los diez apartados, la
versión 1.0, la fecha 2026-11-30 y los cuatro marcadores visibles.

## 5. Verificación del pie de página en el panel

1. Iniciar sesión como administrador y recorrer las pantallas: Inicio, Usuarios, Personal,
   Clientes, detalle de cliente, Tipos de membresía, Membresías, Pagos, Punto de acceso,
   Accesos, Entrenadores, Rutinas, Dashboard y Reportes.
2. En cada pantalla, llegar al final del contenido: debe aparecer el pie de página con el enlace
   de texto "Aviso de privacidad".
3. Hacer clic en el enlace: debe abrirse `/privacidad` con el aviso completo, y el usuario debe
   poder volver al panel con la sesión iniciada.
4. Repetir el recorrido con los roles de recepcionista, entrenador y cliente, y comprobar que el
   enlace aparece en todas las pantallas a las que cada uno tiene acceso.
5. Comprobar que el pie no tapa el contenido ni se solapa con la barra lateral o la barra
   superior, ni en una pantalla con tabla larga (Reportes).
6. Cerrar la sesión: el enlace debe desaparecer junto con el panel.

**Resultado esperado**: el pie de página con el enlace aparece en todas las pantallas del panel,
para todos los roles, y no altera el contenido ni las funciones de ninguna pantalla.

## 6. Verificación de la portada

1. Abrir `/login` sin sesión: dentro del bloque del formulario, justo debajo del texto "¿Olvidaste
   tu contraseña? Pide a recepción que la restablezca.", debe aparecer el enlace de texto discreto
   "Aviso de privacidad", con letra menor, tono atenuado, 12 px de margen respecto al texto
   anterior, subrayado solo al pasar el cursor y foco visible al tabular.
2. Hacer clic en él: debe abrirse `/privacidad`.
3. Comparar la portada antes y después: el diseño, la posición de los campos, el botón, el
   carrusel del panel de marca y sus animaciones deben ser idénticos. La única diferencia debe
   ser el enlace.

**Resultado esperado**: la portada conserva diseño y animaciones, con el enlace como única
adición.

## 7. Verificación del contraste documental

1. Abrir `docs/aviso-privacidad.md` y compararlo con la página `/privacidad`.
2. Confirmar que coinciden el texto, el orden de los apartados, la versión (1.0), la fecha
   (2026-11-30) y los cuatro marcadores `[COMPLETAR: ...]`.
3. Confirmar que `docs/reglas.md` y `docs/project-context.md` reflejan la existencia del
   Sprint 6, su alcance y la fase entregada.

**Resultado esperado**: el documento y la página coinciden en su 100 %.

## 8. Verificación de accesibilidad y adaptación

1. Recorrer el panel y la página del aviso solo con teclado: foco visible en todos los enlaces.
2. Comprobar el contraste entre texto y fondo del aviso y del pie: debe cumplir el nivel AA.
3. Revisar el pie a 360 px, 768 px y 1280 px: sin solapamientos ni desbordes.
4. Confirmar que la estructura de encabezados del aviso es jerárquica (`h1` del título, `h2` por
   apartado) y que la página se puede navegar por encabezados.

**Resultado esperado**: operatividad completa con teclado, foco visible, contraste AA y sin
desplazamiento horizontal en los tres anchos.

## 9. Gate de cierre

1. Ejecutar la suite completa del backend: `npm test` en `backend/`. Debe terminar en verde,
   **297/297**, sin pruebas omitidas ni canceladas.
2. Ejecutar el flujo extremo a extremo de reportes: `node scripts/validar-reportes-extremo-a-extremo.js`.
   Debe finalizar con los mismos resultados que antes del sprint.
3. Compilar el frontend: `npm run build` en `frontend/`. Debe finalizar sin errores.
4. Revisar que el reconocimiento facial del punto de acceso, los pagos y los reportes siguen
   funcionando igual.
5. Revisar el diff final: solo `frontend/` y `docs/`.
6. Registrar el resultado en `docs/calidad/informe-calidad-sprint-6.md`.

**Resultado esperado**: suite en verde, flujo extremo a extremo correcto, build sin errores,
cero cambios fuera de `frontend/` y `docs/`, e informe de calidad generado.

## 10. Criterios de cierre del sprint

| Criterio | Verificado en |
|---|---|
| `/privacidad` existe y es accesible sin sesión | Sección 4 |
| El aviso tiene los diez apartados | Sección 4 |
| Versión 1.0 y fecha 2026-11-30 visibles | Secciones 4 y 7 |
| Marcadores `[COMPLETAR: ...]` visibles | Secciones 4 y 7 |
| Pie con enlace en todas las pantallas del panel | Sección 5 |
| Enlace en la portada sin alterar diseño ni animaciones | Sección 6 |
| Coincidencia entre la página y `docs/` | Sección 7 |
| Sin dependencias nuevas ni cambios en backend/BD | Sección 3 |
| Suite de 297 pruebas en verde | Sección 9 |
| Flujo extremo a extremo correcto | Sección 9 |
| Documentación del proyecto actualizada | Sección 7 |
| Informe de calidad generado | Sección 9 |
