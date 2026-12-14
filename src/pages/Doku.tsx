import { useEffect, useMemo, useRef, useState } from 'react';
import { addDoc, collection, doc, limitToLast, onSnapshot, orderBy, query, serverTimestamp, updateDoc, type Timestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useStore } from '../store';
import { renderMarkdown } from '../markdown';
import LatexEditor from '../components/LatexEditor';

interface Eintrag {
  id: string;
  nutzer: string;
  text: string;
  zeit: number; // ms
  bearbeitet?: number;
  wartet?: boolean;
}

const LOKAL = 'fapla:v1:doku';
const ladeLokal = (): Eintrag[] => {
  try {
    return JSON.parse(localStorage.getItem(LOKAL) ?? '[]');
  } catch {
    return [];
  }
};

/** Gemeinsame Doku im Chat-Stil: alle vier schreiben, Einträge bleiben dauerhaft (kein Löschen). */
export default function Doku() {
  const { nutzer, online } = useStore();
  const [eintraege, setEintraege] = useState<Eintrag[]>(ladeLokal);
  const [text, setText] = useState('');
  const [suche, setSuche] = useState('');
  const [bearbeite, setBearbeite] = useState<Eintrag | null>(null);
  const [fehler, setFehler] = useState('');
  const ende = useRef<HTMLDivElement>(null);
  const cloud = !!db && online;

  useEffect(() => {
    if (!cloud) return;
    const q = query(collection(db!, 'doku'), orderBy('zeit'), limitToLast(500));
    return onSnapshot(
      q,
      { includeMetadataChanges: true },
      (snap) => {
        const l = snap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            nutzer: x.nutzer,
            text: x.text,
            zeit: (x.zeit as Timestamp | null)?.toMillis?.() ?? Date.now(),
            bearbeitet: x.bearbeitet,
            wartet: d.metadata.hasPendingWrites,
          };
        });
        setEintraege(l);
        localStorage.setItem(LOKAL, JSON.stringify(l.map(({ wartet: _w, ...r }) => r)));
        setFehler('');
      },
      () => setFehler('Die Gruppen-Doku konnte nicht geladen werden. Sind die neuen Firestore-Regeln veröffentlicht?'),
    );
  }, [cloud]);

  useEffect(() => {
    if (!suche) ende.current?.scrollIntoView({ block: 'end' });
  }, [eintraege.length, suche]);

  const senden = async () => {
    const t = text.trim();
    if (!t || !nutzer) return;
    if (bearbeite) {
      if (cloud) await updateDoc(doc(db!, 'doku', bearbeite.id), { text: t, bearbeitet: Date.now() }).catch(() => setFehler('Änderung nicht gespeichert.'));
      else {
        const l = eintraege.map((e) => (e.id === bearbeite.id ? { ...e, text: t, bearbeitet: Date.now() } : e));
        setEintraege(l);
        localStorage.setItem(LOKAL, JSON.stringify(l));
      }
      setBearbeite(null);
      setText('');
      return;
    }
    setText('');
    if (cloud) {
      addDoc(collection(db!, 'doku'), { nutzer, text: t, zeit: serverTimestamp() }).catch(() => {
        setFehler('Eintrag konnte nicht gespeichert werden. Text wiederhergestellt.');
        setText(t);
      });
    } else {
      const l = [...eintraege, { id: String(Date.now()), nutzer, text: t, zeit: Date.now() }];
      setEintraege(l);
      localStorage.setItem(LOKAL, JSON.stringify(l));
    }
  };

  const gefiltert = useMemo(() => {
    const q = suche.trim().toLowerCase();
    return q ? eintraege.filter((e) => e.text.toLowerCase().includes(q) || e.nutzer.toLowerCase().includes(q)) : eintraege;
  }, [eintraege, suche]);

  let letzterTag = '';
  return (
    <div className="doku">
      <h1>Gruppen-Doku</h1>
      <p className="unter">Gemeinsames Protokoll für alle vier: Absprachen, offene Fragen, Lösungswege. Einträge bleiben dauerhaft gespeichert. LaTeX mit $…$ und $$…$$.</p>
      {fehler && <p className="fehler">{fehler}</p>}
      <input className="suche" placeholder="In der Doku suchen …" value={suche} onChange={(e) => setSuche(e.target.value)} />
      <div className="doku-verlauf">
        {gefiltert.length === 0 && <p className="leer">{suche ? 'Nichts gefunden.' : 'Noch keine Einträge. Schreib den ersten!'}</p>}
        {gefiltert.map((e) => {
          const d = new Date(e.zeit);
          const tag = d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
          const neuerTag = tag !== letzterTag;
          letzterTag = tag;
          const eigen = e.nutzer === nutzer;
          return (
            <div key={e.id}>
              {neuerTag && <div className="doku-tag">{tag}</div>}
              <div className={`doku-eintrag ${eigen ? 'eigen' : ''}`}>
                <div className="doku-kopf">
                  <span className="avatar">{e.nutzer[0]}</span>
                  <strong>{e.nutzer}</strong>
                  <span className="klein">
                    {d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}
                    {e.bearbeitet ? ' · bearbeitet' : ''}
                    {e.wartet ? ' · wird gesendet …' : ''}
                  </span>
                  {eigen && (
                    <button
                      className="leise"
                      onClick={() => {
                        setBearbeite(e);
                        setText(e.text);
                      }}
                    >
                      Bearbeiten
                    </button>
                  )}
                </div>
                <div className="md" dangerouslySetInnerHTML={{ __html: renderMarkdown(e.text).html }} />
              </div>
            </div>
          );
        })}
        <div ref={ende} />
      </div>
      <div className="doku-eingabe">
        {bearbeite && (
          <p className="filter-hinweis">
            Du bearbeitest deinen Eintrag.{' '}
            <button
              className="leise"
              onClick={() => {
                setBearbeite(null);
                setText('');
              }}
            >
              Abbrechen
            </button>
          </p>
        )}
        <LatexEditor wert={text} setWert={setText} zeilen={3} platzhalter="Eintrag schreiben … (Strg+Enter zum Senden)" onStrgEnter={senden} vorschauImmer={false} />
        <button className="primaer" disabled={!text.trim()} onClick={senden}>
          {bearbeite ? 'Änderung speichern' : 'Eintragen'}
        </button>
      </div>
    </div>
  );
}
