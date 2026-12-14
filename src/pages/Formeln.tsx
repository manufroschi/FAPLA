import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { begriffNach, formelNach, formeln, kapitel } from '../data';
import { useStore } from '../store';
import Tex from '../components/Tex';

export default function Formeln() {
  const [params, setParams] = useSearchParams();
  const ziel = params.get('f');
  const nurFav = params.get('nur') === 'favoriten';
  const [kap, setKap] = useState(0);
  const [suche, setSuche] = useState('');
  const { f, setze } = useStore();

  useEffect(() => {
    if (ziel) document.getElementById(`f-${ziel}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [ziel]);

  const q = suche.toLowerCase();
  const liste = formeln.filter(
    (x) =>
      (!nurFav || f.formelFavoriten[x.id]) &&
      (!kap || x.kapitel === kap) &&
      (!q || x.name.toLowerCase().includes(q) || (x.formel_text ?? '').toLowerCase().includes(q)),
  );
  const kapMitFormeln = kapitel.filter((k) => formeln.some((x) => x.kapitel === k.nummer));

  return (
    <div>
      <h1>Formelsammlung</h1>
      <div className="filter">
        <input className="suche" placeholder="Formel suchen …" value={suche} onChange={(e) => setSuche(e.target.value)} />
        <select value={kap} onChange={(e) => setKap(Number(e.target.value))}>
          <option value={0}>Alle Kapitel</option>
          {kapMitFormeln.map((k) => (
            <option key={k.nummer} value={k.nummer}>
              Kap. {k.nummer}: {k.titel}
            </option>
          ))}
        </select>
        <label className="schalter">
          <input
            type="checkbox"
            checked={nurFav}
            onChange={(e) => {
              if (e.target.checked) params.set('nur', 'favoriten');
              else params.delete('nur');
              setParams(params);
            }}
          />
          nur Favoriten ★
        </label>
      </div>
      {liste.length === 0 && <p className="leer">{nurFav ? 'Noch keine Favoriten. Markiere Formeln mit ☆.' : 'Keine Formeln gefunden.'}</p>}
      <div className="formel-liste">
        {liste.map((x) => {
          const fav = !!f.formelFavoriten[x.id];
          return (
            <section key={x.id} id={`f-${x.id}`} className={`formel ${ziel === x.id ? 'aktiv' : ''}`}>
              <header>
                <h3>{x.name}</h3>
                <span className="kap-nr">Kap. {x.kapitel}</span>
                <button
                  className={`stern ${fav ? 'an' : ''}`}
                  title={fav ? 'Favorit entfernen' : 'Als Favorit merken'}
                  onClick={() =>
                    setze((s) => {
                      s.formelFavoriten[x.id] = !fav;
                    })
                  }
                >
                  {fav ? '★' : '☆'}
                </button>
              </header>
              <div className="formel-tex">{x.formel_latex ? <Tex tex={x.formel_latex} block /> : <code>{x.formel_text}</code>}</div>
              {x.variablen && x.variablen.length > 0 && (
                <table className="variablen">
                  <tbody>
                    {x.variablen.map((v) => (
                      <tr key={v.symbol}>
                        <td>{v.symbol}</td>
                        <td>{v.bedeutung}</td>
                        <td>{v.einheit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {x.hinweise && <p className="hinweis">{x.hinweise}</p>}
              {x.beispiel && (x.beispiel.aufgabe || x.beispiel.rechnung) && (
                <details>
                  <summary>Beispiel</summary>
                  {x.beispiel.aufgabe && <p>{x.beispiel.aufgabe}</p>}
                  {x.beispiel.rechnung && <p className="rechnung">{x.beispiel.rechnung}</p>}
                  {x.beispiel.ergebnis && (
                    <p>
                      <strong>Ergebnis: {x.beispiel.ergebnis}</strong>
                    </p>
                  )}
                </details>
              )}
              <footer className="verweise">
                <Link className="chip chip-kap" to={`/kapitel/${x.kapitel}${x.abschnitt ? `?a=${x.abschnitt}` : ''}`}>
                  Im Kapitel nachlesen
                </Link>
                {(x.verwandt ?? []).map((v) => {
                  const ff = formelNach.get(v);
                  const bb = begriffNach.get(v);
                  return ff ? (
                    <Link key={v} className="chip chip-formel" to={`/formeln?f=${v}`}>
                      ƒ {ff.name}
                    </Link>
                  ) : (
                    <a key={v} className="chip" href={`#/begriffe?b=${v}`}>
                      {bb?.begriff ?? v}
                    </a>
                  );
                })}
                {x.quelle && <span className="quelle">{x.quelle}</span>}
              </footer>
            </section>
          );
        })}
      </div>
    </div>
  );
}
