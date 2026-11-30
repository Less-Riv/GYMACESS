# Aviso de privacidad de GymAccess

**Versión**: 1.0
**Última actualización**: 2026-11-30
**Publicado en**: `/privacidad`

Este documento es la copia del aviso de privacidad que publica la aplicación en la ruta `/privacidad`. Su texto coincide con el que se muestra en pantalla, para que ambos puedan revisarse y versionarse en el repositorio.

> **Nota legal**: este documento es una **propuesta base para un proyecto académico**. Antes de usar el sistema con personas reales debe revisarlo el responsable del tratamiento o un asesor legal y adecuarlo a la ley mexicana vigente de protección de datos personales en posesión de particulares (LFPDPPP) y su normativa.
>
> Los datos que el equipo todavía no ha definido aparecen marcados con la sintaxis de corchetes `COMPLETAR: ...`. Son visibles a propósito: el apartado se muestra completo y se hace evidente lo que falta, sin presentar ningún dato como confirmado.

---

## 1. Responsable del tratamiento

GymAccess es un sistema de gestión para gimnasios. El responsable del tratamiento de los datos personales que se recaban a través de este sistema es [COMPLETAR: responsable], con domicilio en [COMPLETAR: domicilio].

El responsable es quien decide sobre el tratamiento de los datos y quien responde ante los titulares que ejercen sus derechos. Cualquier duda sobre el tratamiento de datos personales puede dirigirse a [COMPLETAR: medio de contacto ARCO].

## 2. Datos personales que se recaban

Para prestar los servicios del gimnasio, el sistema recaba los siguientes datos personales:

- Datos de identificación y contacto: nombre, apellidos, correo electrónico y número de teléfono.
- Datos de membresía y pagos: tipo de membresía, vigencias, historial de pagos, adeudos y saldos.
- Historial de accesos: fecha, hora, punto de acceso y resultado de cada intento de entrada al gimnasio.
- Datos de entrenamiento: rutinas asignadas, ejercicios, objetivos y registro de progreso físico.
- Datos biométricos: imagen del rostro capturada en el momento del registro facial y el descriptor facial derivado de ella.

Los datos de personal y usuarios del sistema (nombre, correo, rol y actividad registrada en la auditoría) también se recaban para administrar el acceso al sistema.

## 3. Datos sensibles y consentimiento expreso

El rostro y los datos de progreso físico se tratan como datos sensibles, porque su tratamiento requiere el consentimiento expreso del titular. El sistema reconoce al cliente mediante el registro de su rostro y acompaña su evolución física mediante el registro de su progreso.

Por esta razón, el tratamiento de estos datos requiere que el titular otorgue su consentimiento expreso. El sistema no utiliza la información facial con fines distintos al control de acceso al gimnasio y al seguimiento del entrenamiento.

## 4. Finalidades primarias del tratamiento

Los datos personales se recaban con las siguientes finalidades primarias:

- Control de acceso al gimnasio: identificar al cliente y autorizar o rechazar su entrada.
- Gestión de membresías y pagos: administrar las membresías, registrar los pagos y calcular los adeudos.
- Seguimiento del entrenamiento: conservar el historial de rutinas, objetivos y progreso del cliente.
- Seguridad de las instalaciones: conservar el registro de los accesos autorizados y rechazados.

## 5. Finalidades secundarias del tratamiento

El sistema no tiene finalidades secundarias por defecto. Los datos personales se utilizan exclusivamente para las finalidades primarias descritas en el apartado anterior.

En caso de que se incorpore alguna finalidad secundaria en el futuro, esta se informará en este aviso y se ofrecerá al titular una forma clara de negarse a ella sin efectos sobre el uso principal del sistema.

## 6. Transferencias de datos

Los datos personales no se comparten con terceros ni se transfieren fuera del responsable del tratamiento, salvo en los casos en que exista una obligación legal que lo exija.

## 7. Derechos de acceso, rectificación, cancelación y oposición (ARCO)

El titular de los datos personales puede ejercer sus derechos de acceso, rectificación, cancelación y oposición (ARCO) en cualquier momento. Para hacerlo, debe presentar su solicitud al responsable del tratamiento a través de [COMPLETAR: medio de contacto ARCO], adjuntando una identificación que acredite su identidad.

El responsable atenderá la solicitud dentro de los plazos que establece la ley vigente de protección de datos personales en posesión de particulares e informará al titular sobre los datos que se han proporcionado.

## 8. Revocación del consentimiento y limitación del uso

El titular puede revocar en cualquier momento el consentimiento que otorgó para el tratamiento de sus datos sensibles, solicitando la limitación o su revocación a través de [COMPLETAR: medio de contacto ARCO].

Una vez revocado el consentimiento, el sistema deja de utilizar esos datos para la finalidad que lo requería. La revocación no afecta los datos que ya fueron recabados con una finalidad distinta, ni el historial de pagos y accesos que debe conservarse por obligación legal.

## 9. Conservación de los datos

Los datos personales se conservan durante [COMPLETAR: plazo de conservación] y, una vez cumplido ese plazo, se eliminan o se anonimizan de forma que ya no sea posible identificar al titular.

Los datos correspondientes a pagos y accesos se conservan conforme a los plazos y obligaciones que establece la normativa aplicable, con el fin de que los reportes financieros y de asistencia sigan siendo verificables.

## 10. Cambios a este aviso

Cualquier cambio a este aviso se informará a través de esta misma página y quedará registrado con su número de versión y su fecha de última actualización.

El uso del sistema por parte del titular implica que ha leído y aceptado la versión vigente del aviso.

---

## Referencias

- Especificación: `specs/006-aviso-privacidad/spec.md`
- Plan: `specs/006-aviso-privacidad/plan.md`
- Contenido en el código: `frontend/src/config/avisoPrivacidad.js`
- Página que lo publica: `frontend/src/pages/AvisoPrivacidad.jsx`
- Ruta: `/privacidad`
