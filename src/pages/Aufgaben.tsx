import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { aufgaben, formelNach, kapitel } from '../data';
import { heute, useStore } from '../store';
import Html from '../components/Html';
import Loeser from '../components/Loeser';
import Verweise from '../components/Verweise';

const TYP_NAME: Record<string, string> = {
  zuordnung: 'Zuordnung',
  rechnung: 'Rechnung',
  'multiple-choice': 'Multiple Choice',
  'wahr-falsch': 'Wahr/Falsch',
  reihenfolge: 'Reihenfolge',
  freitext: 'Freitext',
};

export default function Aufgaben() {
  const [params, setParams] = useSearchParams();
  const formelFilter = params.get('f');
  const ziel = params.get('u');
  const zielKap = aufgaben.find((a) => a.id === ziel)?.kapitel;
  const [kap, setKap] = useState(Number(params.get('kap')) || zielKap || 0);
  const [typ, setTyp] = useState('');
  const [nurOffen, setNurOffen] = useState(false);
  const [rueckmeldung, setRueckmeldung] = useState<Record<string, boolean>>({});
  const { f, setze } = useStore();

  // Filter folgt dem Link (z. B. aus der Kapitelseite)
  useEffect(() => {
    const k = Number(params.get('kap')) || zielKap;
    if (k) setKap(k);
    else if (params.get('f')) setKap(0);
  }, [params, zielKap]);

  useEffect(() => {
    if (ziel) setTimeout(() => document.getElementById(`a-${ziel}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }, [ziel]);

  const liste = aufgaben.filter((a) => (!formelFilter || a.formeln?.includes(formelFilter)) && (!kap || a.kapitel === kap) && (!typ || a.typ === typ) && (!nurOffen || !f.aufgaben[a.id]?.geloest));
  const typen = [...new Set(aufgaben.map((a) => a.typ))];

  return (
    <div>
      <h1>Verständnisaufgaben</h1>
      <div className="filter">
        <select value={kap} onChange={(e) => setKap(Number(e.target.value))}>
          <option value={0}>Alle Kapitel</option>
          {kapitel
            .filter((k) => aufgaben.some((a) => a.kapitel === k.nummer))
            .map((k) => (
              <option key={k.nummer} value={k.nummer}>
                Kap. {k.nummer}: {k.titel}
              </option>
            ))}
        </select>
        <select value={typ} onChange={(e) => setTyp(e.target.value)}>
          <option value="">Alle Typen</option>
          {typen.map((t) => (
            <option key={t} value={t}>
              {TYP_NAME[t] ?? t}
            </option>
          ))}
        </select>
        <label className="schalter">
          <input type="checkbox" checked={nurOffen} onChange={(e) => setNurOffen(e.target.checked)} />
          nur ungelöste
        </label>
      </div>
      {formelFilter && (
        <p className="filter-hinweis">
          Nur Aufgaben zur Formel <strong>{formelNach.get(formelFilter)?.name ?? formelFilter}</strong>{' '}
          <button
            className="leise"
            onClick={() => {
              params.delete('f');
              setParams(params);
            }}
          >
            ✕ Filter aufheben
          </button>
        </p>
      )}
      {liste.length === 0 && <p className="leer">Keine Aufgaben in dieser Auswahl.</p>}
      {liste.map((a) => {
        const st = f.aufgaben[a.id];
        const r = rueckmeldung[a.id];
        return (
          <section key={a.id} id={`a-${a.id}`} className={`aufgabe ${ziel === a.id ? 'aktiv' : ''}`}>
            <header>
              <span className="typ">{TYP_NAME[a.typ] ?? a.typ}</span>
              <h3>{a.titel}</h3>
              {st?.geloest && <span className="geloest">✓ gelöst</span>}
            </header>
            <Html md={a.aufgabe} />
            <Loeser
              key={a.id}
              a={a}
              fertig={(ok) => {
                setRueckmeldung((m) => ({ ...m, [a.id]: ok }));
                setze((x) => {
                  const alt = x.aufgaben[a.id];
                  x.aufgaben[a.id] = { geloest: ok || !!alt?.geloest, versuche: (alt?.versuche ?? 0) + 1, zuletzt: heute() };
                });
              }}
            />
            {r !== undefined && <p className={`rueckmeldung ${r ? 'ok' : 'nok'}`}>{r ? 'Richtig!' : 'Noch nicht ganz. Schau dir die Markierungen an und versuch es erneut.'}</p>}
            <Verweise themen={a.themen} formeln={a.formeln} kapitel={a.kapitel} folie={a.folie} buchabschnitt={a.buchabschnitt} stichworte={a.stichworte} />
            {a.ergaenzung && <p className="ergaenzung-hinweis">Ergänzung, nicht direkt aus den Folien</p>}
          </section>
        );
      })}
    </div>
  );
}
