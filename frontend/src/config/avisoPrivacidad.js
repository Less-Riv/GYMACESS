// Contenido del aviso de privacidad (Sprint 6, US-S6-01 y US-S6-03-A).
// Fuente única del texto, la versión, la fecha y los marcadores de dato pendiente:
// la página `pages/AvisoPrivacidad.jsx` lo presenta y el documento de la
// documentación (`docs/aviso-privacidad.md`) debe reproducirlo sin divergir.
//
// El texto es plano a propósito: sin HTML embebido, para que el aviso sea
// legible con lector de pantalla, copiable como documento y contrastable
// archivo por archivo.
//
// Los datos que el equipo todavía no define se marcan con la sintaxis
// `[COMPLETAR: ...]`. Son visibles a propósito: el apartado se muestra
// completo y se hace evidente lo que falta, sin presentar ningún dato
// como confirmado.
//
// AVISO: este documento es una propuesta base para un proyecto académico.
// Antes de usar el sistema con personas reales debe revisarlo el
// responsable del tratamiento o un asesor legal y adecuarlo a la ley
// mexicana vigente de protección de datos personales en posesión de
// particulares (LFPDPPP) y su normativa.

/** Versión del aviso vigente. */
export const VERSION_AVISO = '1.0';

/** Fecha de última actualización del aviso vigente. */
export const FECHA_ACTUALIZACION_AVISO = '2026-11-30';

/** Título del documento. */
export const TITULO_AVISO = 'Aviso de privacidad';

/**
 * Los diez apartados del aviso, en el orden fijado por `docs/sprint-6.md` §5.
 * Cada apartado tiene un `id` único y no vacío, un `titulo` visible y al menos
 * un párrafo de texto plano.
 */
export const APARTADOS_AVISO = [
  {
    id: 'responsable',
    titulo: 'Responsable del tratamiento',
    parrafos: [
      'GymAccess es un sistema de gestión para gimnasios. El responsable del tratamiento de los datos personales que se recaban a través de este sistema es [COMPLETAR: responsable], con domicilio en [COMPLETAR: domicilio].',
      'El responsable es quien decide sobre el tratamiento de los datos y quien responde ante los titulares que ejercen sus derechos. Cualquier duda sobre el tratamiento de datos personales puede dirigirse a [COMPLETAR: medio de contacto ARCO].',
    ],
  },
  {
    id: 'datos-recabados',
    titulo: 'Datos personales que se recaban',
    parrafos: [
      'Para prestar los servicios del gimnasio, el sistema recaba los siguientes datos personales:',
      'Datos de identificación y contacto: nombre, apellidos, correo electrónico y número de teléfono.',
      'Datos de membresía y pagos: tipo de membresía, vigencias, historial de pagos, adeudos y saldos.',
      'Historial de accesos: fecha, hora, punto de acceso y resultado de cada intento de entrada al gimnasio.',
      'Datos de entrenamiento: rutinas asignadas, ejercicios, objetivos y registro de progreso físico.',
      'Datos biométricos: imagen del rostro capturada en el momento del registro facial y el descriptor facial derivado de ella.',
      'Los datos de personal y usuarios del sistema (nombre, correo, rol y actividad registrada en la auditoría) también se recaban para administrar el acceso al sistema.',
    ],
  },
  {
    id: 'datos-sensibles',
    titulo: 'Datos sensibles y consentimiento expreso',
    parrafos: [
      'El rostro y los datos de progreso físico se tratan como datos sensibles, porque su tratamiento requiere el consentimiento expreso del titular. El sistema reconoce al cliente mediante el registro de su rostro y acompaña su evolución física mediante el registro de su progreso.',
      'Por esta razón, el tratamiento de estos datos requiere que el titular otorgue su consentimiento expreso. El sistema no utiliza la información facial con fines distintos al control de acceso al gimnasio y al seguimiento del entrenamiento.',
    ],
  },
  {
    id: 'finalidades-primarias',
    titulo: 'Finalidades primarias del tratamiento',
    parrafos: [
      'Los datos personales se recaban con las siguientes finalidades primarias:',
      'Control de acceso al gimnasio: identificar al cliente y autorizar o rechazar su entrada.',
      'Gestión de membresías y pagos: administrar las membresías, registrar los pagos y calcular los adeudos.',
      'Seguimiento del entrenamiento: conservar el historial de rutinas, objetivos y progreso del cliente.',
      'Seguridad de las instalaciones: conservar el registro de los accesos autorizados y rechazados.',
    ],
  },
  {
    id: 'finalidades-secundarias',
    titulo: 'Finalidades secundarias del tratamiento',
    parrafos: [
      'El sistema no tiene finalidades secundarias por defecto. Los datos personales se utilizan exclusivamente para las finalidades primarias descritas en el apartado anterior.',
      'En caso de que se incorpore alguna finalidad secundaria en el futuro, esta se informará en este aviso y se ofrecerá al titular una forma clara de negarse a ella sin efectos sobre el uso principal del sistema.',
    ],
  },
  {
    id: 'transferencias',
    titulo: 'Transferencias de datos',
    parrafos: [
      'Los datos personales no se comparten con terceros ni se transfieren fuera del responsable del tratamiento, salvo en los casos en que exista una obligación legal que lo exija.',
    ],
  },
  {
    id: 'derechos-arco',
    titulo: 'Derechos de acceso, rectificación, cancelación y oposición (ARCO)',
    parrafos: [
      'El titular de los datos personales puede ejercer sus derechos de acceso, rectificación, cancelación y oposición (ARCO) en cualquier momento. Para hacerlo, debe presentar su solicitud al responsable del tratamiento a través de [COMPLETAR: medio de contacto ARCO], adjuntando una identificación que acredite su identidad.',
      'El responsable atenderá la solicitud dentro de los plazos que establece la ley vigente de protección de datos personales en posesión de particulares e informará al titular sobre los datos que se han proporcionado.',
    ],
  },
  {
    id: 'revocacion',
    titulo: 'Revocación del consentimiento y limitación del uso',
    parrafos: [
      'El titular puede revocar en cualquier momento el consentimiento que otorgó para el tratamiento de sus datos sensibles, solicitando la limitación o su revocación a través de [COMPLETAR: medio de contacto ARCO].',
      'Una vez revocado el consentimiento, el sistema deja de utilizar esos datos para la finalidad que lo requería. La revocación no afecta los datos que ya fueron recabados con una finalidad distinta, ni el historial de pagos y accesos que debe conservarse por obligación legal.',
    ],
  },
  {
    id: 'conservacion',
    titulo: 'Conservación de los datos',
    parrafos: [
      'Los datos personales se conservan durante [COMPLETAR: plazo de conservación] y, una vez cumplido ese plazo, se eliminan o se anonimizan de forma que ya no sea posible identificar al titular.',
      'Los datos correspondientes a pagos y accesos se conservan conforme a los plazos y obligaciones que establece la normativa aplicable, con el fin de que los reportes financieros y de asistencia sigan siendo verificables.',
    ],
  },
  {
    id: 'cambios',
    titulo: 'Cambios a este aviso',
    parrafos: [
      'Cualquier cambio a este aviso se informará a través de esta misma página y quedará registrado con su número de versión y su fecha de última actualización.',
      'El uso del sistema por parte del titular implica que ha leído y aceptado la versión vigente del aviso.',
    ],
  },
];
