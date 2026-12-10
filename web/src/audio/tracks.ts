/**
 * Catálogo de pistas musicales (ficheros en `public/musica/`, licencia CC BY 4.0, ver
 * `public/musica/LICENSE.md`). Se sirven bajo demanda; «guardar para sin conexión» las
 * copia a la caché del navegador. Cada pista lleva para qué usos se ofrece y una frase.
 */
import type { Use } from './catalog';
import { L } from '../i18n';

export interface Track {
  id: string;
  /** Título y frase: se leen del idioma vigente (L.sounds.tracks). */
  readonly title: string;
  /** Nombre del fichero dentro de /musica/. */
  file: string;
  uses: Use[];
  /** Una frase sobre cómo suena. */
  readonly desc: string;
  /** Duración en segundos (orientativa; la real la da el fichero). */
  seconds: number;
}

type TrackId = keyof typeof L.sounds.tracks;
const trk = (id: TrackId, file: string, uses: Use[], seconds: number): Track => ({
  id, file, uses, seconds,
  get title() { return L.sounds.tracks[id].title; },
  get desc() { return L.sounds.tracks[id].desc; },
});

export const TRACKS: Track[] = [
  trk('pagina-en-blanco', 'pagina-en-blanco.mp3', ['write'], 183),
  trk('orilla', 'orilla.mp3', ['calm'], 224),
  trk('bajo-la-manta', 'bajo-la-manta.mp3', ['sleep'], 179),
  trk('cuerdas-de-nailon', 'cuerdas-de-nailon.mp3', ['write'], 180),
  trk('tarde-de-domingo', 'tarde-de-domingo.mp3', ['calm'], 199),
  trk('marea-baja', 'marea-baja.mp3', ['write'], 196),
  trk('templo', 'templo.mp3', ['meditate'], 179),
  trk('quietud', 'quietud.mp3', ['meditate'], 187),
];

export function track(id: string): Track | undefined {
  return TRACKS.find((t) => t.id === id);
}

export function trackUrl(t: Track): string {
  return `${import.meta.env.BASE_URL}musica/${t.file}`;
}

/** La siguiente pista de la lista filtrada por uso, en bucle. */
export function nextTrackId(id: string, use: Use | null = null): string | null {
  const list = use ? TRACKS.filter((t) => t.uses.includes(use)) : TRACKS;
  if (list.length === 0) return null;
  const i = list.findIndex((t) => t.id === id);
  return list[(i + 1) % list.length].id;
}

/** «3:24». */
export function fmtSeconds(s: number): string {
  const m = Math.floor(s / 60), sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}

const CACHE = 'remanso-musica-v1';

export async function isSaved(t: Track): Promise<boolean> {
  try { const c = await caches.open(CACHE); return (await c.match(trackUrl(t))) !== undefined; } catch { return false; }
}

export async function save(t: Track): Promise<boolean> {
  try { const c = await caches.open(CACHE); await c.add(trackUrl(t)); return true; } catch { return false; }
}

export async function unsave(t: Track): Promise<void> {
  try { const c = await caches.open(CACHE); await c.delete(trackUrl(t)); } catch { /* sin caché */ }
}

/** URL reproducible: desde la caché si está guardada (sirve sin conexión), si no la de red. */
export async function playableUrl(t: Track): Promise<string> {
  try {
    const c = await caches.open(CACHE);
    const res = await c.match(trackUrl(t));
    if (res) return URL.createObjectURL(await res.blob());
  } catch { /* sin caché */ }
  return trackUrl(t);
}
