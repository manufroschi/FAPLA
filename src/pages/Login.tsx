import { NUTZER, ladeFortschritt, useStore } from '../store';

export default function Login() {
  const { anmelden } = useStore();
  return (
    <div className="login">
      <h1>FAPLA</h1>
      <p className="unter">Klausurvorbereitung Fabrikplanung · WS 2026/27</p>
      <h2>Wer lernt?</h2>
      <div className="nutzer-wahl">
        {NUTZER.map((n) => {
          const f = ladeFortschritt(n);
          const karten = Object.keys(f.karten).length;
          return (
            <button key={n} onClick={() => anmelden(n)}>
              <span className="avatar gross">{n[0]}</span>
              <strong>{n}</strong>
              <small>{karten ? `${karten} Karten gelernt` : 'noch nicht gestartet'}</small>
            </button>
          );
        })}
      </div>
      <p className="klein">Der Lernstand wird in diesem Browser gespeichert. Auf der Seite „Fortschritt“ kannst du ihn exportieren und auf einem anderen Gerät importieren.</p>
    </div>
  );
}
