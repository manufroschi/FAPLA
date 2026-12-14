import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { aufgaben, kapitel, karten } from '../data';
import { ANZAHL_FAECHER, NUTZER, useStore, type Fortschritt as F } from '../store';
import Balken from '../components/Balken';

const FACH_FARBEN = ['#d0d5dd', '#e5484d', '#f76b15', '#ffc53d', '#a3d977', '#46a758', '#1b7f4b'];

function Stapel({ ids, f }: { ids: string[]; f: F }) {
  const z = Array(ANZAHL_FAECHER + 1).fill(0);
  for (const id of ids) z[f.karten[id]?.fach ?? 0]++;
  if (!ids.length) return <span className="klein">–</span>;
  return (
    <div className="stapel" title={z.map((n, i) => `${i === 0 ? 'neu' : 'Fach ' + i}: ${n}`).join(' · ')}>
      {z.map((n, i) => (n ? <div key={i} style={{ flex: n, background: FACH_FARBEN[i] }} /> : null))}
    </div>
  );
}

function kennzahlen(f: F) {
  const gelernt = karten.filter((k) => f.karten[k.id]).length;
  const sicher = karten.filter((k) => (f.karten[k.id]?.fach ?? 0) >= 4).length;
  const geloest = aufgaben.filter((a) => f.aufgaben[a.id]?.geloest).length;
  const gelesen = kapitel.filter((k) => f.gelesen[k.nummer]).length;
  return { gelernt, sicher, geloest, gelesen };
}

export default function Fortschritt() {
  const { nutzer, f, ersetze, gruppe, cloud } = useStore();
  const [andere, setAndere] = useState<Record<string, F>>({});
  useEffect(() => {
    gruppe().then(setAndere);
  }, [gruppe]);
  const datei = useRef<HTMLInputElement>(null);
  const k = kennzahlen(f);

  const tage = Array.from({ length: 21 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (20 - i));
    const t = d.toISOString().slice(0, 10);
    return { t, n: f.lerntage[t] ?? 0 };
  });
  const maxTag = Math.max(1, ...tage.map((x) => x.n));

  const exportieren = () => {
    const blob = new Blob([JSON.stringify({ nutzer, fortschritt: f }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `fapla-fortschritt-${nutzer}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const importieren = async (file: File) => {
    try {
      const d = JSON.parse(await file.text());
      if (!d.fortschritt) throw new Error();
      if (d.nutzer && d.nutzer !== nutzer && !confirm(`Die Datei gehört zu ${d.nutzer}. Trotzdem für ${nutzer} übernehmen?`)) return;
      ersetze(d.fortschritt);
      alert('Import abgeschlossen. Der Stand wurde mit deinem bisherigen zusammengeführt.');
    } catch {
      alert('Die Datei konnte nicht gelesen werden.');
    }
  };

  return (
    <div>
      <h1>Lernfortschritt</h1>
      <div className="kacheln">
        <div className="kachel">
          <span className="zahl">
            {k.gelesen}/{kapitel.filter((x) => x.status === 'inhalt').length}
          </span>
          <span>Kapitel gelesen</span>
        </div>
        <div className="kachel">
          <span className="zahl">
            {k.gelernt}/{karten.length}
          </span>
          <span>Karten angefangen</span>
        </div>
        <div className="kachel betont">
          <span className="zahl">
            {k.sicher}/{karten.length}
          </span>
          <span>Karten sicher (ab Fach 4)</span>
        </div>
        <div className="kachel">
          <span className="zahl">
            {k.geloest}/{aufgaben.length}
          </span>
          <span>Aufgaben gelöst</span>
        </div>
      </div>

      <h2>Nach Kapitel</h2>
      <div className="tabelle">
        <table className="fortschritt">
          <thead>
            <tr>
              <th>Kapitel</th>
              <th>Gelesen</th>
              <th>Karten nach Fach</th>
              <th>Aufgaben</th>
            </tr>
          </thead>
          <tbody>
            {kapitel.map((kp) => {
              const ids = karten.filter((x) => x.kapitel === kp.nummer).map((x) => x.id);
              const au = aufgaben.filter((x) => x.kapitel === kp.nummer);
              const gl = au.filter((x) => f.aufgaben[x.id]?.geloest).length;
              return (
                <tr key={kp.nummer} className={`status-${kp.status}`}>
                  <td>
                    <Link to={`/kapitel/${kp.nummer}`}>
                      {kp.nummer}. {kp.titel}
                    </Link>
                  </td>
                  <td>
                    {kp.status === 'inhalt' ? (
                      <>
                        {f.gelesen[kp.nummer] ? '✓ ' : ''}
                        <span className="klein">
                          {Object.keys(f.gelesen).filter((x) => x.startsWith(`${kp.nummer}:`) && f.gelesen[x]).length}/{(kp.body.match(/^#{2,3}\s/gm) ?? []).length} Abschnitte
                        </span>
                      </>
                    ) : (
                      '–'
                    )}
                  </td>
                  <td>
                    <Stapel ids={ids} f={f} />
                  </td>
                  <td>
                    {au.length ? (
                      <>
                        <Balken wert={gl} max={au.length} /> <span className="klein">{gl}/{au.length}</span>
                      </>
                    ) : (
                      '–'
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="legende">
        {FACH_FARBEN.map((c, i) => (
          <span key={i}>
            <i style={{ background: c }} />
            {i === 0 ? 'neu' : `Fach ${i}`}
          </span>
        ))}
      </div>

      <h2>Aktivität (letzte 3 Wochen)</h2>
      <div className="aktivitaet">
        {tage.map((x) => (
          <div key={x.t} title={`${x.t}: ${x.n} Lernaktionen`} style={{ height: `${(x.n / maxTag) * 100}%` }} className={x.n ? '' : 'null'} />
        ))}
      </div>

      <h2>Gruppe{cloud ? '' : ' (auf diesem Gerät)'}</h2>
      <table className="gruppe">
        <thead>
          <tr>
            <th></th>
            <th>Kapitel gelesen</th>
            <th>Karten sicher</th>
            <th>Aufgaben gelöst</th>
          </tr>
        </thead>
        <tbody>
          {NUTZER.map((n) => {
            const g = n === nutzer ? kennzahlen(f) : andere[n] ? kennzahlen(andere[n]) : null;
            if (!g) return (<tr key={n}><td>{n}</td><td colSpan={3} className="klein">noch nicht gestartet</td></tr>);
            return (
              <tr key={n} className={n === nutzer ? 'ich' : ''}>
                <td>{n}</td>
                <td>{g.gelesen}</td>
                <td>
                  {g.sicher}/{karten.length}
                </td>
                <td>
                  {g.geloest}/{aufgaben.length}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {!cloud && <p className="klein">Der Lernstand liegt im Browser. Jede Person sieht hier nur, was auf diesem Gerät gelernt wurde.</p>}

      <h2>Sichern</h2>
      <div className="filter">
        <button onClick={exportieren}>Fortschritt exportieren</button>
        <button onClick={() => datei.current?.click()}>Fortschritt importieren (wird zusammengeführt)</button>
        <input ref={datei} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importieren(e.target.files[0])} />
      </div>
    </div>
  );
}
