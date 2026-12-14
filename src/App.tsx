import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { useStore } from './store';
import { istDemo } from './data';
import Login from './pages/Login';
import Sperre from './pages/Sperre';
import ThemaSchalter from './thema';
import Tooltip from './components/Tooltip';
import Start from './pages/Start';
import KapitelListe from './pages/KapitelListe';
import KapitelSeite from './pages/KapitelSeite';
import Begriffe from './pages/Begriffe';
import Formeln from './pages/Formeln';
import Karten from './pages/Karten';
import Aufgaben from './pages/Aufgaben';
import Fortschritt from './pages/Fortschritt';
import Notizen from './pages/Notizen';
import Doku from './pages/Doku';

const SYNC_TEXT: Record<string, string> = {
  synchron: 'Gespeichert und synchronisiert',
  verbinde: 'Wird gespeichert …',
  offline: 'Offline – Änderungen werden später hochgeladen',
  fehler: 'Speichern in der Cloud fehlgeschlagen – lokal gesichert',
  lokal: 'Nur in diesem Browser gespeichert',
};

const MENUE = [
  { to: '/', text: 'Start', end: true },
  { to: '/kapitel', text: 'Zusammenfassungen' },
  { to: '/begriffe', text: 'Begriffe' },
  { to: '/formeln', text: 'Formeln' },
  { to: '/karten', text: 'Karteikarten' },
  { to: '/aufgaben', text: 'Aufgaben' },
  { to: '/fortschritt', text: 'Fortschritt' },
  { to: '/notizen', text: 'Notizen' },
  { to: '/doku', text: 'Gruppen-Doku' },
];

export default function App() {
  const { nutzer, abmelden, bereit, frei, cloud, sync } = useStore();
  if (!bereit) return <div className="login"><p className="unter">Lade …</p></div>;
  if (!frei || !nutzer)
    return (
      <>
        <ThemaSchalter className="thema-ecke" />
        {!frei ? <Sperre /> : <Login />}
      </>
    );
  return (
    <div className="rahmen">
      <header className="kopf">
        <NavLink to="/" className="logo">
          FAPLA <span>Fabrikplanung</span>
        </NavLink>
        <nav>
          {MENUE.map((m) => (
            <NavLink key={m.to} to={m.to} end={m.end}>
              {m.text}
            </NavLink>
          ))}
        </nav>
        <div className="wer">
          <ThemaSchalter />
          <span className="avatar">{nutzer[0]}</span>
          {nutzer}
          {cloud && (
            <span className={`sync sync-${sync}`} title={SYNC_TEXT[sync]}>
              ●
            </span>
          )}
          <button className="leise" onClick={abmelden}>
            Wechseln
          </button>
        </div>
      </header>
      {istDemo && (
        <div className="hinweis-band">
          Demo-Inhalte: Die echten Zusammenfassungen und Karten werden gerade erstellt und erscheinen hier automatisch, sobald sie im Repo liegen.
        </div>
      )}
      <Tooltip />
      <main>
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/kapitel" element={<KapitelListe />} />
          <Route path="/kapitel/:nr" element={<KapitelSeite />} />
          <Route path="/begriffe" element={<Begriffe />} />
          <Route path="/formeln" element={<Formeln />} />
          <Route path="/karten" element={<Karten />} />
          <Route path="/aufgaben" element={<Aufgaben />} />
          <Route path="/fortschritt" element={<Fortschritt />} />
          <Route path="/notizen" element={<Notizen />} />
          <Route path="/doku" element={<Doku />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}
