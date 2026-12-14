import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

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
}

const leer = (): Fortschritt => ({ gelesen: {}, karten: {}, kartenMarkiert: {}, formelFavoriten: {}, aufgaben: {}, lerntage: {} });

const SCHLUESSEL = (n: string) => `fapla:v1:${n}`;
const NUTZER_SCHLUESSEL = 'fapla:v1:nutzer';

export const heute = () => new Date().toISOString().slice(0, 10);
export function plusTage(tage: number): string {
  const d = new Date();
  d.setDate(d.getDate() + tage);
  return d.toISOString().slice(0, 10);
}

export function ladeFortschritt(n: string): Fortschritt {
  try {
    const raw = localStorage.getItem(SCHLUESSEL(n));
    return raw ? { ...leer(), ...JSON.parse(raw) } : leer();
  } catch {
    return leer();
  }
}

interface Ctx {
  nutzer: Nutzer | null;
  anmelden: (n: Nutzer) => void;
  abmelden: () => void;
  f: Fortschritt;
  setze: (fn: (f: Fortschritt) => void) => void;
  ersetze: (f: Fortschritt) => void;
}

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [nutzer, setNutzer] = useState<Nutzer | null>(() => {
    const n = localStorage.getItem(NUTZER_SCHLUESSEL);
    return (NUTZER as readonly string[]).includes(n ?? '') ? (n as Nutzer) : null;
  });
  const [f, setF] = useState<Fortschritt>(() => (nutzer ? ladeFortschritt(nutzer) : leer()));

  useEffect(() => {
    if (nutzer) localStorage.setItem(SCHLUESSEL(nutzer), JSON.stringify(f));
  }, [f, nutzer]);

  const anmelden = useCallback((n: Nutzer) => {
    localStorage.setItem(NUTZER_SCHLUESSEL, n);
    setNutzer(n);
    setF(ladeFortschritt(n));
  }, []);
  const abmelden = useCallback(() => {
    localStorage.removeItem(NUTZER_SCHLUESSEL);
    setNutzer(null);
  }, []);
  const setze = useCallback((fn: (f: Fortschritt) => void) => {
    setF((alt) => {
      const neu: Fortschritt = structuredClone(alt);
      fn(neu);
      const t = heute();
      neu.lerntage[t] = (neu.lerntage[t] ?? 0) + 1;
      return neu;
    });
  }, []);
  const ersetze = useCallback((neu: Fortschritt) => setF({ ...leer(), ...neu }), []);

  const wert = useMemo(() => ({ nutzer, anmelden, abmelden, f, setze, ersetze }), [nutzer, anmelden, abmelden, f, setze, ersetze]);
  return <StoreCtx.Provider value={wert}>{children}</StoreCtx.Provider>;
}

export function useStore(): Ctx {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('StoreProvider fehlt');
  return c;
}

/** Phase-6-Logik: richtig → ein Fach weiter, falsch → zurück in Fach 1 */
export function bewerteKarte(stand: KartenStand | undefined, richtig: boolean): KartenStand {
  const s = stand ?? { fach: 0, faellig: heute(), richtig: 0, falsch: 0 };
  // Neue Karten zählen als Fach 1; gewusst = ein Fach weiter
  const fach = richtig ? Math.min(ANZAHL_FAECHER, Math.max(1, s.fach) + 1) : 1;
  return {
    fach,
    faellig: richtig ? plusTage(FACH_INTERVALL[fach]) : heute(),
    richtig: s.richtig + (richtig ? 1 : 0),
    falsch: s.falsch + (richtig ? 0 : 1),
    zuletzt: heute(),
  };
}

export const istFaellig = (s: KartenStand | undefined) => !s || s.faellig <= heute();
