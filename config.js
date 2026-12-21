/* =====================================================================
   Configuración del dueño del repositorio.
   Los empleados NO pueden cambiar estos valores desde la app.
   ===================================================================== */
window.APP_CONFIG = {
  // Reglas de acumulación de vacaciones por antigüedad
  vacation: {
    firstYearDays: 15,    // días al cumplir el primer año (el empleado puede ajustarlo según su contrato)
    yearlyIncrement: 1,   // días que se suman en cada aniversario
    maxDays: null,        // tope de días por año (null = sin tope)
    validityMonths: 12,   // meses de validez de cada periodo a partir del aniversario
    proportional: true    // true = los días del año en curso se acumulan día a día y se pueden solicitar
  },
  // Encabezado y textos del formato PDF de solicitud de vacaciones
  form: {
    code: 'M2 VL 002',
    title: 'Solicitud de Vacaciones',
    area: 'M2',
    department: 'Personal',
    date: '28.05.24',
    version: 'V1.0',
    initials: 'PG',
    footerLeft: 'ITA MX Personal',
    legal: 'Estoy de acuerdo con lo establecido en este documento y hago constar que se ha dado cumplimiento a lo señalado en los artículos 76 al 79 de la Ley Federal del Trabajo vigente y he disfrutado de las vacaciones señaladas.',
    policiesTitle: 'Políticas y Condiciones:',
    policies: 'Recuerda imprimir este formato, firmarlo de forma autógrafa, solicitar la firma del jefe directo y entregar a R.H. al menos con dos semanas previas a los días solicitados.'
  }
};
