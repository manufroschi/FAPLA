export default function Balken({ wert, max, farbe }: { wert: number; max: number; farbe?: string }) {
  const p = max ? Math.round((wert / max) * 100) : 0;
  return (
    <div className="balken" title={`${wert} von ${max}`}>
      <div style={{ width: `${p}%`, background: farbe }} />
    </div>
  );
}
