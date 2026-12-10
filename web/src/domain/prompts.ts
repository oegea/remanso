/**
 * Preguntas de reflexión recurrentes (interventions.md §d). Nada se instala por
 * defecto: cada conjunto se activa desde Ajustes y se puede editar o archivar.
 * Regla: una sesión guiada al día como máximo y ≤ 3 preguntas por pantalla.
 */
import type { Database } from '../db/sqlite';
import { nowTs, tsToDay } from './dates';
import { L, T } from '../i18n';
import { review as esReview } from '../i18n/es/ui/review';

export type Id = number;

export type PromptKind = 'free' | 'scale' | 'choice';

function parseKind(s: string): PromptKind {
  return s === 'scale' || s === 'choice' ? s : 'free';
}

export interface Prompt {
  id: Id;
  text: string;
  kind: PromptKind;
  /** Para `choice`: opciones separadas por «|». Para `scale`: «min|max». */
  options: string | null;
  schedule: string;
  goal_id: Id | null;
  source_ref: string;
  position: number;
  archived: boolean;
}

export function choices(p: Pick<Prompt, 'options'>): string[] {
  return (p.options ?? '').split('|').map((s) => s.trim()).filter((s) => s !== '');
}

interface Row {
  id: number;
  text: string;
  kind: string;
  options: string | null;
  schedule: string;
  goal_id: number | null;
  source_ref: string;
  position: number;
  archived_at: number | null;
}

const SELECT = 'SELECT id, text, kind, options, schedule, goal_id, source_ref, position, archived_at FROM prompts';

function map(r: Row): Prompt {
  return {
    id: r.id,
    text: r.text,
    kind: parseKind(r.kind),
    options: r.options,
    schedule: r.schedule,
    goal_id: r.goal_id,
    source_ref: r.source_ref,
    position: r.position,
    archived: r.archived_at !== null,
  };
}

export interface Template {
  text: string;
  kind: PromptKind;
  options: string | null;
  source_ref: string;
}

/** Estructura de cada conjunto (tipo y referencia al catálogo); el texto está en `L.review.questions`. */
type Shape = { kind: PromptKind; source_ref: string; options?: string };
const SHAPES: Record<string, readonly Shape[]> = {
  open: [
    { kind: 'free', source_ref: 'apertura_del_dia' },
    { kind: 'free', source_ref: 'plan_si_entonces' },
  ],
  close: [
    { kind: 'free', source_ref: 'cierre_del_dia' },
    { kind: 'free', source_ref: 'tres_cosas_buenas' },
    { kind: 'free', source_ref: 'cierre_del_dia' },
  ],
  weekly: [
    { kind: 'free', source_ref: 'revision_semanal' },
    { kind: 'free', source_ref: 'revision_semanal' },
    { kind: 'free', source_ref: 'plan_afrontamiento' },
    { kind: 'free', source_ref: 'revision_semanal' },
    { kind: 'choice', source_ref: 'entorno_checklist' },
    { kind: 'choice', source_ref: 'revision_objetivo' },
  ],
  goal_review: [
    { kind: 'choice', source_ref: 'revision_objetivo' },
    { kind: 'choice', source_ref: 'registro_conducta' },
    { kind: 'choice', source_ref: 'revision_objetivo' },
    { kind: 'free', source_ref: 'senal_contexto' },
    { kind: 'choice', source_ref: 'revision_objetivo' },
  ],
  srbai: [
    { kind: 'scale', source_ref: 'automaticidad_srbai', options: '1|5' },
    { kind: 'scale', source_ref: 'automaticidad_srbai', options: '1|5' },
    { kind: 'scale', source_ref: 'automaticidad_srbai', options: '1|5' },
    { kind: 'scale', source_ref: 'automaticidad_srbai', options: '1|5' },
  ],
};

type Questions = typeof esReview.questions;
type QText = { text: string; options: readonly string[] };
const QKEY: Record<string, keyof Questions> = { open: 'open', close: 'close', weekly: 'weekly', goal_review: 'goalReview', srbai: 'srbai' };

function questionsOf(qs: Questions, schedule: string): readonly QText[] {
  const k = QKEY[schedule];
  return k ? (qs[k] as readonly QText[]) : [];
}

function build(qs: Questions, schedule: string): Template[] {
  const texts = questionsOf(qs, schedule);
  return (SHAPES[schedule] ?? []).map((s, i) => ({
    text: texts[i]?.text ?? '',
    kind: s.kind,
    options: s.options ?? (texts[i]?.options.length ? texts[i].options.join('|') : null),
    source_ref: s.source_ref,
  }));
}

/** Conjuntos por defecto (texto literal de interventions.md §d), en el idioma vigente. */
export function templates(schedule: string): readonly Template[] {
  return build(L.review.questions, schedule);
}

/** Los mismos conjuntos en español: es lo que se guarda en la base y la referencia para traducir. */
function storedTemplates(schedule: string): readonly Template[] {
  return build(esReview.questions, schedule);
}

const baseSchedule = (schedule: string) => (schedule.startsWith('srbai:') ? 'srbai' : schedule);

/** Si `stored` es la plantilla española con un `{accion}` sustituido, devuelve la acción. */
function matchTemplate(tpl: string, stored: string): { accion?: string } | null {
  if (tpl === stored) return {};
  const at = tpl.indexOf('{accion}');
  if (at < 0) return null;
  const pre = tpl.slice(0, at);
  const post = tpl.slice(at + '{accion}'.length);
  if (stored.length >= pre.length + post.length && stored.startsWith(pre) && stored.endsWith(post)) {
    return { accion: stored.slice(pre.length, stored.length - post.length) };
  }
  return null;
}

/** Datos mínimos de una pregunta guardada para mostrarla traducida. */
export type StoredPrompt = Pick<Prompt, 'text' | 'options' | 'schedule' | 'goal_id' | 'source_ref' | 'position'>;

/**
 * Pregunta incorporada sin editar: la plantilla del idioma vigente que le corresponde por su
 * conjunto y posición, o `null` (pregunta propia, editada o de otra versión).
 */
function builtin(p: StoredPrompt): { tpl: Template; es: Template; vars: { accion?: string } } | null {
  if (p.source_ref === 'usuario' || p.goal_id != null) return null;
  const sched = baseSchedule(p.schedule);
  const es = storedTemplates(sched)[p.position];
  if (!es || es.source_ref !== p.source_ref) return null;
  const vars = matchTemplate(es.text, p.text);
  if (!vars) return null;
  const tpl = templates(sched)[p.position];
  return tpl ? { tpl, es, vars } : null;
}

/** Texto de una pregunta para mostrar: el del idioma vigente si es incorporada y no se editó. */
export function displayText(p: StoredPrompt): string {
  const b = builtin(p);
  if (!b || !b.tpl.text) return p.text;
  return b.vars.accion != null ? b.tpl.text.replace('{accion}', b.vars.accion) : b.tpl.text;
}

/** Opciones de una pregunta para mostrar (traducidas si son las incorporadas). */
export function displayChoices(p: StoredPrompt): string[] {
  const b = builtin(p);
  if (b && b.tpl.options && (p.options ?? '') === (b.es.options ?? '')) return choices({ options: b.tpl.options });
  return choices(p);
}

/** Nombre de cada conjunto; las etiquetas se leen al usarlas (el idioma puede cambiar). */
const SCHEDULE_LABELS: [string, () => string][] = [
  ['open', () => T.REVIEW_MENU_OPEN],
  ['close', () => T.REVIEW_MENU_CLOSE],
  ['weekly', () => T.REVIEW_MENU_WEEKLY],
];

/** Nombre de cada conjunto; la etiqueta (índice 1) se lee al usarla: el idioma puede cambiar. */
export const SCHEDULES: readonly (readonly [string, string])[] = SCHEDULE_LABELS.map(([k, label]) => {
  const pair: [string, string] = [k, ''];
  Object.defineProperty(pair, 1, { get: label, enumerable: true });
  return pair;
});

/**
 * Instala el conjunto por defecto de un `schedule` si no hay ninguna pregunta
 * (activa o archivada) de ese tipo. Devuelve cuántas creó.
 */
export function installSet(db: Database, schedule: string): number {
  const existing = db.scalar<number>('SELECT count(*) FROM prompts WHERE schedule = ?1 AND goal_id IS NULL', [schedule]) ?? 0;
  if (existing > 0) {
    db.run('UPDATE prompts SET archived_at = NULL WHERE schedule = ?1 AND goal_id IS NULL', [schedule]);
    return 0;
  }
  let n = 0;
  storedTemplates(schedule).forEach((t, i) => {
    db.run(
      'INSERT INTO prompts(text, kind, options, schedule, source_ref, position, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)',
      [t.text, t.kind, t.options, schedule, t.source_ref, i, nowTs()],
    );
    n += 1;
  });
  return n;
}

/** Desactiva el conjunto (archiva; las respuestas se conservan). */
export function disableSet(db: Database, schedule: string): void {
  db.run('UPDATE prompts SET archived_at = ?2 WHERE schedule = ?1 AND goal_id IS NULL AND archived_at IS NULL', [schedule, nowTs()]);
}

export function setEnabled(db: Database, schedule: string): boolean {
  return (db.scalar<number>('SELECT count(*) FROM prompts WHERE schedule = ?1 AND archived_at IS NULL', [schedule]) ?? 0) > 0;
}

export function list(db: Database, schedule: string): Prompt[] {
  return db.all<Row>(`${SELECT} WHERE schedule = ?1 AND archived_at IS NULL ORDER BY position, id`, [schedule]).map(map);
}

export function create(db: Database, text: string, kind: PromptKind, options: string | null, schedule: string, goalId: Id | null): Id {
  const pos = db.scalar<number>('SELECT coalesce(max(position), 0) + 1 FROM prompts WHERE schedule = ?1', [schedule]) ?? 1;
  return db.insert(
    "INSERT INTO prompts(text, kind, options, schedule, goal_id, source_ref, position, created_at) VALUES (?1, ?2, ?3, ?4, ?5, 'usuario', ?6, ?7)",
    [text.trim(), kind, options, schedule, goalId, pos, nowTs()],
  );
}

export function setText(db: Database, id: Id, text: string): void {
  db.run('UPDATE prompts SET text = ?2 WHERE id = ?1', [id, text.trim()]);
}

export function archive(db: Database, id: Id): void {
  db.run('UPDATE prompts SET archived_at = ?2 WHERE id = ?1', [id, nowTs()]);
}

export function answer(db: Database, promptId: Id, text: string, value: number | null, reviewId: Id | null): Id {
  const now = nowTs();
  return db.insert(
    'INSERT INTO prompt_answers(prompt_id, answered_at, day, text, value, review_id) VALUES (?1, ?2, ?3, ?4, ?5, ?6)',
    [promptId, now, tsToDay(now), text, value, reviewId],
  );
}

export interface Answer {
  day: string;
  text: string;
  value: number | null;
}

/** Respuestas anteriores de una pregunta (para releer en la revisión semanal). */
export function answers(db: Database, promptId: Id, limit: number): Answer[] {
  return db.all<Answer>('SELECT day, text, value FROM prompt_answers WHERE prompt_id = ?1 ORDER BY answered_at DESC LIMIT ?2', [promptId, limit]);
}

/** Media SRBAI (1–5) por día de sesión de una acción, las 6 últimas (la más reciente primero). */
export function srbaiHistory(db: Database, actionId: Id): [string, number][] {
  const rows = db.all<{ day: string; avg: number }>(
    `SELECT a.day AS day, avg(a.value) AS avg FROM prompt_answers a JOIN prompts p ON p.id = a.prompt_id
     WHERE p.schedule = ?1 AND a.value IS NOT NULL GROUP BY a.day ORDER BY a.day DESC LIMIT 6`,
    [`srbai:${actionId}`],
  );
  return rows.map((r) => [r.day, r.avg]);
}

/** Instala (si no existen) las 4 preguntas SRBAI de una acción, con su nombre. */
export function ensureSrbai(db: Database, actionId: Id, actionName: string): Prompt[] {
  const sched = `srbai:${actionId}`;
  const existing = list(db, sched);
  if (existing.length > 0) return existing;
  storedTemplates('srbai').forEach((t, i) => {
    db.run(
      "INSERT INTO prompts(text, kind, options, schedule, source_ref, position, created_at) VALUES (?1, 'scale', '1|5', ?2, ?3, ?4, ?5)",
      [t.text.replace('{accion}', actionName), sched, t.source_ref, i, nowTs()],
    );
  });
  return list(db, sched);
}

export function lastSrbaiDay(db: Database, actionId: Id): string | null {
  return db.scalar<string | null>('SELECT max(a.day) FROM prompt_answers a JOIN prompts p ON p.id = a.prompt_id WHERE p.schedule = ?1', [`srbai:${actionId}`]) ?? null;
}
