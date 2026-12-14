import { useState } from 'react';
import { useStore } from '../store';

const FEHLER: Record<string, string> = {
  'auth/invalid-credential': 'Passwort falsch.',
  'auth/wrong-password': 'Passwort falsch.',
  'auth/user-not-found': 'Das Gruppenkonto ist in Firebase noch nicht angelegt.',
  'auth/too-many-requests': 'Zu viele Versuche. Bitte kurz warten.',
  'auth/network-request-failed': 'Keine Internetverbindung. Für die erste Anmeldung wird Internet gebraucht.',
};

/** Zentrales Seitenpasswort: einmal je Browser, danach gemerkt */
export default function Sperre() {
  const { entsperren } = useStore();
  const [pw, setPw] = useState('');
  const [fehler, setFehler] = useState('');
  const [laeuft, setLaeuft] = useState(false);
  return (
    <div className="login">
      <h1>FAPLA</h1>
      <p className="unter">Klausurvorbereitung Fabrikplanung · WS 2026/27</p>
      <form
        className="passwort"
        onSubmit={async (e) => {
          e.preventDefault();
          setFehler('');
          setLaeuft(true);
          try {
            await entsperren(pw);
          } catch (err) {
            const code = (err as { code?: string }).code ?? '';
            setFehler(FEHLER[code] ?? `Anmeldung fehlgeschlagen (${code || 'unbekannt'}).`);
          } finally {
            setLaeuft(false);
          }
        }}
      >
        <input type="password" autoFocus placeholder="Passwort der Lerngruppe" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
        <button className="primaer" disabled={!pw || laeuft}>
          {laeuft ? 'Prüfe …' : 'Weiter'}
        </button>
      </form>
      {fehler && <p className="fehler">{fehler}</p>}
      <p className="klein">Das Passwort wird nur einmal pro Browser abgefragt.</p>
    </div>
  );
}
