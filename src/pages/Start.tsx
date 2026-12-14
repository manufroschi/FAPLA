import { Link } from 'react-router-dom';
import { aufgaben, formeln, kapitel, karten } from '../data';
import { istFaellig, useStore } from '../store';
import Balken from '../components/Balken';

export default function Start() {
  const { nutzer, f } = useStore();
  const faellig = karten.filter((k) => istFaellig(f.karten[k.id])).length;
  const markiert = karten.filter((k) => f.kartenMarkiert[k.id]).length;
  const favoriten = formeln.filter((x) => f.formelFavoriten[x.id]).length;
  const geloest = aufgaben.filter((a) => f.aufgaben[a.id]?.geloest).length;

  return (
    <div>
      <h1>Hallo {nutzer}!</h1>
      <div className="kacheln">
        <Link to="/karten" className="kachel betont">
          <span className="zahl">{faellig}</span>
          <span>Karten heute fällig</span>
        </Link>
        <Link to="/karten?modus=markiert" className="kachel">
          <span className="zahl">{markiert}</span>
          <span>markierte Karten</span>
        </Link>
        <Link to="/aufgaben" className="kachel">
          <span className="zahl">
            {geloest}/{aufgaben.length}
          </span>
          <span>Aufgaben gelöst</span>
        </Link>
        <Link to="/formeln?nur=favoriten" className="kachel">
          <span className="zahl">{favoriten}</span>
          <span>Lieblingsformeln</span>
        </Link>
      </div>

      <h2>Kapitel</h2>
      <div className="kapitel-raster">
        {kapitel.map((k) => {
          const kk = karten.filter((x) => x.kapitel === k.nummer);
          const sicher = kk.filter((x) => (f.karten[x.id]?.fach ?? 0) >= 4).length;
          return (
            <Link key={k.nummer} to={`/kapitel/${k.nummer}`} className={`kapitel-karte status-${k.status}`}>
              <span className="kap-nr">Kapitel {k.nummer}</span>
              <strong>{k.titel}</strong>
              {k.status === 'fehlt' ? (
                <small>Folien folgen ({k.termin})</small>
              ) : (
                <>
                  <small>
                    {f.gelesen[k.nummer] ? '✓ gelesen' : 'noch nicht gelesen'} · {kk.length} Karten
                  </small>
                  {kk.length > 0 && <Balken wert={sicher} max={kk.length} />}
                </>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
