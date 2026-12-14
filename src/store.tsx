import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { collection, doc, getDocs, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, firebaseAktiv } from './firebase';

/** Gemeinsames Gruppenkonto in Firebase; sein Passwort ist das zentrale Seitenpasswort. */
const GRUPPEN_EMAIL = import.meta.env.VITE_GRUPPEN_EMAIL || 'gruppe@fapla.app';
/** Nur für den lokalen Modus ohne Firebase: SHA-256 des Seitenpassworts */
const PASSWORT_HASH = '3769d3a71e7b32b044bea5ec058e85a581cee261b3ddf58be4e74540dce4e4d3';
const FREI_SCHLUESSEL = 'fapla:v1:frei';

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const NUTZER = ['Merges', 'Hannes', 'Manu', 'Marie'] as const;
export type Nutzer = (typeof NUTZER)[number];

/** Phase-6-Fächer: Abstand in Tagen bis zur nächsten Abfrage, wenn eine Karte in Fach n landet. */
export const FACH_INTERVALL = [0, 1, 2, 4, 8, 16, 32]; // Index 0 = neu, 1–6 = Fächer
export const ANZAHL_FAECHER = 6;

export interface KartenStand {
  fach: number; // 0 = neu, 1–6
  faellig: string; // ISO-Datum (YYYY-MM-DD)
  richtig: number;
  falsch: number;
  zuletzt?: string;
}

export interface Fortschritt {
  gelesen: Record<string, boolean>; // Kapitel-Nr
  karten: Record<string, KartenStand>;
  kartenMarkiert: Record<string, boolean>;
  formelFavoriten: Record<string, boolean>;
  aufgaben: Record<string, { geloest: boolean; versuche: number; zuletzt: string }>;
  lerntage: Record<string, number>; // Datum -> Anzahl Aktionen
  /** Änderungszeit je Eintrag ("karten:k1-001" → ms). Grundlage für verlustfreies Zusammenführen. */
  zeit: Record<string, number>;
}

const MAPS = ['gelesen', 'karten', 'kartenMarkiert', 'formelFavoriten', 'aufgaben'] as const;
type MapName = (typeof MAPS)[number];

export const leer = (): Fortschritt => ({ gelesen: {}, karten: {}, kartenMarkiert: {}, formelFavoriten: {}, aufgaben: {}, lerntage: {}, zeit: {} });

const SCHLUESSEL = (n: string) => `fapla:v1:${n}`;
const NUTZER_SCHLUESSEL = 'fapla:v1:nutzer';

export const heute = () => new Date().toISOString().slice(0, 10);
export function plusTage(tage: number): string {
  const d = new Date();
  d.setDate(d.getDate() + tage);
  return d.toISOString().slice(0, 10);
}

function normalisiere(x: Partial<Fortschritt> | null | undefined): Fortschritt {
  const l = leer();
  if (!x) return l;
  for (const k of [...MAPS, 'lerntage', 'zeit'] as const) (l as unknown as Record<string, unknown>)[k] = { ...((x as Record<string, unknown>)[k] as object) };
  return l;
}

export function ladeFortschritt(n: string): Fortschritt {
  try {
    const raw = localStorage.getItem(SCHLUESSEL(n));
    return raw ? normalisiere(JSON.parse(raw)) : leer();
  } catch {
    return leer();
  }
}
const speichereLokal = (n: string, f: Fortschritt) => {
  try {
    localStorage.setItem(SCHLUESSEL(n), JSON.stringify(f));
  } catch {
    /* Speicher voll o. ä. – Cloud bleibt maßgeblich */
  }
};

/**
 * Führt zwei Stände ohne Datenverlust zusammen: Je Eintrag gewinnt die jüngere Änderung.
 * Einträge ohne Zeitstempel (alter Browser-Stand) werden behalten, wenn die andere Seite sie nicht kennt.
 * Lerntage: Maximum je Tag.
 */
export function zusammenfuehren(a: Fortschritt, b: Fortschritt): Fortschritt {
  const r = leer();
  for (const m of MAPS) {
    const keys = new Set([...Object.keys(a[m]), ...Object.keys(b[m])]);
    for (const key of keys) {
      const z = `${m}:${key}`;
      const ta = a.zeit[z] ?? 0;
      const tb = b.zeit[z] ?? 0;
      let quelle: Fortschritt;
      if (ta === tb) {
        // gleich alt oder beide ohne Zeit: vorhandener Wert schlägt fehlenden, sonst der "weiter gelernte"
        if (!(key in a[m])) quelle = b;
        else if (!(key in b[m])) quelle = a;
        else if (m === 'karten') {
          const ka = a.karten[key], kb = b.karten[key];
          quelle = ka.richtig + ka.falsch >= kb.richtig + kb.falsch ? a : b;
        } else quelle = a[m][key] ? a : b;
      } else quelle = ta > tb ? a : b;
      if (key in quelle[m]) (r[m] as Record<string, unknown>)[key] = (quelle[m] as Record<string, unknown>)[key];
      const t = Math.max(ta, tb);
      if (t) r.zeit[z] = t;
    }
  }
  for (const [k, t] of Object.entries({ ...a.zeit, ...b.zeit })) if (!(k in r.zeit)) r.zeit[k] = Math.max(a.zeit[k] ?? 0, b.zeit[k] ?? 0, t);
  for (const d of new Set([...Object.keys(a.lerntage), ...Object.keys(b.lerntage)])) r.lerntage[d] = Math.max(a.lerntage[d] ?? 0, b.lerntage[d] ?? 0);
  return r;
}

/** Setzt Zeitstempel für alle Einträge, die sich zwischen alt und neu unterscheiden */
function stempeln(alt: Fortschritt, neu: Fortschritt) {
  const jetzt = Date.now();
  for (const m of MAPS as readonly MapName[]) {
    for (const key of new Set([...Object.keys(alt[m]), ...Object.keys(neu[m])])) {
      if (JSON.stringify((alt[m] as Record<string, unknown>)[key]) !== JSON.stringify((neu[m] as Record<string, unknown>)[key])) neu.zeit[`${m}:${key}`] = jetzt;
    }
  }
}

export type SyncStatus = 'lokal' | 'verbinde' | 'synchron' | 'offline' | 'fehler';

interface Ctx {
  nutzer: Nutzer | null;
  bereit: boolean;
  /** Firestore nutzbar (Gruppenkonto angemeldet) */
  online: boolean;
  frei: boolean;
  entsperren: (passwort: string) => Promise<void>;
  cloud: boolean;
  sync: SyncStatus;
  anmelden: (n: Nutzer) => Promise<void>;
  abmelden: () => void;
  f: Fortschritt;
  setze: (fn: (f: Fortschritt) => void) => void;
  ersetze: (f: Fortschritt) => void;
  gruppe: () => Promise<Record<string, Fortschritt>>;
}

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [nutzer, setNutzer] = useState<Nutzer | null>(() => {
    const n = localStorage.getItem(NUTZER_SCHLUESSEL);
    return (NUTZER as readonly string[]).includes(n ?? '') ? (n as Nutzer) : null;
  });
  const [uid, setUid] = useState<string | null>(null);
  const [bereit, setBereit] = useState(!firebaseAktiv);
  const [frei, setFrei] = useState(() => !firebaseAktiv && localStorage.getItem(FREI_SCHLUESSEL) === PASSWORT_HASH);
  const [sync, setSync] = useState<SyncStatus>(firebaseAktiv ? 'verbinde' : 'lokal');
  const [f, setF] = useState<Fortschritt>(() => (nutzer ? ladeFortschritt(nutzer) : leer()));
  const [cloudGeladen, setCloudGeladen] = useState(false);
  const letzterUpload = useRef('');
  const fRef = useRef(f);
  fRef.current = f;
  const [upTick, setUpTick] = useState(0);

  // Lokale Kopie immer mitschreiben (auch im Cloud-Modus als Sicherung)
  useEffect(() => {
    if (nutzer) speichereLokal(nutzer, f);
  }, [f, nutzer]);

  // Gruppenanmeldung: Firebase merkt sie sich im Browser, auch nach einem Neustart
  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (u) => {
      const ok = !!u && u.email?.toLowerCase() === GRUPPEN_EMAIL.toLowerCase();
      setUid(ok ? u!.uid : null);
      setFrei(ok);
      setBereit(true);
    });
  }, []);

  const entsperren = useCallback(async (passwort: string) => {
    if (auth) {
      await signInWithEmailAndPassword(auth, GRUPPEN_EMAIL, passwort);
      return;
    }
    const h = await sha256(passwort);
    if (h !== PASSWORT_HASH) throw Object.assign(new Error('falsch'), { code: 'auth/invalid-credential' });
    localStorage.setItem(FREI_SCHLUESSEL, h);
    setFrei(true);
  }, []);

  // Cloud-Dokument abonnieren und mit lokalem Stand zusammenführen
  useEffect(() => {
    if (!db || !uid || !nutzer) return;
    setSync('verbinde');
    const ref = doc(db, 'fortschritt', nutzer);
    return onSnapshot(
      ref,
      { includeMetadataChanges: true },
      (snap) => {
        setSync(snap.metadata.fromCache ? 'offline' : snap.metadata.hasPendingWrites ? 'verbinde' : 'synchron');
        if (snap.metadata.hasPendingWrites) return; // eigenes Echo
        const remote = normalisiere(snap.data()?.stand as Partial<Fortschritt>);
        const lokal = fRef.current;
        const m = zusammenfuehren(lokal, remote);
        const mJson = JSON.stringify(m);
        if (mJson !== JSON.stringify(lokal)) setF(m);
        // Hat dieses Gerät Neueres als die Cloud (z. B. ein anderes Gerät hat einen älteren Offline-Stand
        // hochgeladen), wird der zusammengeführte Stand erneut hochgeladen.
        if (mJson !== JSON.stringify(remote)) {
          letzterUpload.current = '';
          setUpTick((t) => t + 1);
        }
        // Erst hochladen, wenn der Server-Stand einmal da war – sonst könnte ein alter Offline-Stand ihn überschreiben
        if (!snap.metadata.fromCache) setCloudGeladen(true);
      },
      () => setSync('fehler'),
    );
  }, [uid, nutzer]);

  // Änderungen hochladen (gebündelt). Offline landen sie in der Firestore-Warteschlange.
  useEffect(() => {
    if (!db || !uid || !nutzer || !cloudGeladen) return;
    const json = JSON.stringify(f);
    if (json === letzterUpload.current) return;
    const t = setTimeout(() => {
      letzterUpload.current = json;
      setDoc(doc(db!, 'fortschritt', nutzer), { nutzer, stand: f, aktualisiert: serverTimestamp() }).catch(() => setSync('fehler'));
    }, 600);
    return () => clearTimeout(t);
  }, [f, uid, nutzer, cloudGeladen, upTick]);

  const anmelden = useCallback(async (n: Nutzer) => {
    localStorage.setItem(NUTZER_SCHLUESSEL, n);
    setCloudGeladen(false);
    letzterUpload.current = '';
    setNutzer(n);
    setF(ladeFortschritt(n));
  }, []);
  const abmelden = useCallback(() => {
    localStorage.removeItem(NUTZER_SCHLUESSEL);
    setCloudGeladen(false);
    setNutzer(null);
  }, []);
  const setze = useCallback((fn: (f: Fortschritt) => void) => {
    setF((alt) => {
      const neu: Fortschritt = structuredClone(alt);
      fn(neu);
      stempeln(alt, neu);
      const t = heute();
      neu.lerntage[t] = (neu.lerntage[t] ?? 0) + 1;
      return neu;
    });
  }, []);
  // Import: wird mit dem aktuellen Stand zusammengeführt, nichts geht verloren
  const ersetze = useCallback((neu: Fortschritt) => setF((alt) => zusammenfuehren(alt, normalisiere(neu))), []);

  const gruppe = useCallback(async () => {
    const r: Record<string, Fortschritt> = {};
    if (db && uid) {
      try {
        const s = await getDocs(collection(db, 'fortschritt'));
        s.forEach((d) => {
          r[d.id] = normalisiere(d.data().stand);
        });
        return r;
      } catch {
        /* fällt auf lokale Daten zurück */
      }
    }
    for (const n of NUTZER) r[n] = ladeFortschritt(n);
    return r;
  }, [uid]);

  const wert = useMemo(
    () => ({ nutzer, bereit, online: !!uid, frei, entsperren, cloud: firebaseAktiv, sync, anmelden, abmelden, f, setze, ersetze, gruppe }),
    [nutzer, bereit, uid, frei, entsperren, sync, anmelden, abmelden, f, setze, ersetze, gruppe],
  );
  return <StoreCtx.Provider value={wert}>{children}</StoreCtx.Provider>;
}

export function useStore(): Ctx {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('StoreProvider fehlt');
  return c;
}

/** Bewertungsstufen beim Lernen */
export type Stufe = 'nicht' | 'unsicher' | 'gewusst' | 'leicht';
export const STUFEN: { id: Stufe; text: string; taste: string; info: string }[] = [
  { id: 'nicht', text: 'Nicht gewusst', taste: '1', info: 'zurück in Fach 1, heute noch einmal' },
  { id: 'unsicher', text: 'Unsicher', taste: '2', info: 'bleibt im Fach, morgen wieder' },
  { id: 'gewusst', text: 'Gewusst', taste: '3', info: 'ein Fach weiter' },
  { id: 'leicht', text: 'Sehr leicht', taste: '4', info: 'zwei Fächer weiter' },
];

/** Phase-6-Logik mit vier Stufen. Neue Karten zählen als Fach 1. */
export function bewerteKarte(stand: KartenStand | undefined, stufe: Stufe | boolean): KartenStand {
  const st: Stufe = stufe === true ? 'gewusst' : stufe === false ? 'nicht' : stufe;
  const s = stand ?? { fach: 0, faellig: heute(), richtig: 0, falsch: 0 };
  const basis = Math.max(1, s.fach);
  const fach =
    st === 'nicht' ? 1 : st === 'unsicher' ? basis : Math.min(ANZAHL_FAECHER, basis + (st === 'leicht' ? 2 : 1));
  const faellig = st === 'nicht' ? heute() : st === 'unsicher' ? plusTage(1) : plusTage(FACH_INTERVALL[fach]);
  const richtig = st === 'gewusst' || st === 'leicht';
  return {
    fach,
    faellig,
    richtig: s.richtig + (richtig ? 1 : 0),
    falsch: s.falsch + (richtig ? 0 : 1),
    zuletzt: heute(),
  };
}

export const istFaellig = (s: KartenStand | undefined) => !s || s.faellig <= heute();
