/**
 * Palavras que se entendem num campo livre (repetição de uma tarefa, frequência de uma ação,
 * valor de uma métrica, situação de um plano). Em minúsculas. As do espanhol aceitam-se sempre.
 */
export const input = {
  /** «Sem repetição». */
  never: ['nunca', 'não', 'nao', '-'],
  daily: ['diário', 'diario', 'diária', 'diaria', 'todos os dias', 'cada dia', 'diariamente'],
  workdays: ['dias úteis', 'dias uteis', 'dias de semana', 'durante a semana'],
  weekend: ['fim de semana', 'fins de semana'],
  weekly: ['semanal', 'todas as semanas', 'cada semana', 'semanalmente'],
  biweekly: ['quinzenal', 'de duas em duas semanas', 'a cada duas semanas', 'cada duas semanas'],
  monthly: ['mensal', 'todos os meses', 'cada mês', 'cada mes', 'mensalmente'],
  /** Unidades de «a cada N dias/semanas/meses». */
  unitDays: ['dia', 'dias'],
  unitWeeks: ['semana', 'semanas'],
  unitMonths: ['mês', 'mes', 'meses'],
  /** Marca de «dia N do mês»: «dia 15», «no dia 15 de cada mês». */
  dayOfMonth: ['dia'],
  /** Marca de «N vezes por semana» na frequência de uma ação. */
  perWeek: ['semana', '/sem', '/s'],
  /** Respostas de sim/não numa métrica. */
  yes: ['s', 'sim', '1', 'y', 'feito', 'feita'],
  no: ['n', 'não', 'nao', '0'],
  /** Unidades ao escrever uma duração: «90 min», «1h30». */
  minutes: ['min'],
  hours: ['h'],
  /** Frases vagas que tiram o efeito a um plano se–então. */
  vague: ['quando puder', 'quando eu puder', 'algum dia', 'um dia destes', 'quando tiver tempo', 'se me apetecer', 'se tiver vontade', 'quando me lembrar', 'logo se vê', 'logo se ve', 'depois vejo'],
};
