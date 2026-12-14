import { useMemo, useRef, useState } from 'react';
import { formeln } from '../data';
import { renderMarkdown } from '../markdown';

const BAUSTEINE: { text: string; vor: string; nach?: string; titel: string }[] = [
  { text: '$x$', vor: '$', nach: '$', titel: 'Formel im Text' },
  { text: '$$', vor: '$$\n', nach: '\n$$', titel: 'Abgesetzte Formel' },
  { text: 'a/b', vor: '\\frac{', nach: '}{}', titel: 'Bruch' },
  { text: '√', vor: '\\sqrt{', nach: '}', titel: 'Wurzel' },
  { text: 'xₙ', vor: '_{', nach: '}', titel: 'Index' },
  { text: 'xⁿ', vor: '^{', nach: '}', titel: 'Hochzahl' },
  { text: 'Σ', vor: '\\sum_{i=1}^{n} ', titel: 'Summe' },
  { text: '·', vor: '\\cdot ', titel: 'Malpunkt' },
  { text: '≈', vor: '\\approx ', titel: 'ungefähr' },
  { text: '≤', vor: '\\le ', titel: 'kleiner gleich' },
  { text: '⌈x⌉', vor: '\\lceil ', nach: ' \\rceil', titel: 'aufrunden' },
  { text: 'α', vor: '\\alpha ', titel: 'alpha' },
  { text: 'σ', vor: '\\sigma ', titel: 'sigma' },
  { text: 'μ', vor: '\\mu ', titel: 'mu' },
  { text: 'Δ', vor: '\\Delta ', titel: 'Delta' },
  { text: '**B**', vor: '**', nach: '**', titel: 'fett' },
];

/** Eingabe mit LaTeX-Bausteinen, Formel-Einfügen und Live-Vorschau (Markdown + $…$ / $$…$$) */
export default function LatexEditor({
  wert,
  setWert,
  zeilen = 8,
  platzhalter,
  onStrgEnter,
  vorschauImmer = true,
}: {
  wert: string;
  setWert: (s: string) => void;
  zeilen?: number;
  platzhalter?: string;
  onStrgEnter?: () => void;
  vorschauImmer?: boolean;
}) {
  const feld = useRef<HTMLTextAreaElement>(null);
  const [formel, setFormel] = useState('');
  const vorschau = useMemo(() => (wert.trim() ? renderMarkdown(wert).html : ''), [wert]);

  const einfuegen = (vor: string, nach = '') => {
    const t = feld.current;
    if (!t) return setWert(wert + vor + nach);
    const a = t.selectionStart, b = t.selectionEnd;
    const neu = wert.slice(0, a) + vor + wert.slice(a, b) + nach + wert.slice(b);
    setWert(neu);
    requestAnimationFrame(() => {
      t.focus();
      const pos = a + vor.length + (b - a);
      t.setSelectionRange(pos, pos);
    });
  };

  return (
    <div className="latex-editor">
      <div className="bausteine">
        {BAUSTEINE.map((b) => (
          <button key={b.titel} type="button" title={b.titel} onClick={() => einfuegen(b.vor, b.nach)}>
            {b.text}
          </button>
        ))}
        <select
          value={formel}
          title="Formel aus der Formelsammlung einfügen"
          onChange={(e) => {
            const f = formeln.find((x) => x.id === e.target.value);
            if (f) einfuegen(`$$\n${f.formel_latex ?? f.formel_text ?? ''}\n$$\n`);
            setFormel('');
          }}
        >
          <option value="">ƒ Formel einfügen …</option>
          {formeln.map((f) => (
            <option key={f.id} value={f.id}>
              Kap. {f.kapitel}: {f.name}
            </option>
          ))}
        </select>
      </div>
      <textarea
        ref={feld}
        rows={zeilen}
        value={wert}
        placeholder={platzhalter}
        spellCheck
        onChange={(e) => setWert(e.target.value)}
        onKeyDown={(e) => {
          if (onStrgEnter && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            onStrgEnter();
          }
        }}
      />
      {(vorschauImmer || vorschau) && (
        <div className="vorschau">
          <span className="klein">Vorschau</span>
          {vorschau ? <div className="md" dangerouslySetInnerHTML={{ __html: vorschau }} /> : <p className="leer">Noch leer.</p>}
        </div>
      )}
    </div>
  );
}
