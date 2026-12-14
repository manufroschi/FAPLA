// Datenformate der Inhalte. Sie entsprechen den Formaten, die die Inhalts-Threads liefern:
// content/ (Zusammenfassungen, Begriffe, Formeln, Übungen) und data/lernen/ (Karteikarten, Aufgaben).

export interface Kapitel {
  id: string;
  nummer: number;
  titel: string;
  termin?: string;
  quelle?: string;
  lernziele: string[];
  body: string; // Markdown ohne Front-Matter und ohne führende H1
  titelAnker?: string; // Slug der entfernten H1, damit Links darauf weiter funktionieren
  status: 'inhalt' | 'geplant' | 'fehlt';
}

export interface Begriff {
  id: string;
  begriff: string;
  kapitel: number;
  abschnitt?: string;
  kurz: string;
  verwandt?: string[];
}

export interface Variable {
  symbol: string;
  bedeutung: string;
  einheit?: string;
}

export interface Formel {
  id: string;
  name: string;
  kapitel: number;
  abschnitt?: string;
  formel_text?: string;
  formel_latex?: string;
  variablen?: Variable[];
  hinweise?: string;
  beispiel?: { aufgabe?: string; rechnung?: string; ergebnis?: string } | null;
  quelle?: string;
  verwandt?: string[];
}

export type KartenTyp = 'begriff' | 'konzept' | 'analyse' | 'rechnung';

export interface Karte {
  id: string;
  kapitel: number;
  frage: string;
  antwort: string;
  typ?: KartenTyp | string;
  themen?: string[];
  lernziel?: string;
  formeln?: string[];
  folie?: number | null;
  buchabschnitt?: string;
  stichworte?: string[];
  ergaenzung?: boolean;
}

/** Einheitliche Aufgabe, zusammengeführt aus data/lernen (aufgaben) und content/uebungen.json */
export interface Aufgabe {
  id: string;
  kapitel: number;
  typ: string; // zuordnung | rechnung | multiple-choice | wahr-falsch | reihenfolge | freitext | quiz
  titel: string;
  aufgabe: string;
  themen?: string[];
  formeln?: string[];
  folie?: number | null;
  buchabschnitt?: string;
  stichworte?: string[];
  herkunft?: string;
  ergaenzung?: boolean;
  quelle?: string;
  // typabhängig
  paare?: { links: string; rechts: string }[];
  optionen?: string[];
  korrekt?: number[];
  erklaerung?: string;
  aussagen?: { aussage: string; korrekt: boolean; begruendung?: string }[];
  elemente?: string[];
  gegeben?: { groesse: string; wert: string }[];
  gesucht?: string;
  loesungsweg?: string[];
  ergebnis?: string;
  daten?: unknown;
}
