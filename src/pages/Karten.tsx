import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { kapitel, karten } from '../data';
import type { Karte } from '../types';
import { ANZAHL_FAECHER, bewerteKarte, istFaellig, useStore } from '../store';
import Html from '../components/Html';
import Verweise from '../components/Verweise';

type Modus = 'faellig' | 'markiert' | 'alle' | 'neu';
const MODI: { id: Modus; text: string }[] = [
  { id: 'faellig', text: 'Fällige Karten (Phase-6)' },
  { id: 'neu', text: 'Nur neue Karten' },
  { id: 'markiert', text: 'Nur markierte ★' },
  { id: 'alle', text: 'Alle Karten' },
];
const TYPEN = ['begriff', 'konzept', 'analyse', 'rechnung'];

function mischen<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function Karten() {
  const [params] = useSearchParams();
  const { f, setze } = useStore();
  const kapMitKarten = kapitel.filter((k) => karten.some((x) => x.kapitel === k.nummer));
  const startKap = Number(params.get('kap'));
  const [auswahl, setAuswahl] = useState<number[]>(startKap ? [startKap] : kapMitKarten.map((k) => k.nummer));
  const [modus, setModus] = useState<Modus>((params.get('modus') as Modus) || 'faellig');
  const [typen, setTypen] = useState<string[]>([]);
  const [stapel, setStapel] = useState<Karte[] | null>(null);
  const [pos, setPos] = useState(0);
  const [umgedreht, setUmgedreht] = useState(false);
  const [ergebnis, setErgebnis] = useState({ richtig: 0, falsch: 0 });

  useEffect(() => {
    const k = Number(params.get('kap'));
    if (k) setAuswahl([k]);
    const m = params.get('modus') as Modus | null;
    if (m) setModus(m);
  }, [params]);

  const kandidaten = useMemo(
    () =>
      karten.filter((k) => {
        if (!auswahl.includes(k.kapitel)) return false;
        if (typen.length && !typen.includes(String(k.typ))) return false;
        const s = f.karten[k.id];
        if (modus === 'faellig') return istFaellig(s);
        if (modus === 'neu') return !s;
        if (modus === 'markiert') return !!f.kartenMarkiert[k.id];
        return true;
      }),
    [auswahl, typen, modus, f],
  );

  const faecher = useMemo(() => {
    const z = Array(ANZAHL_FAECHER + 1).fill(0);
    for (const k of karten) if (auswahl.includes(k.kapitel)) z[f.karten[k.id]?.fach ?? 0]++;
    return z;
  }, [auswahl, f]);

  const starten = () => {
    // fällige Karten: niedrige Fächer zuerst, innerhalb gemischt
    const g = mischen(kandidaten).sort((a, b) => (modus === 'faellig' ? (f.karten[a.id]?.fach ?? 0) - (f.karten[b.id]?.fach ?? 0) : 0));
    setStapel(g);
    setPos(0);
    setUmgedreht(false);
    setErgebnis({ richtig: 0, falsch: 0 });
  };

  if (stapel) {
    const karte = stapel[pos];
    if (!karte) {
      return (
        <div className="karten-ende">
          <h1>Runde geschafft</h1>
          <p>
            {ergebnis.richtig} gewusst · {ergebnis.falsch} nicht gewusst
          </p>
          <button onClick={() => setStapel(null)}>Zurück zur Auswahl</button>
        </div>
      );
    }
    const s = f.karten[karte.id];
    const markiert = !!f.kartenMarkiert[karte.id];
    const antworten = (richtig: boolean) => {
      setze((x) => {
        x.karten[karte.id] = bewerteKarte(x.karten[karte.id], richtig);
      });
      setErgebnis((e) => ({ richtig: e.richtig + (richtig ? 1 : 0), falsch: e.falsch + (richtig ? 0 : 1) }));
      // Nicht gewusste Karten kommen am Ende der Runde noch einmal
      if (!richtig) setStapel((st) => [...st!, karte]);
      setPos((p) => p + 1);
      setUmgedreht(false);
    };
    return (
      <div className="lernen">
        <div className="lernen-kopf">
          <button className="leise" onClick={() => setStapel(null)}>
            ← Beenden
          </button>
          <span>
            Karte {pos + 1} von {stapel.length}
          </span>
          <span className="fach-anzeige">Fach {s?.fach || 'neu'}</span>
        </div>
        <div className={`karte ${umgedreht ? 'offen' : ''}`} onClick={() => !umgedreht && setUmgedreht(true)}>
          <div className="karte-oben">
            <span className="typ">{karte.typ}</span>
            <button
              className={`stern ${markiert ? 'an' : ''}`}
              title="Karte markieren"
              onClick={(e) => {
                e.stopPropagation();
                setze((x) => {
                  x.kartenMarkiert[karte.id] = !markiert;
                });
              }}
            >
              {markiert ? '★' : '☆'}
            </button>
          </div>
          <Html md={karte.frage} className="frage" />
          {umgedreht ? (
            <>
              <hr />
              <Html md={karte.antwort} className="antwort" />
              {karte.ergaenzung && <p className="ergaenzung-hinweis">Ergänzung, nicht direkt aus den Folien</p>}
              <Verweise themen={karte.themen} formeln={karte.formeln} kapitel={karte.kapitel} folie={karte.folie} buchabschnitt={karte.buchabschnitt} stichworte={karte.stichworte} />
            </>
          ) : (
            <p className="tipp">Antwort überlegen, dann tippen oder klicken</p>
          )}
        </div>
        {umgedreht && (
          <div className="bewerten">
            <button className="falsch" onClick={() => antworten(false)}>
              ✗ Nicht gewusst
            </button>
            <button className="richtig" onClick={() => antworten(true)}>
              ✓ Gewusst
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <h1>Karteikarten</h1>
      <p className="unter">
        Lernkartei mit sechs Fächern: Gewusste Karten wandern ein Fach weiter und kommen später wieder (1, 2, 4, 8, 16, 32 Tage), nicht gewusste zurück in Fach 1.
      </p>
      <div className="faecher">
        {faecher.map((n, i) => (
          <div key={i} className={`fach f${i}`}>
            <span className="zahl">{n}</span>
            <span>{i === 0 ? 'neu' : `Fach ${i}`}</span>
          </div>
        ))}
      </div>

      <div className="auswahl-box">
        <h3>Kapitel</h3>
        <div className="optionen">
          {kapMitKarten.map((k) => (
            <label key={k.nummer} className="schalter">
              <input
                type="checkbox"
                checked={auswahl.includes(k.nummer)}
                onChange={(e) => setAuswahl((a) => (e.target.checked ? [...a, k.nummer] : a.filter((x) => x !== k.nummer)))}
              />
              Kap. {k.nummer}
            </label>
          ))}
          {kapMitKarten.length === 0 && <span className="leer">Noch keine Karten vorhanden.</span>}
        </div>
        <h3>Modus</h3>
        <div className="optionen">
          {MODI.map((m) => (
            <label key={m.id} className="schalter">
              <input type="radio" name="modus" checked={modus === m.id} onChange={() => setModus(m.id)} />
              {m.text}
            </label>
          ))}
        </div>
        <h3>Kartentyp</h3>
        <div className="optionen">
          {TYPEN.map((t) => (
            <label key={t} className="schalter">
              <input type="checkbox" checked={typen.includes(t)} onChange={(e) => setTypen((a) => (e.target.checked ? [...a, t] : a.filter((x) => x !== t)))} />
              {t}
            </label>
          ))}
          <span className="klein">(keiner gewählt = alle)</span>
        </div>
        <button className="primaer" disabled={!kandidaten.length} onClick={starten}>
          {kandidaten.length ? `${kandidaten.length} Karten lernen` : 'Keine Karten in dieser Auswahl'}
        </button>
      </div>

      {modus === 'markiert' && kandidaten.length > 0 && (
        <ul className="karten-uebersicht">
          {kandidaten.map((k) => (
            <li key={k.id}>
              <Html md={k.frage} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
