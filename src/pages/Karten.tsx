import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { begriffNach, formelNach, kapitel, karten } from '../data';
import type { Karte } from '../types';
import { ANZAHL_FAECHER, STUFEN, bewerteKarte, istFaellig, useStore, type Stufe } from '../store';
import Html from '../components/Html';
import Verweise from '../components/Verweise';

type Modus = 'faellig' | 'neu' | 'markiert' | 'schwer' | 'alle';
const MODI: { id: Modus; text: string }[] = [
  { id: 'faellig', text: 'Fällige (Phase-6)' },
  { id: 'neu', text: 'Nur neue' },
  { id: 'markiert', text: 'Nur markierte ★' },
  { id: 'schwer', text: 'Schwierige (Fach 1–2, oft falsch)' },
  { id: 'alle', text: 'Alle' },
];
const TYPEN = ['begriff', 'konzept', 'analyse', 'rechnung'];
type Reihenfolge = 'gemischt' | 'schwer-zuerst' | 'kapitel';
const ANZAHLEN = [10, 20, 50, 0]; // 0 = alle

function mischen<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const umschalten = <T,>(liste: T[], x: T, an: boolean) => (an ? [...liste, x] : liste.filter((y) => y !== x));

export default function Karten() {
  const [params, setParams] = useSearchParams();
  const formelFilter = params.get('f');
  const { f, setze } = useStore();
  const kapMitKarten = kapitel.filter((k) => karten.some((x) => x.kapitel === k.nummer));
  const alleKap = kapMitKarten.map((k) => k.nummer);
  const startKap = Number(params.get('kap'));

  const [auswahl, setAuswahl] = useState<number[]>(startKap ? [startKap] : alleKap);
  const [modus, setModus] = useState<Modus>((params.get('modus') as Modus) || 'faellig');
  const [typen, setTypen] = useState<string[]>([]);
  const [faecherWahl, setFaecherWahl] = useState<number[]>([]);
  const [suche, setSuche] = useState('');
  const [anzahl, setAnzahl] = useState(20);
  const [reihenfolge, setReihenfolge] = useState<Reihenfolge>('schwer-zuerst');
  const [umgekehrt, setUmgekehrt] = useState(false);
  const [wiederholen, setWiederholen] = useState(true);

  const [stapel, setStapel] = useState<Karte[] | null>(null);
  const [pos, setPos] = useState(0);
  const [umgedreht, setUmgedreht] = useState(false);
  const [ergebnis, setErgebnis] = useState<Record<Stufe | 'uebersprungen', number>>({ nicht: 0, unsicher: 0, gewusst: 0, leicht: 0, uebersprungen: 0 });
  const [nichtGewusst, setNichtGewusst] = useState<Karte[]>([]);

  useEffect(() => {
    const k = Number(params.get('kap'));
    if (k) setAuswahl([k]);
    const m = params.get('modus') as Modus | null;
    if (m) setModus(m);
    if (params.get('f')) {
      setModus('alle');
      setAuswahl(alleKap);
    }
  }, [params]); // eslint-disable-line react-hooks/exhaustive-deps

  const kandidaten = useMemo(() => {
    const q = suche.trim().toLowerCase();
    return karten.filter((k) => {
      if (!auswahl.includes(k.kapitel)) return false;
      if (formelFilter && !k.formeln?.includes(formelFilter)) return false;
      if (typen.length && !typen.includes(String(k.typ))) return false;
      const s = f.karten[k.id];
      if (faecherWahl.length && !faecherWahl.includes(s?.fach ?? 0)) return false;
      if (q) {
        const text = [k.frage, k.antwort, ...(k.themen ?? []).map((t) => begriffNach.get(t)?.begriff ?? t), ...(k.stichworte ?? [])].join(' ').toLowerCase();
        if (!text.includes(q)) return false;
      }
      if (modus === 'faellig') return istFaellig(s);
      if (modus === 'neu') return !s;
      if (modus === 'markiert') return !!f.kartenMarkiert[k.id];
      if (modus === 'schwer') return !!s && (s.fach <= 2 || s.falsch > s.richtig);
      return true;
    });
  }, [auswahl, typen, faecherWahl, suche, modus, f, formelFilter]);

  const faecher = useMemo(() => {
    const z = Array(ANZAHL_FAECHER + 1).fill(0);
    for (const k of karten) if (auswahl.includes(k.kapitel)) z[f.karten[k.id]?.fach ?? 0]++;
    return z;
  }, [auswahl, f]);

  const runde = (liste: Karte[]) => {
    setStapel(liste);
    setPos(0);
    setUmgedreht(false);
    setErgebnis({ nicht: 0, unsicher: 0, gewusst: 0, leicht: 0, uebersprungen: 0 });
    setNichtGewusst([]);
  };

  const starten = () => {
    let g = mischen(kandidaten);
    if (reihenfolge === 'schwer-zuerst') g.sort((a, b) => (f.karten[a.id]?.fach ?? 0) - (f.karten[b.id]?.fach ?? 0));
    if (reihenfolge === 'kapitel') g = [...kandidaten];
    runde(anzahl ? g.slice(0, anzahl) : g);
  };

  const karte = stapel?.[pos];

  const bewerten = useCallback(
    (stufe: Stufe) => {
      if (!karte) return;
      setze((x) => {
        x.karten[karte.id] = bewerteKarte(x.karten[karte.id], stufe);
      });
      setErgebnis((e) => ({ ...e, [stufe]: e[stufe] + 1 }));
      if (stufe === 'nicht') {
        setNichtGewusst((n) => (n.includes(karte) ? n : [...n, karte]));
        if (wiederholen) setStapel((st) => [...st!, karte]);
      }
      setPos((p) => p + 1);
      setUmgedreht(false);
    },
    [karte, setze, wiederholen],
  );
  const ueberspringen = useCallback(() => {
    setErgebnis((e) => ({ ...e, uebersprungen: e.uebersprungen + 1 }));
    setPos((p) => p + 1);
    setUmgedreht(false);
  }, []);
  const markieren = useCallback(() => {
    if (!karte) return;
    setze((x) => {
      x.kartenMarkiert[karte.id] = !x.kartenMarkiert[karte.id];
    });
  }, [karte, setze]);

  // Tastenkürzel: Leertaste = umdrehen, 1–4 = bewerten, M = markieren, S = überspringen, Esc = beenden
  useEffect(() => {
    if (!stapel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Escape') setStapel(null);
      if (!karte) return;
      if ((e.key === ' ' || e.key === 'Enter') && !umgedreht) {
        e.preventDefault();
        setUmgedreht(true);
      } else if (umgedreht && ['1', '2', '3', '4'].includes(e.key)) bewerten(STUFEN[Number(e.key) - 1].id);
      else if (e.key.toLowerCase() === 'm') markieren();
      else if (e.key.toLowerCase() === 's') ueberspringen();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stapel, karte, umgedreht, bewerten, markieren, ueberspringen]);

  if (stapel) {
    if (!karte) {
      return (
        <div className="karten-ende">
          <h1>Runde geschafft</h1>
          <div className="ergebnis-stufen">
            {STUFEN.map((s) => (
              <div key={s.id} className={`stufe-${s.id}`}>
                <span className="zahl">{ergebnis[s.id]}</span>
                {s.text}
              </div>
            ))}
            {ergebnis.uebersprungen > 0 && (
              <div>
                <span className="zahl">{ergebnis.uebersprungen}</span>übersprungen
              </div>
            )}
          </div>
          <div className="filter zentriert">
            {nichtGewusst.length > 0 && <button onClick={() => runde(mischen(nichtGewusst))}>Nicht gewusste noch einmal ({nichtGewusst.length})</button>}
            <button className="primaer" onClick={() => setStapel(null)}>
              Zurück zur Auswahl
            </button>
          </div>
        </div>
      );
    }
    const s = f.karten[karte.id];
    const markiert = !!f.kartenMarkiert[karte.id];
    const vorne = umgekehrt ? karte.antwort : karte.frage;
    const hinten = umgekehrt ? karte.frage : karte.antwort;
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
        <div className="fortschritt-leiste">
          <div style={{ width: `${(pos / stapel.length) * 100}%` }} />
        </div>
        <div className={`karte ${umgedreht ? 'offen' : ''}`} onClick={() => !umgedreht && setUmgedreht(true)}>
          <div className="karte-oben">
            <span className="typ">
              {karte.typ} · Kap. {karte.kapitel}
              {umgekehrt ? ' · Antwort → Frage' : ''}
            </span>
            <button
              className={`stern ${markiert ? 'an' : ''}`}
              title="Karte markieren (M)"
              onClick={(e) => {
                e.stopPropagation();
                markieren();
              }}
            >
              {markiert ? '★' : '☆'}
            </button>
          </div>
          <Html md={vorne} className={umgekehrt ? 'antwort' : 'frage'} />
          {umgedreht ? (
            <>
              <hr />
              <Html md={hinten} className={umgekehrt ? 'frage' : 'antwort'} />
              {karte.ergaenzung && <p className="ergaenzung-hinweis">Ergänzung, nicht direkt aus den Folien</p>}
              <Verweise themen={karte.themen} formeln={karte.formeln} kapitel={karte.kapitel} folie={karte.folie} buchabschnitt={karte.buchabschnitt} stichworte={karte.stichworte} />
            </>
          ) : (
            <p className="tipp">Antwort überlegen, dann tippen oder Leertaste</p>
          )}
        </div>
        {umgedreht ? (
          <div className="bewerten vier">
            {STUFEN.map((st) => (
              <button key={st.id} className={`stufe-${st.id}`} title={st.info} onClick={() => bewerten(st.id)}>
                {st.text}
                <small>
                  {st.info} · Taste {st.taste}
                </small>
              </button>
            ))}
          </div>
        ) : (
          <div className="bewerten">
            <button onClick={() => setUmgedreht(true)}>Antwort zeigen</button>
          </div>
        )}
        <div className="lernen-fuss">
          <button className="leise" onClick={ueberspringen}>
            Überspringen (S)
          </button>
          <span className="klein">Leertaste umdrehen · 1–4 bewerten · M markieren · Esc beenden</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1>Karteikarten</h1>
      <p className="unter">
        Lernkartei mit sechs Fächern. Gewusste Karten wandern weiter und kommen später wieder (1, 2, 4, 8, 16, 32 Tage), nicht gewusste zurück in Fach 1.
      </p>
      <div className="faecher">
        {faecher.map((n, i) => (
          <button
            key={i}
            className={`fach f${i} ${faecherWahl.includes(i) ? 'gewaehlt' : ''}`}
            title="Nach diesem Fach filtern"
            onClick={() => setFaecherWahl((a) => umschalten(a, i, !a.includes(i)))}
          >
            <span className="zahl">{n}</span>
            <span>{i === 0 ? 'neu' : `Fach ${i}`}</span>
          </button>
        ))}
      </div>
      {faecherWahl.length > 0 && (
        <p className="klein">
          Nur Fach {faecherWahl.sort().map((i) => (i === 0 ? 'neu' : i)).join(', ')} ·{' '}
          <button className="leise" onClick={() => setFaecherWahl([])}>
            Filter aufheben
          </button>
        </p>
      )}

      {formelFilter && (
        <p className="filter-hinweis">
          Nur Karten zur Formel <strong>{formelNach.get(formelFilter)?.name ?? formelFilter}</strong>{' '}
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
      <div className="auswahl-box">
        <h3>
          Kapitel{' '}
          <button className="leise" onClick={() => setAuswahl(alleKap)}>
            alle
          </button>
          <button className="leise" onClick={() => setAuswahl([])}>
            keine
          </button>
        </h3>
        <div className="optionen">
          {kapMitKarten.map((k) => (
            <label key={k.nummer} className="schalter" title={k.titel}>
              <input type="checkbox" checked={auswahl.includes(k.nummer)} onChange={(e) => setAuswahl((a) => umschalten(a, k.nummer, e.target.checked))} />
              Kap. {k.nummer}
            </label>
          ))}
          {kapMitKarten.length === 0 && <span className="leer">Noch keine Karten vorhanden.</span>}
        </div>

        <h3>Welche Karten</h3>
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
              <input type="checkbox" checked={typen.includes(t)} onChange={(e) => setTypen((a) => umschalten(a, t, e.target.checked))} />
              {t}
            </label>
          ))}
          <span className="klein">(keiner gewählt = alle)</span>
        </div>

        <h3>Thema oder Stichwort</h3>
        <input className="suche" placeholder="z. B. Kanban, Nutzwertanalyse …" value={suche} onChange={(e) => setSuche(e.target.value)} />

        <div className="optionen-raster">
          <div>
            <h3>Anzahl</h3>
            <div className="optionen">
              {ANZAHLEN.map((n) => (
                <label key={n} className="schalter">
                  <input type="radio" name="anzahl" checked={anzahl === n} onChange={() => setAnzahl(n)} />
                  {n || 'alle'}
                </label>
              ))}
            </div>
          </div>
          <div>
            <h3>Reihenfolge</h3>
            <select value={reihenfolge} onChange={(e) => setReihenfolge(e.target.value as Reihenfolge)}>
              <option value="schwer-zuerst">Niedrige Fächer zuerst</option>
              <option value="gemischt">Gemischt</option>
              <option value="kapitel">Nach Kapitel</option>
            </select>
          </div>
          <div>
            <h3>Abfrage</h3>
            <label className="schalter">
              <input type="checkbox" checked={umgekehrt} onChange={(e) => setUmgekehrt(e.target.checked)} />
              umgekehrt (Antwort → Frage)
            </label>
            <label className="schalter">
              <input type="checkbox" checked={wiederholen} onChange={(e) => setWiederholen(e.target.checked)} />
              Nicht gewusste am Ende wiederholen
            </label>
          </div>
        </div>

        <button className="primaer" disabled={!kandidaten.length} onClick={starten}>
          {kandidaten.length
            ? `${anzahl && anzahl < kandidaten.length ? anzahl : kandidaten.length} Karten lernen${anzahl && anzahl < kandidaten.length ? ` (von ${kandidaten.length} passenden)` : ''}`
            : 'Keine Karten in dieser Auswahl'}
        </button>
      </div>

      {(modus === 'markiert' || suche) && kandidaten.length > 0 && (
        <ul className="karten-uebersicht">
          {kandidaten.slice(0, 100).map((k) => (
            <li key={k.id}>
              <Html md={k.frage} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
