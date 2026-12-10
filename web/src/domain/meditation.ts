/**
 * Meditación de calma y atención: sesiones guiadas, variadas, y su diario. Nada aquí
 * tiene que ver con los impulsos: se medita por meditar.
 *
 * Estructura de toda sesión: «Empecemos» y gong → reflexión amable → tres respiraciones
 * profundas → una parte de cuerpo (`BODIES`) → atención con un apoyo (`FOCUSES`) → gong →
 * abrir los ojos → tres respiraciones → despedida. Las variantes cambian con la semilla,
 * para que ninguna sesión sea igual.
 *
 * MODELO DE TIEMPOS (docs/design/meditacion-tiempos.md). Una sesión es una fila de cosas que
 * duran lo que duran (cada frase de la voz, medida; el círculo; el gong) y, tras cada frase,
 * un silencio que depende de lo que esa frase pide a quien la escucha: su papel (`Role`).
 * La tabla `SILENCE` da para cada papel un mínimo y un máximo. Con eso, tres reglas:
 *  1. Ningún guion se recorta: una combinación entra si cabe entera con sus silencios al
 *     mínimo; si no, se elige otra.
 *  2. Lo que sobra se reparte entre todos los silencios de la sesión en la misma proporción
 *     de su margen (`stretch`: 0 = todos al mínimo, 1 = todos al máximo). Un anuncio, con un
 *     segundo de margen, casi no se estira; la práctica, con minutos, se lleva casi todo.
 *  3. La parte principal lleva los recordatorios que dejan esa proporción más cerca de la
 *     mitad: más tiempo da más silencio, hasta que conviene un recordatorio más.
 * Este módulo hace el plan; quien lo lleva a cabo segundo a segundo es meditationRun.ts.
 */
import type { Database } from '../db/sqlite';
import { rng } from '../audio/synth';
import { isVoiceName, type VoiceId, type VoiceName } from '../audio/voice';
import DURATIONS_JSON from '../audio/voice-durations.json';
import { L } from '../i18n';

export type PhaseKind = 'intention' | 'deep_breaths' | 'settle' | 'scan' | 'sounds' | 'posture' | 'weight' | 'breath_body' | 'breath' | 'closing_breaths' | 'open_eyes';

/**
 * Qué pide una frase a quien la escucha; de eso depende el silencio que necesita después.
 *  - `welcome`: colocarse (la postura, dejar el teléfono).
 *  - `reflection`: quedarse un momento con una idea.
 *  - `announce`: nada; avisa de lo que viene enseguida en pantalla (el círculo). No se estira.
 *  - `explain`: nada todavía; explica una parte cuya primera indicación llega a continuación.
 *  - `adjust`: un ajuste breve del cuerpo (un punto de la postura).
 *  - `place`: llevar la atención a un sitio y notarlo (una zona de un recorrido).
 *  - `practice`: practicar por cuenta propia con lo que se acaba de indicar.
 *  - `focus`: lo mismo en la parte principal de la sesión, la más larga y la más callada.
 */
export type Role = 'welcome' | 'reflection' | 'announce' | 'explain' | 'adjust' | 'place' | 'practice' | 'focus';

export interface Span { min: number; max: number }

/**
 * Silencio tras una frase, en segundos, según su papel. Por debajo del mínimo la indicación
 * siguiente atropella; por encima del máximo la persona se queda esperando o demasiado sola.
 * Es la única tabla que hay que tocar para cambiar el ritmo de las sesiones.
 */
export const SILENCE: Record<Role, Span> = {
  welcome: { min: 2, max: 5 },
  reflection: { min: 8, max: 18 },
  announce: { min: 1, max: 1 },
  explain: { min: 6, max: 12 },
  adjust: { min: 8, max: 30 },
  place: { min: 12, max: 60 },
  practice: { min: 40, max: 150 },
  focus: { min: 60, max: 180 },
};

/** Lo que tarda el gong antes de la frase que lo sigue. */
export const GONG_S = 2.5;
/** Lo que dura el círculo: tres respiraciones de 4 s al coger aire y 6 s al soltarlo. */
export const CIRCLE_S = 30;
export interface Step { at: number; text: string; voice?: VoiceId; role: Role }

export interface Phase {
  kind: PhaseKind;
  title: string;
  seconds: number;
  /** Instrucción visible, breve. */
  cue: string;
  /** Frase pregrabada que la voz guía dice en la fase (texto completo en voice-lines.json). */
  voice?: VoiceId;
  /** Qué pide esa frase (`SILENCE`). */
  role?: Role;
  /** Segundo de la fase en que se dice; si falta, al empezarla. */
  voiceAt?: number;
  /** Pasos intermedios (zonas de un recorrido, recordatorios), en segundos desde el inicio de la fase. */
  steps: Step[];
  /** Si la fase pide los ojos cerrados. */
  eyesClosed: boolean;
  /** Segundos iniciales en que se enseña la indicación (la voz explica) antes del círculo. */
  lead?: number;
  /** Frase que suena al acabar la última parte (la despedida), antes del formulario. */
  endVoice?: VoiceId;
}

/** Diez minutos como mínimo: con menos no hay sitio para la voz y para practicar en silencio. */
export const DURATIONS = [10, 15, 20] as const;

/**
 * Una frase de un guion: cuál es, qué pide y lo que se ve en pantalla cuando toca. El texto
 * en pantalla se lee del idioma vigente al pedirlo (la voz sigue en español: hace de subtítulo).
 */
export interface Line { id: VoiceId; role: Role; readonly text: string }
type Spec = [VoiceId, Role];
const lines = (list: Spec[], texts: () => Record<string, string>): Line[] => list.map(([id, role]) => ({ id, role, get text() { return texts()[id]; } }));

const INTENTIONS: Line[] = lines([
  ['intention_1', 'reflection'],
  ['intention_2', 'reflection'],
  ['intention_3', 'reflection'],
  ['intention_4', 'reflection'],
  ['intention_5', 'reflection'],
  ['intention_6', 'reflection'],
  ['intention_7', 'reflection'],
  ['intention_8', 'reflection'],
], () => L.meditate.intentions);

const REMINDERS: Line[] = lines([
  ['reminder_1', 'focus'],
  ['reminder_2', 'focus'],
  ['reminder_3', 'focus'],
  ['reminder_4', 'focus'],
  ['reminder_5', 'focus'],
  ['reminder_6', 'focus'],
  ['reminder_7', 'focus'],
  ['reminder_8', 'focus'],
  ['reminder_9', 'focus'],
  ['reminder_10', 'focus'],
  ['reminder_11', 'focus'],
], () => L.meditate.reminders);

/** Recordatorios que hablan de la respiración: sólo valen cuando el apoyo es la respiración. */
const BREATH_ONLY: ReadonlySet<VoiceId> = new Set<VoiceId>(['reminder_1', 'reminder_2', 'reminder_3', 'reminder_4', 'reminder_6', 'reminder_11']);

const FAREWELLS: VoiceId[] = ['farewell', 'farewell_2', 'farewell_3'];

/**
 * Variantes de la parte de cuerpo. Cada una es un guion: su explicación y sus indicaciones,
 * cada frase con su papel. Los recorridos (zonas, puntos de la postura) van siempre enteros.
 */
interface BodyVariant { kind: PhaseKind; readonly title: string; eyesClosed: boolean; script: Line[] }
type BodyKind = keyof typeof L.meditate.bodies;
const body = (kind: BodyKind, script: Spec[]): BodyVariant => ({
  kind, eyesClosed: true, script: lines(script, () => L.meditate.bodies[kind].lines),
  get title() { return L.meditate.bodies[kind].title; },
});
const BODIES: BodyVariant[] = [
  body('settle', [
    ['settle', 'explain'],
    ['settle_feet', 'place'],
    ['scan_2', 'place'],
    ['scan_3', 'place'],
    ['settle_hands', 'place'],
    ['scan_5', 'place'],
    ['scan_6', 'place'],
  ]),
  body('scan', [
    ['scan', 'explain'],
    ['scan_1', 'place'],
    ['scan_2', 'place'],
    ['scan_3', 'place'],
    ['scan_4', 'place'],
    ['scan_5', 'place'],
    ['scan_6', 'place'],
  ]),
  body('sounds', [
    ['sounds', 'practice'],
    ['sounds_step', 'practice'],
  ]),
  body('posture', [
    ['posture', 'explain'],
    ['posture_1', 'adjust'],
    ['posture_2', 'adjust'],
    ['posture_3', 'adjust'],
    ['posture_4', 'adjust'],
    ['posture_5', 'adjust'],
  ]),
  body('weight', [
    ['weight', 'explain'],
    ['weight_support', 'practice'],
    ['weight_still', 'practice'],
  ]),
  body('breath_body', [
    ['breath_body', 'practice'],
    ['breath_body_step', 'practice'],
  ]),
];

/** Variantes del apoyo de la parte principal. Tras su frase, y tras cada recordatorio, se practica. */
interface FocusVariant { voice: VoiceId; readonly cue: string; eyesClosed: boolean; /** El apoyo es la respiración. */ breath: boolean }
type FocusId = keyof typeof L.meditate.focuses;
const focusOf = (voice: FocusId & VoiceId, eyesClosed: boolean, breath: boolean): FocusVariant => ({ voice, eyesClosed, breath, get cue() { return L.meditate.focuses[voice]; } });
const FOCUSES: FocusVariant[] = [
  focusOf('breath_nose', true, true),
  focusOf('breath_belly', true, true),
  focusOf('breath_count', true, true),
  focusOf('breath_cycle', true, true),
  focusOf('breath_count_in', true, true),
  focusOf('gaze', false, false),
  focusOf('mind', true, false),
];
const focusScript = (f: FocusVariant, reminders: Line[]): Line[] => [{ id: f.voice, role: 'focus', get text() { return f.cue; } }, ...reminders];

function pick<T>(r: () => number, list: readonly T[]): T { return list[Math.floor(r() * list.length)]; }
function shuffle<T>(r: () => number, list: readonly T[]): T[] { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/**
 * Lo que dura cada frase de la voz (medido de los MP3, el mayor de las dos voces;
 * `tools/voice_durations.py`). Sin voz una frase no ocupa tiempo: sólo se ve en pantalla.
 */
const DUR = DURATIONS_JSON as Record<VoiceId, number>;
export function lineDuration(id: VoiceId | undefined, voice = true): number { return voice && id ? DUR[id] : 0; }

type Said = Pick<Line, 'id' | 'role'>;

/** Lo que suman las frases de un guion, sus silencios al mínimo y el margen de esos silencios. */
function measure(script: readonly Said[], voice: boolean): { said: number; least: number; room: number } {
  let said = 0, least = 0, room = 0;
  for (const l of script) { said += lineDuration(l.id, voice); least += SILENCE[l.role].min; room += SILENCE[l.role].max - SILENCE[l.role].min; }
  return { said, least, room };
}

/** Entre cuánto y cuánto puede durar un guion: sus frases más sus silencios al mínimo y al máximo. */
export function span(script: readonly Said[], voice = true): Span {
  const m = measure(script, voice);
  return { min: Math.ceil(m.said + m.least), max: Math.floor(m.said + m.least + m.room) };
}

/**
 * Cuánto hay que estirar los silencios de un guion para que ocupe `seconds`: 0 = todos al
 * mínimo, 1 = todos al máximo. Negativo: no cabe.
 */
export function stretch(script: readonly Said[], seconds: number, voice = true): number {
  const m = measure(script, voice);
  return m.room > 0 ? (seconds - m.said - m.least) / m.room : 0;
}

/** El silencio tras una frase de ese papel cuando la sesión se estira `k`. */
export function silence(role: Role, k: number): number {
  return SILENCE[role].min + Math.max(0, k) * (SILENCE[role].max - SILENCE[role].min);
}

/**
 * Coloca las frases de un guion en `seconds`: cada una empieza cuando han acabado la
 * anterior y su silencio, todos estirados en la misma proporción. Devuelve el segundo en
 * que empieza cada frase.
 */
export function layout(script: readonly Said[], seconds: number, voice = true): number[] {
  const k = stretch(script, seconds, voice);
  const at: number[] = [];
  let t = 0;
  for (const l of script) {
    at.push(t <= 0 ? 0 : Math.ceil(t - 1e-6));
    t += lineDuration(l.id, voice) + silence(l.role, k);
  }
  return at;
}

const WELCOME: Said = { id: 'empecemos', role: 'welcome' };
const DEEP: Said = { id: 'deep_breaths', role: 'announce' };
const CLOSING: Said = { id: 'closing', role: 'announce' };
/** Lo que ocupa en toda sesión con voz lo que no es frase ni silencio: los dos círculos y el gong del final. */
const FIXED_S = 2 * CIRCLE_S + GONG_S;
/** Sin voz, las partes que no son práctica duran lo que se tarda en leerlas: la reflexión y «abre los ojos». */
const SILENT_OPENING_S = 45, SILENT_OPEN_EYES_S = 12;
/** Margen para los redondeos a segundos enteros al comprobar que una combinación cabe. */
const ROUNDING_S = 3;

/**
 * Plan de una sesión de `minutes` minutos. La misma semilla da el mismo plan (pruebas).
 * El azar elige el contenido (reflexión, variante de cuerpo, apoyo, recordatorios,
 * despedida) entre lo que cabe entero; los tiempos salen del modelo, sin azar.
 */
export function makePlan(minutes: number, seed = Date.now(), voice = true): Phase[] {
  const r = rng(seed);
  const total = minutes * 60;

  // La sesión entera como un solo guion, y el tiempo que tiene para sus frases y silencios.
  // Sin voz, las partes que no son práctica tienen duración fija y sólo se reparte la práctica.
  const session = (intent: Line, practice: readonly Said[]): Said[] => (voice ? [WELCOME, intent, DEEP, ...practice, CLOSING] : [...practice]);
  const room = voice ? total - FIXED_S : total - SILENT_OPENING_S - SILENT_OPEN_EYES_S - 2 * CIRCLE_S;
  const fits = (intent: Line, practice: readonly Said[]) => span(session(intent, practice), voice).min + ROUNDING_S <= room;

  // Contenido: al azar entre lo que cabe entero. Si nada cupiera (no debería), lo más corto.
  const shuffled = shuffle(r, REMINDERS);
  const shortest = [...REMINDERS].filter((l) => !BREATH_ONLY.has(l.id)).sort((a, b) => DUR[a.id] - DUR[b.id])[0];
  const smallest = [...BODIES].sort((a, b) => span(a.script, voice).min - span(b.script, voice).min)[0];
  const intents = shuffle(r, INTENTIONS), focuses = shuffle(r, FOCUSES);
  let intent = intents.find((i) => focuses.some((f) => fits(i, [...smallest.script, ...focusScript(f, [shortest])])));
  let focus = intent ? focuses.find((f) => fits(intent!, [...smallest.script, ...focusScript(f, [shortest])])) : undefined;
  if (!intent || !focus) {
    intent = [...INTENTIONS].sort((a, b) => DUR[a.id] - DUR[b.id])[0];
    focus = [...FOCUSES].sort((a, b) => DUR[a.voice] - DUR[b.voice])[0];
  }
  // Los recordatorios que encajan con el apoyo elegido, en el orden que ha dado el azar.
  const reminders = shuffled.filter((l) => focus!.breath || !BREATH_ONLY.has(l.id));
  const withBody = (b: BodyVariant, n: number): Line[] => [...b.script, ...focusScript(focus!, reminders.slice(0, n))];
  // Si con el primer recordatorio al azar no cupiera ningún cuerpo, va el más corto.
  if (!fits(intent, withBody(smallest, 1))) {
    const k = reminders.findIndex((x) => x.id === shortest.id);
    if (k > 0) { reminders.splice(k, 1); reminders.unshift(shortest); }
  }
  const bodies = BODIES.filter((b) => fits(intent!, withBody(b, 1)));
  const body = bodies.length ? pick(r, bodies) : smallest;

  // Recordatorios: los que dejan el estiramiento de la sesión más cerca de la mitad.
  let n = 1;
  const off = (count: number) => Math.abs(stretch(session(intent!, withBody(body, count)), room, voice) - 0.5);
  for (let count = 2; count <= reminders.length && fits(intent, withBody(body, count)); count++) if (off(count) < off(n)) n = count;
  const practice = withBody(body, n);
  const k = stretch(session(intent, practice), room, voice);

  // Las partes que no son práctica, con sus silencios estirados como los demás.
  const voiceAt = voice ? Math.ceil(DUR.empecemos + silence('welcome', k)) : undefined;
  const opening = voice ? Math.ceil(DUR.empecemos + silence('welcome', k) + DUR[intent.id] + silence('reflection', k)) : SILENT_OPENING_S;
  const deepLead = voice ? Math.ceil(DUR.deep_breaths + silence('announce', k)) : 0;
  const open = voice ? Math.ceil(GONG_S + DUR.closing + silence('announce', k)) : SILENT_OPEN_EYES_S;

  // La práctica (cuerpo y parte principal) ocupa el resto, colocada como un solo guion.
  const main = total - opening - deepLead - CIRCLE_S - open - CIRCLE_S;
  const at = layout(practice, main, voice);
  const split = body.script.length;
  const bodySeconds = at[split];
  const steps = (from: number, to: number, origin: number): Step[] => practice.slice(from, to).map((l, i) => ({ at: at[from + i] - origin, text: l.text, voice: l.id, role: l.role }));

  const phases: Phase[] = [];
  phases.push({ kind: 'intention', title: L.meditate.phaseIntention, seconds: opening, cue: intent.text, voice: intent.id, role: intent.role, voiceAt, steps: [], eyesClosed: false });
  phases.push({ kind: 'deep_breaths', title: L.meditate.phaseDeepBreaths, seconds: deepLead + CIRCLE_S, lead: deepLead, cue: L.meditate.cueDeepBreaths, voice: 'deep_breaths', role: 'announce', steps: [], eyesClosed: false });
  phases.push({ kind: body.kind, title: body.title, seconds: bodySeconds, cue: body.script[0].text, voice: body.script[0].id, role: body.script[0].role, steps: steps(1, split, 0), eyesClosed: body.eyesClosed });
  phases.push({ kind: 'breath', title: focus.voice === 'gaze' ? L.meditate.phaseGaze : focus.voice === 'mind' ? L.meditate.phaseMind : L.meditate.phaseBreath, seconds: main - bodySeconds, cue: focus.cue, voice: focus.voice, role: 'focus', steps: steps(split + 1, practice.length, bodySeconds), eyesClosed: focus.eyesClosed });
  phases.push({ kind: 'open_eyes', title: L.meditate.phaseOpenEyes, seconds: open, cue: L.meditate.cueOpenEyes, voice: 'closing', role: 'announce', steps: [], eyesClosed: false });
  phases.push({ kind: 'closing_breaths', title: L.meditate.phaseClosingBreaths, seconds: CIRCLE_S, cue: L.meditate.cueClosingBreaths, steps: [], eyesClosed: false, endVoice: pick(r, FAREWELLS) });
  return phases;
}

export function planSeconds(plan: Phase[]): number { return plan.reduce((a, p) => a + p.seconds, 0); }

// ----- Diario de sesiones -----

export interface Session {
  id: number;
  started_at: number;
  ended_at: number | null;
  planned_seconds: number;
  done_seconds: number;
  feeling: number | null;
  unpleasant: boolean;
  notes: string;
}

interface Row { id: number; started_at: number; ended_at: number | null; planned_seconds: number; done_seconds: number; feeling: number | null; unpleasant: number; notes: string }
const map = (r: Row): Session => ({ ...r, unpleasant: r.unpleasant === 1 });

export function start(db: Database, plan: Phase[], now: number): number {
  db.run('INSERT INTO meditation_sessions(started_at, planned_seconds, plan) VALUES (?1, ?2, ?3)', [now, planSeconds(plan), JSON.stringify(plan.map((p) => p.kind))]);
  return db.scalar<number>('SELECT last_insert_rowid()')!;
}

export function finish(db: Database, id: number, o: { now: number; doneSeconds: number; feeling: number | null; unpleasant: boolean; notes: string }): void {
  db.run('UPDATE meditation_sessions SET ended_at = ?2, done_seconds = ?3, feeling = ?4, unpleasant = ?5, notes = ?6 WHERE id = ?1', [id, o.now, Math.max(0, Math.round(o.doneSeconds)), o.feeling, o.unpleasant ? 1 : 0, o.notes.trim()]);
}

/** Las notas se pueden cambiar después; la duración, cómo te sentiste y la bandera, no. */
export function setNotes(db: Database, id: number, notes: string): void {
  db.run('UPDATE meditation_sessions SET notes = ?2 WHERE id = ?1', [id, notes.trim()]);
}

/** Borra una sesión (registro por error, prueba). Los totales se recalculan. */
export function remove(db: Database, id: number): void {
  db.run('DELETE FROM meditation_sessions WHERE id = ?1', [id]);
}

/** Sesiones terminadas (con hora de fin), las más recientes primero. */
export function list(db: Database, limit = 100): Session[] {
  return db.all<Row>('SELECT id, started_at, ended_at, planned_seconds, done_seconds, feeling, unpleasant, notes FROM meditation_sessions WHERE ended_at IS NOT NULL ORDER BY started_at DESC LIMIT ?1', [limit]).map(map);
}

export function get(db: Database, id: number): Session | null {
  const r = db.all<Row>('SELECT id, started_at, ended_at, planned_seconds, done_seconds, feeling, unpleasant, notes FROM meditation_sessions WHERE id = ?1', [id])[0];
  return r ? map(r) : null;
}

/** Borra sesiones empezadas y nunca terminadas (la app se cerró a medias). */
export function discardUnfinished(db: Database): void {
  db.run('DELETE FROM meditation_sessions WHERE ended_at IS NULL');
}

/** Cuántas de las últimas `n` sesiones llevan la bandera de experiencia desagradable. */
export function unpleasantAmongLast(db: Database, n = 3): number {
  return db.scalar<number>('SELECT count(*) FROM (SELECT unpleasant FROM meditation_sessions WHERE ended_at IS NOT NULL ORDER BY started_at DESC LIMIT ?1) WHERE unpleasant = 1', [n]) ?? 0;
}

export function totals(db: Database): { sessions: number; minutes: number } {
  const r = db.all<{ n: number; s: number }>('SELECT count(*) AS n, coalesce(sum(done_seconds), 0) AS s FROM meditation_sessions WHERE ended_at IS NOT NULL')[0];
  return { sessions: r?.n ?? 0, minutes: Math.round((r?.s ?? 0) / 60) };
}

// ----- Preferencias (en la base cifrada, tabla settings) -----

export interface Prefs { minutes: number; voice: boolean; voiceName: VoiceName; vibrate: boolean; gong: boolean; background: string }
const DEFAULTS: Prefs = { minutes: 10, voice: true, voiceName: 'serena', vibrate: true, gong: true, background: '' };

export function prefs(db: Database): Prefs {
  const raw = db.scalar<string>("SELECT value FROM settings WHERE key = 'meditation_prefs'");
  if (!raw) return { ...DEFAULTS };
  try { const p = { ...DEFAULTS, ...(JSON.parse(raw) as Partial<Prefs>) }; if (!isVoiceName(p.voiceName)) p.voiceName = DEFAULTS.voiceName; if (!(DURATIONS as readonly number[]).includes(p.minutes)) p.minutes = DEFAULTS.minutes; return p; } catch { return { ...DEFAULTS }; }
}

export function setPrefs(db: Database, p: Partial<Prefs>): Prefs {
  const next = { ...prefs(db), ...p };
  db.run("INSERT INTO settings(key, value) VALUES ('meditation_prefs', ?1) ON CONFLICT(key) DO UPDATE SET value = excluded.value", [JSON.stringify(next)]);
  return next;
}

type FeelingKey = keyof typeof L.meditate.feelings;
/** El número es lo que se guarda en la base; la etiqueta se lee del idioma vigente. */
const feeling = (value: number, key: FeelingKey): { value: number; readonly label: string } => ({ value, get label() { return L.meditate.feelings[key]; } });
export const FEELINGS: { value: number; readonly label: string }[] = [
  feeling(2, 'calmer'),
  feeling(1, 'calmish'),
  feeling(0, 'same'),
  feeling(-1, 'restless'),
  feeling(-2, 'worse'),
];

export function feelingLabel(v: number | null): string {
  return FEELINGS.find((f) => f.value === v)?.label ?? L.meditate.feelingNone;
}
