import { Link } from 'react-router-dom';
import { kapitel } from '../data';
import { useStore } from '../store';

export default function KapitelListe() {
  const { f } = useStore();
  return (
    <div>
      <h1>Zusammenfassungen</h1>
      <ol className="kapitel-liste">
        {kapitel.map((k) => (
          <li key={k.nummer} className={`status-${k.status}`}>
            <Link to={`/kapitel/${k.nummer}`}>
              <span className="kap-nr">{k.nummer}</span>
              <span className="titel">{k.titel}</span>
              <span className="meta">
                {k.termin}
                {k.status === 'inhalt' ? (f.gelesen[k.nummer] ? ' · ✓ gelesen' : '') : k.status === 'fehlt' ? ' · Folien fehlen noch' : ' · Zusammenfassung in Arbeit'}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
