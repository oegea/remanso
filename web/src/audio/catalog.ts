/**
 * Catálogo de sonidos sintetizados por la propia aplicación: ni ficheros ni licencias.
 * Cada sonido declara para qué usos se ofrece. Los textos evitan prometer efectos: la
 * evidencia apoya calmarse y dormir (música lenta, sonidos de naturaleza, ruido continuo);
 * para escribir sólo hay preferencia personal.
 */
import { L, fmt } from '../i18n';

export type Use = 'write' | 'calm' | 'sleep' | 'meditate';
export type Family = 'noise' | 'rain' | 'nature';
export type SoundId =
  | 'white' | 'pink' | 'brown' | 'grey'
  | 'rain_soft' | 'rain_heavy' | 'storm'
  | 'waves' | 'wind' | 'stream' | 'fire';

export interface Sound {
  id: SoundId;
  /** Nombre y descripción: se leen del idioma vigente (L.sounds.sounds). */
  readonly name: string;
  readonly desc: string;
  family: Family;
  uses: Use[];
}

const useOption = (key: Use) => ({ key, get label() { return L.sounds.uses[key]; } });
export const USES: { key: Use; readonly label: string }[] = [useOption('write'), useOption('calm'), useOption('sleep'), useOption('meditate')];

const familyOption = (key: Family) => ({ key, get label() { return L.sounds.families[key]; } });
export const FAMILIES: { key: Family; readonly label: string }[] = [familyOption('rain'), familyOption('nature'), familyOption('noise')];

const snd = (id: SoundId, family: Family, uses: Use[]): Sound => ({
  id, family, uses,
  get name() { return L.sounds.sounds[id].name; },
  get desc() { return L.sounds.sounds[id].desc; },
});

export const SOUNDS: Sound[] = [
  snd('rain_soft', 'rain', ['write', 'calm', 'sleep', 'meditate']),
  snd('rain_heavy', 'rain', ['calm', 'sleep']),
  snd('storm', 'rain', ['sleep', 'calm']),
  snd('waves', 'nature', ['calm', 'sleep', 'meditate']),
  snd('wind', 'nature', ['calm', 'sleep', 'meditate']),
  snd('stream', 'nature', ['write', 'calm', 'meditate']),
  snd('fire', 'nature', ['write', 'calm']),
  snd('brown', 'noise', ['write', 'sleep']),
  snd('pink', 'noise', ['write', 'sleep']),
  snd('grey', 'noise', ['write']),
  snd('white', 'noise', ['sleep']),
];

export function sound(id: SoundId): Sound {
  return SOUNDS.find((s) => s.id === id)!;
}

/** El siguiente de la lista filtrada por uso (o de toda la lista), en bucle. */
export function nextId(id: SoundId, use: Use | null = null): SoundId {
  const list = use ? SOUNDS.filter((s) => s.uses.includes(use)) : SOUNDS;
  const i = list.findIndex((s) => s.id === id);
  if (i < 0) return list[0].id;
  return list[(i + 1) % list.length].id;
}

export const TIMER_OPTIONS = [0, 30, 60, 90] as const;

/** «28 min», «1 h 05 min», «menos de un minuto». */
export function fmtRemaining(ms: number): string {
  const min = Math.ceil(ms / 60_000);
  if (min <= 0) return L.sounds.remainingLessThanMinute;
  if (min < 60) return fmt(L.sounds.remainingMinutes, { m: min });
  const h = Math.floor(min / 60), m = min % 60;
  return m === 0 ? fmt(L.sounds.remainingHours, { h }) : fmt(L.sounds.remainingHoursMinutes, { h, m: String(m).padStart(2, '0') });
}
