import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { begriffe, begriffLink, begriffNach } from '../data';

export default function Begriffe() {
  const [params] = useSearchParams();
  const ziel = params.get('b');
  const [suche, setSuche] = useState('');
  useEffect(() => {
    if (ziel) document.getElementById(`b-${ziel}`)?.scrollIntoView({ block: 'center' });
  }, [ziel]);
  const q = suche.toLowerCase();
  const liste = begriffe.filter((b) => !q || b.begriff.toLowerCase().includes(q) || b.kurz.toLowerCase().includes(q));
  return (
    <div>
      <h1>Begriffe</h1>
      <p className="unter">Alle Fachbegriffe mit Kurzdefinition. Ein Klick führt zum passenden Abschnitt der Zusammenfassung.</p>
      <input className="suche" placeholder="Begriff suchen …" value={suche} onChange={(e) => setSuche(e.target.value)} />
      {begriffe.length === 0 && <p className="leer">Noch keine Begriffe vorhanden.</p>}
      <dl className="glossar">
        {liste.map((b) => (
          <div key={b.id} id={`b-${b.id}`} className={ziel === b.id ? 'aktiv' : ''}>
            <dt>
              <a href={begriffLink(b.id)}>{b.begriff}</a> <span className="kap-nr">Kap. {b.kapitel}</span>
            </dt>
            <dd>
              {b.kurz}
              {b.verwandt && b.verwandt.length > 0 && (
                <span className="verwandt">
                  {' '}
                  Siehe auch:{' '}
                  {b.verwandt.map((v, i) => (
                    <span key={v}>
                      {i > 0 && ', '}
                      <a href={`#/begriffe?b=${v}`}>{begriffNach.get(v)?.begriff ?? v}</a>
                    </span>
                  ))}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
