import { NUTZER, useStore } from '../store';

export default function Login() {
  const { anmelden, cloud } = useStore();
  return (
    <div className="login">
      <h1>FAPLA</h1>
      <p className="unter">Klausurvorbereitung Fabrikplanung · WS 2026/27</p>
      <h2>Wer lernt?</h2>
      <div className="nutzer-wahl">
        {NUTZER.map((n) => (
          <button key={n} onClick={() => anmelden(n)}>
            <span className="avatar gross">{n[0]}</span>
            <strong>{n}</strong>
          </button>
        ))}
      </div>
      <p className="klein">
        {cloud
          ? 'Dein Lernstand wird online gespeichert und ist auf allen Geräten gleich. Ohne Internet lernst du weiter, die Änderungen werden später hochgeladen.'
          : 'Der Lernstand wird in diesem Browser gespeichert. Auf der Seite „Fortschritt“ kannst du ihn exportieren und auf einem anderen Gerät importieren.'}
      </p>
    </div>
  );
}
