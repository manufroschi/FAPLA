import { begriffLink, begriffNach, formelLink, formelNach } from '../data';

/** Kleine Link-Chips zu Begriffen (mit Abschnitt in der Zusammenfassung) und Formeln */
export default function Verweise({ themen, formeln, kapitel, folie }: { themen?: string[]; formeln?: string[]; kapitel?: number; folie?: number }) {
  const t = (themen ?? []).filter(Boolean);
  const f = (formeln ?? []).filter(Boolean);
  if (!t.length && !f.length && !kapitel) return null;
  return (
    <div className="verweise">
      {kapitel && (
        <a className="chip chip-kap" href={`#/kapitel/${kapitel}`}>
          Kap. {kapitel}
          {folie ? ` · Folie ${folie}` : ''}
        </a>
      )}
      {t.map((id) => {
        const b = begriffNach.get(id);
        return (
          <a key={id} className="chip" href={begriffLink(id)} data-tip={b?.kurz}>
            {b?.begriff ?? id}
          </a>
        );
      })}
      {f.map((id) => (
        <a key={id} className="chip chip-formel" href={formelLink(id)}>
          ƒ {formelNach.get(id)?.name ?? id}
        </a>
      ))}
    </div>
  );
}
