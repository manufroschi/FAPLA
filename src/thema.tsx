import { useEffect, useState } from 'react';

type Thema = 'hell' | 'dunkel';
const SCHLUESSEL = 'fapla:v1:thema';

function start(): Thema {
  const gespeichert = localStorage.getItem(SCHLUESSEL);
  if (gespeichert === 'hell' || gespeichert === 'dunkel') return gespeichert;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dunkel' : 'hell';
}

export function anwenden(t: Thema) {
  document.documentElement.dataset.theme = t === 'dunkel' ? 'dark' : 'light';
}

/** Umschalter Tag-/Nachtmodus; Wahl wird je Browser gespeichert, sonst Systemeinstellung */
export default function ThemaSchalter({ className }: { className?: string }) {
  const [thema, setThema] = useState<Thema>(start);
  useEffect(() => anwenden(thema), [thema]);
  const dunkel = thema === 'dunkel';
  return (
    <button
      className={`thema ${className ?? ''}`}
      title={dunkel ? 'Tagmodus' : 'Nachtmodus'}
      aria-label={dunkel ? 'Zum Tagmodus wechseln' : 'Zum Nachtmodus wechseln'}
      onClick={() => {
        const neu: Thema = dunkel ? 'hell' : 'dunkel';
        localStorage.setItem(SCHLUESSEL, neu);
        setThema(neu);
      }}
    >
      {dunkel ? '☀️' : '🌙'}
    </button>
  );
}
