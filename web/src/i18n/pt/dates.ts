/**
 * Datas: nomes, modelos de formato e palavras que se aceitam ao escrever uma data.
 * Modelos: {wd} dia da semana, {wds} abreviado, {d} dia, {m} mês em número,
 * {month} nome do mês, {ms} abreviado, {y} ano.
 */
export const DATES = {
  weekdays: ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'domingo'],
  weekdaysShort: ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'],
  weekdaysInitial: ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'],
  months: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  monthsShort: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  fmtLong: '{wd}, {d} de {month} de {y}',
  fmtShort: '{wds}, {d} {ms} {y}',
  fmtCompact: '{d} {ms}',
  fmtCompactYear: '{d} {ms} {y}',
  /** Mês e ano, como no cabeçalho do calendário. */
  fmtMonthYear: '{month} de {y}',
  today: 'hoje',
  yesterday: 'ontem',
  tomorrow: 'amanhã',
  daysAgo: { one: 'há {n} dia', other: 'há {n} dias' },
  weeksAgo: { one: 'há {n} semana', other: 'há {n} semanas' },
  monthsAgo: { one: 'há {n} mês', other: 'há {n} meses' },
  yearsAgo: { one: 'há {n} ano', other: 'há {n} anos' },
  inDays: { one: 'daqui a {n} dia', other: 'daqui a {n} dias' },
  inWeeks: { one: 'daqui a {n} semana', other: 'daqui a {n} semanas' },
  /** Palavras que se entendem ao escrever uma data (em minúsculas). Aceitam-se também as do espanhol. */
  input: {
    none: ['nenhuma', 'nenhum', '-', 'não', 'nao', 'nunca', 'sem data'],
    today: ['hoje'],
    tomorrow: ['amanhã', 'amanha'],
    dayAfter: ['depois de amanhã', 'depois de amanha'],
    nextWeek: ['próxima semana', 'proxima semana', 'semana que vem'],
    /** Formas de cada dia, de segunda a domingo, além dos nomes acima. */
    weekdays: [['seg', 'segunda'], ['ter', 'terça', 'terca', 'terça-feira', 'terca-feira'], ['qua', 'quarta'], ['qui', 'quinta'], ['sex', 'sexta'], ['sab', 'sábado', 'sabado'], ['dom', 'domingo']],
  },
  /** Ajuda junto aos campos de data escrita. */
  inputHelp: 'amanhã, seg, +3, 20, 15/12',
};
