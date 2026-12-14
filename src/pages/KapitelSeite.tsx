import { useEffect, useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { aufgaben, begriffe, formeln, kapitel, kapitelNach, karten } from '../data';
import { renderMarkdown } from '../markdown';
import { useStore } from '../store';

export default function KapitelSeite() {
  const nr = Number(useParams().nr);
  const [params] = useSearchParams();
  const anker = params.get('a');
  const k = kapitelNach(nr);
  const { f, setze } = useStore();
  const inhalt = useMemo(() => (k?.body ? renderMarkdown(k.body) : null), [k]);

  useEffect(() => {
    if (!anker) {
      window.scrollTo(0, 0);
      return;
    }
    const el = document.getElementById(anker);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.add('aufblitzen');
      setTimeout(() => el.classList.remove('aufblitzen'), 1600);
    }
  }, [anker, nr, inhalt]);

  if (!k) return <p>Kapitel nicht gefunden.</p>;
  const idx = kapitel.indexOf(k);
  const vor = kapitel[idx - 1];
  const nach = kapitel[idx + 1];
  const kb = begriffe.filter((b) => b.kapitel === nr);
  const kf = formeln.filter((x) => x.kapitel === nr);
  const kk = karten.filter((x) => x.kapitel === nr);
  const ka = aufgaben.filter((x) => x.kapitel === nr);

  return (
    <div className="kapitel-layout">
      <aside className="seitenleiste">
        {inhalt && inhalt.abschnitte.length > 0 && (
          <>
            <h4>Inhalt</h4>
            <ul className="toc">
              {inhalt.abschnitte.map((a) => (
                <li key={a.id} className={`ebene-${a.ebene}`}>
                  <Link to={`/kapitel/${nr}?a=${a.id}`}>{a.text}</Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <h4>Üben</h4>
        <ul className="toc">
          <li>
            <Link to={`/karten?kap=${nr}`}>Karteikarten ({kk.length})</Link>
          </li>
          <li>
            <Link to={`/aufgaben?kap=${nr}`}>Aufgaben ({ka.length})</Link>
          </li>
        </ul>
        {kf.length > 0 && (
          <>
            <h4>Formeln</h4>
            <ul className="toc">
              {kf.map((x) => (
                <li key={x.id}>
                  <Link to={`/formeln?f=${x.id}`}>ƒ {x.name}</Link>
                </li>
              ))}
            </ul>
          </>
        )}
        {kb.length > 0 && (
          <>
            <h4>Begriffe</h4>
            <div className="verweise">
              {kb.map((b) => (
                <Link key={b.id} className="chip" to={`/kapitel/${nr}${b.abschnitt ? `?a=${b.abschnitt}` : ''}`} data-tip={b.kurz}>
                  {b.begriff}
                </Link>
              ))}
            </div>
          </>
        )}
      </aside>

      <article className="kapitel-text">
        <p className="kap-nr">
          Kapitel {k.nummer} {k.termin && `· ${k.termin}`}
        </p>
        <h1 id={k.titelAnker}>{k.titel}</h1>
        {k.lernziele.length > 0 && (
          <div className="lernziele">
            <h3>Lernziele</h3>
            <ul>
              {k.lernziele.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        )}
        {inhalt ? (
          <div className="md" dangerouslySetInnerHTML={{ __html: inhalt.html }} />
        ) : (
          <p className="leer">{k.status === 'fehlt' ? 'Die Folien zu diesem Kapitel liegen noch nicht vor.' : 'Die Zusammenfassung zu diesem Kapitel wird gerade erstellt.'}</p>
        )}
        {k.quelle && <p className="quelle">Quelle: {k.quelle}</p>}

        {inhalt && (
          <label className="gelesen">
            <input
              type="checkbox"
              checked={!!f.gelesen[nr]}
              onChange={(e) =>
                setze((x) => {
                  x.gelesen[nr] = e.target.checked;
                })
              }
            />
            Kapitel gelesen
          </label>
        )}
        <div className="blaettern">
          {vor ? <Link to={`/kapitel/${vor.nummer}`}>← Kap. {vor.nummer}</Link> : <span />}
          {nach && <Link to={`/kapitel/${nach.nummer}`}>Kap. {nach.nummer} →</Link>}
        </div>
      </article>
    </div>
  );
}
