import { useEffect, useMemo, useRef, useState } from 'react';
import { collection, deleteDoc, doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useStore } from '../store';
import { renderMarkdown } from '../markdown';
import LatexEditor from '../components/LatexEditor';

interface Notiz {
  id: string;
  titel: string;
  text: string;
  erstellt: number;
  geaendert: number;
}

const lokalSchluessel = (n: string) => `fapla:v1:notizen:${n}`;
const ladeLokal = (n: string): Notiz[] => {
  try {
    return JSON.parse(localStorage.getItem(lokalSchluessel(n)) ?? '[]');
  } catch {
    return [];
  }
};
const neueId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

/** Eigene Notizen je Person mit LaTeX. Online in Firestore (notizen/<Name>/eintraege), sonst im Browser. */
export default function Notizen() {
  const { nutzer, online } = useStore();
  const [liste, setListe] = useState<Notiz[]>(() => (nutzer ? ladeLokal(nutzer) : []));
  const [aktivId, setAktivId] = useState<string | null>(null);
  const [entwurf, setEntwurf] = useState<Notiz | null>(null);
  const [status, setStatus] = useState('');
  const [fehler, setFehler] = useState('');
  const timer = useRef<number>();

  // Laden: Firestore live, lokale Kopie als Sicherung
  useEffect(() => {
    if (!nutzer) return;
    if (!db || !online) {
      setListe(ladeLokal(nutzer));
      return;
    }
    return onSnapshot(
      collection(db, 'notizen', nutzer, 'eintraege'),
      (snap) => {
        const l = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Notiz, 'id'>) }));
        // Notizen, die nur im Browser liegen oder dort neuer sind (z. B. offline geschrieben), hochladen
        if (!snap.metadata.fromCache) {
          for (const n of ladeLokal(nutzer)) {
            const c = l.find((x) => x.id === n.id);
            if (!c || c.geaendert < n.geaendert) {
              const { id, ...daten } = n;
              setDoc(doc(db!, 'notizen', nutzer, 'eintraege', id), daten).catch(() => undefined);
              if (!c) l.push(n);
            }
          }
        }
        setListe(l);
        localStorage.setItem(lokalSchluessel(nutzer), JSON.stringify(l));
        setFehler('');
      },
      () => setFehler('Notizen konnten nicht online geladen werden. Sind die neuen Firestore-Regeln veröffentlicht? Bis dahin wird im Browser gespeichert.'),
    );
  }, [nutzer, online]);

  const sortiert = useMemo(() => [...liste].sort((a, b) => b.geaendert - a.geaendert), [liste]);

  const speichern = (n: Notiz) => {
    if (!nutzer) return;
    const lokal = [n, ...ladeLokal(nutzer).filter((x) => x.id !== n.id)];
    localStorage.setItem(lokalSchluessel(nutzer), JSON.stringify(lokal));
    if (db && online && !fehler) {
      const { id, ...daten } = n;
      setDoc(doc(db, 'notizen', nutzer, 'eintraege', id), daten)
        .then(() => setStatus('Gespeichert'))
        .catch(() => setStatus('Nur im Browser gespeichert'));
    } else {
      setListe(lokal);
      setStatus('Gespeichert (Browser)');
    }
  };

  const aendern = (teil: Partial<Notiz>) => {
    if (!entwurf) return;
    const n = { ...entwurf, ...teil, geaendert: Date.now() };
    setEntwurf(n);
    setStatus('…');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => speichern(n), 700);
  };

  const oeffnen = (n: Notiz) => {
    window.clearTimeout(timer.current);
    if (entwurf) speichern(entwurf);
    setAktivId(n.id);
    setEntwurf(n);
    setStatus('');
  };

  const neu = () => {
    const n: Notiz = { id: neueId(), titel: 'Neue Notiz', text: '', erstellt: Date.now(), geaendert: Date.now() };
    oeffnen(n);
    speichern(n);
  };

  const loeschen = (n: Notiz) => {
    if (!nutzer || !confirm(`„${n.titel}“ wirklich löschen?`)) return;
    localStorage.setItem(lokalSchluessel(nutzer), JSON.stringify(ladeLokal(nutzer).filter((x) => x.id !== n.id)));
    if (db && online && !fehler) deleteDoc(doc(db, 'notizen', nutzer, 'eintraege', n.id)).catch(() => undefined);
    else setListe((l) => l.filter((x) => x.id !== n.id));
    setAktivId(null);
    setEntwurf(null);
  };

  return (
    <div>
      <h1>Meine Notizen</h1>
      <p className="unter">Nur für dich, {nutzer}. Formeln schreibst du in LaTeX: $…$ im Text, $$…$$ abgesetzt. Alles wird automatisch gespeichert.</p>
      {fehler && <p className="fehler">{fehler}</p>}
      <div className="notizen-layout">
        <aside className="notizen-liste">
          <button className="primaer" onClick={neu}>
            + Neue Notiz
          </button>
          {sortiert.length === 0 && <p className="leer">Noch keine Notizen.</p>}
          <ul>
            {sortiert.map((n) => (
              <li key={n.id} className={n.id === aktivId ? 'aktiv' : ''}>
                <button onClick={() => oeffnen(n.id === aktivId && entwurf ? entwurf : n)}>
                  <strong>{(n.id === aktivId && entwurf ? entwurf.titel : n.titel) || 'Ohne Titel'}</strong>
                  <small>{new Date(n.geaendert).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })}</small>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <section className="notiz-bereich">
          {entwurf ? (
            <>
              <div className="notiz-kopf">
                <input className="notiz-titel" value={entwurf.titel} onChange={(e) => aendern({ titel: e.target.value })} placeholder="Titel" />
                <span className="klein">{status}</span>
                <button className="leise" onClick={() => loeschen(entwurf)}>
                  Löschen
                </button>
              </div>
              <LatexEditor wert={entwurf.text} setWert={(t) => aendern({ text: t })} zeilen={14} platzhalter={'z. B. Maschinenanzahl: $m = \\lceil T_K^* / T_V \\rceil$'} />
            </>
          ) : sortiert.length ? (
            <div className="notiz-uebersicht">
              {sortiert.slice(0, 6).map((n) => (
                <button key={n.id} className="notiz-karte" onClick={() => oeffnen(n)}>
                  <strong>{n.titel || 'Ohne Titel'}</strong>
                  <div className="md" dangerouslySetInnerHTML={{ __html: renderMarkdown(n.text.slice(0, 400)).html }} />
                </button>
              ))}
            </div>
          ) : (
            <p className="leer">Lege links eine Notiz an.</p>
          )}
        </section>
      </div>
    </div>
  );
}
