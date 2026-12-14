import { useState } from 'react';
import { NUTZER, type Nutzer, useStore } from '../store';

const FEHLER: Record<string, string> = {
  'auth/invalid-credential': 'Passwort falsch.',
  'auth/wrong-password': 'Passwort falsch.',
  'auth/user-not-found': 'Für diese Person gibt es noch kein Konto. Manu kann es in der Firebase-Konsole anlegen.',
  'auth/too-many-requests': 'Zu viele Versuche. Bitte kurz warten.',
  'auth/network-request-failed': 'Keine Internetverbindung.',
};

export default function Login() {
  const { anmelden, cloud } = useStore();
  const [wahl, setWahl] = useState<Nutzer | null>(null);
  const [passwort, setPasswort] = useState('');
  const [fehler, setFehler] = useState('');
  const [laeuft, setLaeuft] = useState(false);

  const los = async (n: Nutzer, pw?: string) => {
    setFehler('');
    setLaeuft(true);
    try {
      await anmelden(n, pw);
    } catch (e) {
      const code = (e as { code?: string }).code ?? '';
      setFehler(FEHLER[code] ?? `Anmeldung fehlgeschlagen (${code || 'unbekannt'}).`);
    } finally {
      setLaeuft(false);
    }
  };

  return (
    <div className="login">
      <h1>FAPLA</h1>
      <p className="unter">Klausurvorbereitung Fabrikplanung · WS 2026/27</p>
      <h2>Wer lernt?</h2>
      <div className="nutzer-wahl">
        {NUTZER.map((n) => (
          <button key={n} className={wahl === n ? 'gewaehlt' : ''} onClick={() => (cloud ? setWahl(n) : los(n))}>
            <span className="avatar gross">{n[0]}</span>
            <strong>{n}</strong>
          </button>
        ))}
      </div>
      {cloud && wahl && (
        <form
          className="passwort"
          onSubmit={(e) => {
            e.preventDefault();
            los(wahl, passwort);
          }}
        >
          <input type="password" autoFocus placeholder={`Passwort für ${wahl}`} value={passwort} onChange={(e) => setPasswort(e.target.value)} autoComplete="current-password" />
          <button className="primaer" disabled={!passwort || laeuft}>
            {laeuft ? 'Anmelden …' : 'Anmelden'}
          </button>
        </form>
      )}
      {fehler && <p className="fehler">{fehler}</p>}
      <p className="klein">
        {cloud
          ? 'Dein Lernstand wird in deinem Konto gespeichert und ist auf allen Geräten gleich. Ohne Internet lernst du weiter, die Änderungen werden später hochgeladen.'
          : 'Der Lernstand wird in diesem Browser gespeichert. Auf der Seite „Fortschritt“ kannst du ihn exportieren und auf einem anderen Gerät importieren.'}
      </p>
    </div>
  );
}
