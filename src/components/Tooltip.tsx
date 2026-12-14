import { useEffect, useRef, useState } from 'react';

/**
 * Ein globaler Tooltip für alle Elemente mit data-tip.
 * Liegt fest über der Seite (position: fixed), wird also weder von Seitenleisten abgeschnitten
 * noch von Nachbarelementen verdeckt.
 */
export default function Tooltip() {
  const [tip, setTip] = useState<{ text: string; x: number; y: number; oben: boolean } | null>(null);
  const ziel = useRef<Element | null>(null);

  useEffect(() => {
    const zeigen = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.('[data-tip]');
      if (!el || el === ziel.current) return;
      const text = el.getAttribute('data-tip');
      if (!text) return;
      ziel.current = el;
      const r = el.getBoundingClientRect();
      const oben = r.bottom + 120 > window.innerHeight; // unten kein Platz → darüber anzeigen
      setTip({ text, x: Math.min(Math.max(8, r.left), window.innerWidth - 340), y: oben ? r.top - 6 : r.bottom + 6, oben });
    };
    const verstecken = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.('[data-tip]');
      const nach = (e as MouseEvent).relatedTarget as Element | null;
      if (el && nach && el.contains(nach)) return;
      ziel.current = null;
      setTip(null);
    };
    const weg = () => {
      ziel.current = null;
      setTip(null);
    };
    document.addEventListener('mouseover', zeigen);
    document.addEventListener('mouseout', verstecken);
    document.addEventListener('focusin', zeigen);
    document.addEventListener('focusout', weg);
    window.addEventListener('scroll', weg, true);
    window.addEventListener('hashchange', weg);
    return () => {
      document.removeEventListener('mouseover', zeigen);
      document.removeEventListener('mouseout', verstecken);
      document.removeEventListener('focusin', zeigen);
      document.removeEventListener('focusout', weg);
      window.removeEventListener('scroll', weg, true);
      window.removeEventListener('hashchange', weg);
    };
  }, []);

  if (!tip) return null;
  return (
    <div className={`tooltip ${tip.oben ? 'oben' : ''}`} style={{ left: tip.x, top: tip.y }} role="tooltip">
      {tip.text}
    </div>
  );
}
