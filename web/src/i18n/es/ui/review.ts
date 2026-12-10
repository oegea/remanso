/** Textos de: review. */
export const review = {
  noActiveGoalsState: 'sin objetivos activos',
  noActiveGoals: 'No hay objetivos activos que revisar.',
  noActionsState: 'sin acciones activas',
  noActions: 'No hay acciones activas.',
  goalsDue: { one: '{n} revisión de objetivo disponible', other: '{n} revisiones de objetivo disponibles' },
  answersCount: { one: '{n} respuesta', other: '{n} respuestas' },
  whichAction: '¿Qué acción?',
  open: 'Abrir',
  cancel: 'Cancelar',
  enableTitle: 'Encender estas preguntas: {kind}',
  noWhy: '(sin motivo escrito)',
  actionWeek: '{name}: {done} de {target} esta semana; la anterior {last}.',
  metricLine: '{name}: {value}',
  metricLineChange: '{name}: {value} ({change})',
  noData: 'Sin datos de acciones ni métricas esta semana.',
  goalPaused: 'Objetivo pausado. El historial se conserva.',
  goalCloseHint: 'Para cerrarlo con su motivo, usa «Cerrar» en la ficha del objetivo.',
  goalAdjustHint: 'Ajusta la frecuencia en la pestaña Acciones de la ficha.',
  stopHere: 'Terminar aquí',
  back: 'Volver',
  progress: '{n} de {total}',
  continue: 'Continuar',
  answer: 'Responder',
  savedCount: { one: '{n} respuesta guardada.', other: '{n} respuestas guardadas.' },
  stopWeekly: 'Dejar de ofrecer la revisión semanal',
  save: 'Guardar',
  saveAsTask: '¿Guardarlo como tarea para la semana que viene?',
  saveTask: 'Guardar tarea',
  taskCreated: 'Tarea creada para el lunes.',
  scaleRange: 'De {lo} a {hi}',
  /**
   * Preguntas de cada conjunto, en orden (texto literal de interventions.md §d). La posición
   * identifica la pregunta: las instaladas se guardan en español y se muestran en el idioma
   * vigente mientras no se hayan editado. `options`: opciones de las preguntas de elección.
   * {why}, {n} y {accion} se sustituyen al mostrarlas.
   */
  questions: {
    open: [
      { text: '¿Qué es lo único que, si lo haces hoy, hará que el día valga la pena?', options: [] },
      { text: '¿Qué puede complicarse hoy y qué harás si pasa?', options: [] },
    ],
    close: [
      { text: '¿Qué pasó hoy que quieras recordar?', options: [] },
      { text: 'Una cosa que fue bien hoy, y qué hizo que fuera bien.', options: [] },
      { text: '¿Qué queda pendiente para mañana? Escríbelo con detalle (separa con «;» para crear tareas).', options: [] },
    ],
    weekly: [
      { text: 'Leyendo la semana, ¿qué se repite?', options: [] },
      { text: '¿Qué funcionó esta semana?', options: [] },
      { text: '¿Qué lo impidió, cuando no salió?', options: [] },
      { text: '¿Qué cambio concreto pruebas la semana que viene?', options: [] },
      { text: 'Los cambios en tu entorno, ¿siguen en pie?', options: ['Sí', 'Algunos', 'No', 'No tengo'] },
      { text: '¿Siguen mereciendo la pena tus objetivos activos?', options: ['Sí', 'Lo dudo', 'Alguno ya no'] },
    ],
    goalReview: [
      { text: 'Escribiste que te importaba porque: «{why}». ¿Sigue siendo así?', options: ['Sigue importando', 'Menos que antes', 'Ya no'] },
      { text: 'Registros en las últimas cuatro semanas: {n}. ¿Quieres seguir registrándolo así?', options: ['Sí', 'Menos', 'Más', 'De otra forma'] },
      { text: '¿Tienes ahora el tiempo y la energía que esto pide?', options: ['Sí', 'A ratos', 'No'] },
      { text: '¿Ha cambiado algo en tu rutina o tu entorno que afecte a esto?', options: [] },
      { text: 'Decisión', options: ['Mantener', 'Ajustar frecuencia', 'Pausar', 'Cerrar'] },
    ],
    srbai: [
      { text: '«{accion}» es algo que hago automáticamente.', options: [] },
      { text: '«{accion}» es algo que hago sin tener que recordarlo.', options: [] },
      { text: '«{accion}» es algo que hago sin pensar.', options: [] },
      { text: '«{accion}» es algo que empiezo a hacer antes de darme cuenta.', options: [] },
    ],
  },
};
