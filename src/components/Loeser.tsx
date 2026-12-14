import { useMemo, useState } from 'react';
import type { Aufgabe } from '../types';
import Html from './Html';

type Fertig = (geloest: boolean) => void;

function mischen<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function Zuordnung({ a, fertig }: { a: Aufgabe; fertig: Fertig }) {
  const paare = a.paare ?? [];
  const rechts = useMemo(() => mischen(paare.map((p) => p.rechts)), [a.id]);
  const [wahl, setWahl] = useState<string[]>(paare.map(() => ''));
  const [geprueft, setGeprueft] = useState(false);
  const pruefen = () => {
    setGeprueft(true);
    fertig(paare.every((p, i) => wahl[i] === p.rechts));
  };
  return (
    <div className="zuordnung">
      {paare.map((p, i) => {
        const ok = wahl[i] === p.rechts;
        return (
          <div key={i} className={`paar ${geprueft ? (ok ? 'ok' : 'nok') : ''}`}>
            <span className="links">{p.links}</span>
            <span className="pfeil">→</span>
            <select
              value={wahl[i]}
              onChange={(e) => {
                const w = [...wahl];
                w[i] = e.target.value;
                setWahl(w);
                setGeprueft(false);
              }}
            >
              <option value="">– wählen –</option>
              {rechts.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            {geprueft && !ok && <span className="korrektur">richtig: {p.rechts}</span>}
          </div>
        );
      })}
      <button onClick={pruefen} disabled={wahl.some((w) => !w)}>
        Prüfen
      </button>
      {geprueft && (
        <button className="leise" onClick={() => setGeprueft(false)}>
          Lösung ausblenden
        </button>
      )}
    </div>
  );
}

function MultipleChoice({ a, fertig }: { a: Aufgabe; fertig: Fertig }) {
  const korrekt = new Set(a.korrekt ?? []);
  const [wahl, setWahl] = useState<Set<number>>(new Set());
  const [geprueft, setGeprueft] = useState(false);
  return (
    <div className="mc">
      {(a.optionen ?? []).map((o, i) => (
        <label key={i} className={`option ${geprueft ? (korrekt.has(i) ? 'ok' : wahl.has(i) ? 'nok' : '') : ''}`}>
          <input
            type="checkbox"
            checked={wahl.has(i)}
            onChange={() => {
              const w = new Set(wahl);
              if (w.has(i)) w.delete(i);
              else w.add(i);
              setWahl(w);
              setGeprueft(false);
            }}
          />
          <Html md={o} />
        </label>
      ))}
      <button
        onClick={() => {
          setGeprueft(true);
          fertig(wahl.size === korrekt.size && [...wahl].every((i) => korrekt.has(i)));
        }}
      >
        Prüfen
      </button>
      {geprueft && (
        <button className="leise" onClick={() => setGeprueft(false)}>
          Lösung ausblenden
        </button>
      )}
      {geprueft && a.erklaerung && <Html md={a.erklaerung} className="erklaerung" />}
    </div>
  );
}

function WahrFalsch({ a, fertig }: { a: Aufgabe; fertig: Fertig }) {
  const aus = a.aussagen ?? [];
  const [wahl, setWahl] = useState<(boolean | null)[]>(aus.map(() => null));
  const [geprueft, setGeprueft] = useState(false);
  return (
    <div className="wf">
      {aus.map((s, i) => {
        const ok = wahl[i] === s.korrekt;
        return (
          <div key={i} className={`aussage ${geprueft ? (ok ? 'ok' : 'nok') : ''}`}>
            <Html md={s.aussage} />
            <div className="wf-knoepfe">
              {[true, false].map((v) => (
                <button
                  key={String(v)}
                  className={wahl[i] === v ? 'gewaehlt' : ''}
                  onClick={() => {
                    const w = [...wahl];
                    w[i] = v;
                    setWahl(w);
                    setGeprueft(false);
                  }}
                >
                  {v ? 'wahr' : 'falsch'}
                </button>
              ))}
            </div>
            {geprueft && s.begruendung && <Html md={s.begruendung} className="erklaerung" />}
          </div>
        );
      })}
      <button
        disabled={wahl.some((w) => w === null)}
        onClick={() => {
          setGeprueft(true);
          fertig(aus.every((s, i) => wahl[i] === s.korrekt));
        }}
      >
        Prüfen
      </button>
      {geprueft && (
        <button className="leise" onClick={() => setGeprueft(false)}>
          Lösung ausblenden
        </button>
      )}
    </div>
  );
}

function Reihenfolge({ a, fertig }: { a: Aufgabe; fertig: Fertig }) {
  const richtig = a.elemente ?? [];
  const [liste, setListe] = useState(() => {
    let m = mischen(richtig);
    if (richtig.length > 1) while (m.every((x, i) => x === richtig[i])) m = mischen(richtig);
    return m;
  });
  const [geprueft, setGeprueft] = useState(false);
  const schieben = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= liste.length) return;
    const l = [...liste];
    [l[i], l[j]] = [l[j], l[i]];
    setListe(l);
    setGeprueft(false);
  };
  return (
    <div className="reihenfolge">
      <ol>
        {liste.map((e, i) => (
          <li key={e} className={geprueft ? (e === richtig[i] ? 'ok' : 'nok') : ''}>
            <span className="nr">{i + 1}</span>
            <Html md={e} />
            <span className="schieben">
              <button onClick={() => schieben(i, -1)} disabled={i === 0} aria-label="nach oben">
                ↑
              </button>
              <button onClick={() => schieben(i, 1)} disabled={i === liste.length - 1} aria-label="nach unten">
                ↓
              </button>
            </span>
          </li>
        ))}
      </ol>
      <button
        onClick={() => {
          setGeprueft(true);
          fertig(liste.every((e, i) => e === richtig[i]));
        }}
      >
        Prüfen
      </button>
      {geprueft && (
        <button className="leise" onClick={() => setGeprueft(false)}>
          Lösung ausblenden
        </button>
      )}
    </div>
  );
}

/** Rechnung, Freitext und alles Übrige: eigene Lösung notieren, Lösung aufdecken, selbst bewerten */
function Offen({ a, fertig }: { a: Aufgabe; fertig: Fertig }) {
  const [notiz, setNotiz] = useState('');
  const [offen, setOffen] = useState(false);
  return (
    <div className="offen">
      {a.gegeben && a.gegeben.length > 0 && (
        <table className="variablen">
          <tbody>
            {a.gegeben.map((g) => (
              <tr key={g.groesse}>
                <td>{g.groesse}</td>
                <td>{g.wert}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {a.gesucht && (
        <p>
          <strong>Gesucht:</strong> {a.gesucht}
        </p>
      )}
      <textarea placeholder="Deine Lösung / Nebenrechnung …" value={notiz} onChange={(e) => setNotiz(e.target.value)} rows={3} />
      <button onClick={() => setOffen((o) => !o)}>{offen ? 'Lösung ausblenden' : 'Lösung zeigen'}</button>
      {offen && (
        <div className="loesung">
          {a.loesungsweg && a.loesungsweg.length > 0 && (
            <ol>
              {a.loesungsweg.map((s, i) => (
                <li key={i}>
                  <Html md={s} />
                </li>
              ))}
            </ol>
          )}
          {a.ergebnis && (
            <p>
              <strong>Ergebnis:</strong> {a.ergebnis}
            </p>
          )}
          <div className="bewerten klein">
            <button className="falsch" onClick={() => fertig(false)}>
              Noch nicht richtig
            </button>
            <button className="richtig" onClick={() => fertig(true)}>
              Richtig gelöst
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Loeser({ a, fertig }: { a: Aufgabe; fertig: Fertig }) {
  if (a.typ === 'zuordnung' && a.paare?.length) return <Zuordnung a={a} fertig={fertig} />;
  if (a.typ === 'multiple-choice' && a.optionen?.length) return <MultipleChoice a={a} fertig={fertig} />;
  if (a.typ === 'wahr-falsch' && a.aussagen?.length) return <WahrFalsch a={a} fertig={fertig} />;
  if (a.typ === 'reihenfolge' && a.elemente?.length) return <Reihenfolge a={a} fertig={fertig} />;
  return <Offen a={a} fertig={fertig} />;
}
