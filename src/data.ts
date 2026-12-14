import { parse as parseYaml } from 'yaml';
import type { Aufgabe, Begriff, Formel, Kapitel, Karte } from './types';
import kapitelMeta from './kapitel-meta.json';

// Inhalte werden zur Build-Zeit aus dem Repo eingelesen.
// Echte Inhalte: /content/** und /data/lernen/**. Solange dort nichts liegt, greift src/demo/.
const echteKapitel = import.meta.glob('/content/kapitel/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const echteJson = import.meta.glob('/content/*.json', { import: 'default', eager: true }) as Record<string, unknown>;
const echteLernen = import.meta.glob('/data/lernen/kapitel-*.json', { import: 'default', eager: true }) as Record<string, unknown>;
const demoKapitel = import.meta.glob('/src/demo/content/kapitel/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const demoJson = import.meta.glob('/src/demo/content/*.json', { import: 'default', eager: true }) as Record<string, unknown>;
const demoLernen = import.meta.glob('/src/demo/data/lernen/kapitel-*.json', { import: 'default', eager: true }) as Record<string, unknown>;

export const istDemo = Object.keys(echteKapitel).length === 0 && Object.keys(echteLernen).length === 0;

const kapitelDateien = Object.keys(echteKapitel).length ? echteKapitel : demoKapitel;
const jsonDateien = Object.keys(echteJson).length ? echteJson : demoJson;
const lernDateien = Object.keys(echteLernen).length ? echteLernen : demoLernen;

function jsonDatei<T>(name: string): T[] {
  const key = Object.keys(jsonDateien).find((k) => k.endsWith('/' + name));
  const v = key ? jsonDateien[key] : [];
  return Array.isArray(v) ? (v as T[]) : [];
}

function frontMatter(raw: string): { meta: Record<string, unknown>; body: string } {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: raw };
  try {
    return { meta: (parseYaml(m[1]) as Record<string, unknown>) ?? {}, body: m[2] };
  } catch {
    return { meta: {}, body: m[2] };
  }
}

// ---- Kapitel ----
const geparst = new Map<number, Kapitel>();
for (const [pfad, raw] of Object.entries(kapitelDateien)) {
  const { meta, body: rohBody } = frontMatter(raw);
  const h1 = rohBody.match(/^\s*#\s+([^\n]*)\n/);
  const body = h1 ? rohBody.slice(h1[0].length) : rohBody;
  const nr = Number(meta.nummer ?? pfad.match(/kap(\d+)/)?.[1]);
  if (!nr) continue;
  geparst.set(nr, {
    id: String(meta.id ?? `kap${nr}`),
    nummer: nr,
    titel: String(meta.titel ?? `Kapitel ${nr}`),
    termin: meta.termin ? String(meta.termin) : undefined,
    quelle: meta.quelle ? String(meta.quelle) : undefined,
    lernziele: Array.isArray(meta.lernziele) ? meta.lernziele.map(String) : [],
    body,
    titelAnker: h1 ? slug(h1[1].replace(/[*_`]/g, '')) : undefined,
    status: 'inhalt',
  });
}

type Meta = { nr: number; titel: string; termin: string; status: string; lernziele: string[] };
export const kapitel: Kapitel[] = (kapitelMeta as Meta[]).map((m) =>
  geparst.get(m.nr) ?? {
    id: `kap${m.nr}`,
    nummer: m.nr,
    titel: m.titel,
    termin: m.termin,
    lernziele: m.lernziele,
    body: '',
    status: m.status === 'fehlt' ? 'fehlt' : 'geplant',
  },
);
// Kapitel, die nur als Datei existieren (z. B. später Kap. 11)
for (const k of geparst.values()) if (!kapitel.find((x) => x.nummer === k.nummer)) kapitel.push(k);
kapitel.sort((a, b) => a.nummer - b.nummer);

export const kapitelNach = (nr: number) => kapitel.find((k) => k.nummer === nr);

// ---- Begriffe, Formeln ----
export const begriffe: Begriff[] = jsonDatei<Begriff>('begriffe.json').sort((a, b) => a.begriff.localeCompare(b.begriff, 'de'));
export const begriffNach = new Map(begriffe.map((b) => [b.id, b]));
export const formeln: Formel[] = jsonDatei<Formel>('formeln.json').sort((a, b) => a.kapitel - b.kapitel);
export const formelNach = new Map(formeln.map((f) => [f.id, f]));

// ---- Karten und Aufgaben ----
interface LernDatei {
  kapitel: number;
  karten?: Omit<Karte, 'kapitel'>[];
  aufgaben?: Omit<Aufgabe, 'kapitel'>[];
}
export const karten: Karte[] = [];
export const aufgaben: Aufgabe[] = [];
for (const d of Object.values(lernDateien) as LernDatei[]) {
  for (const k of d.karten ?? []) karten.push({ ...k, kapitel: d.kapitel });
  for (const a of d.aufgaben ?? []) aufgaben.push({ ...a, kapitel: d.kapitel });
}
// Übungen aus content/uebungen.json (anderes Format) angleichen
interface Uebung {
  id: string; kapitel: number; typ: string; titel: string; aufgabe: string;
  daten?: unknown; loesung?: unknown; schritte?: string[]; quelle?: string; formeln?: string[];
  paare?: { links: string; rechts: string }[]; optionen?: string[]; korrekt?: number[];
  aussagen?: { aussage: string; korrekt: boolean; begruendung?: string }[]; elemente?: string[];
}
for (const u of jsonDatei<Uebung>('uebungen.json')) {
  if (aufgaben.find((a) => a.id === u.id)) continue;
  aufgaben.push({
    id: u.id, kapitel: u.kapitel, typ: u.typ === 'quiz' ? 'multiple-choice' : u.typ, titel: u.titel, aufgabe: u.aufgabe,
    formeln: u.formeln, quelle: u.quelle, daten: u.daten, paare: u.paare, optionen: u.optionen, korrekt: u.korrekt,
    aussagen: u.aussagen, elemente: u.elemente, loesungsweg: u.schritte,
    ergebnis: u.loesung == null ? undefined : typeof u.loesung === 'string' ? u.loesung : JSON.stringify(u.loesung),
  });
}
karten.sort((a, b) => a.kapitel - b.kapitel || a.id.localeCompare(b.id));
aufgaben.sort((a, b) => a.kapitel - b.kapitel || a.id.localeCompare(b.id));

/** Slug-Regel, identisch mit der im Zusammenfassungs-Thread */
export function slug(s: string): string {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Link-Ziele für Querverweise */
export function begriffLink(id: string): string {
  const b = begriffNach.get(id);
  if (!b) return `#/begriffe?b=${encodeURIComponent(id)}`;
  return `#/kapitel/${b.kapitel}${b.abschnitt ? `?a=${encodeURIComponent(b.abschnitt)}` : ''}`;
}
export const formelLink = (id: string) => `#/formeln?f=${encodeURIComponent(id)}`;
export const aufgabeLink = (id: string) => `#/aufgaben?u=${encodeURIComponent(id)}`;
