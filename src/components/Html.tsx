import { useMemo } from 'react';
import { inline } from '../markdown';

/** Zeigt kurzen Markdown-Text (Karten, Aufgaben) mit Querverweisen und Formeln an */
export default function Html({ md, className }: { md: string; className?: string }) {
  const html = useMemo(() => inline(md ?? ''), [md]);
  return <div className={`md ${className ?? ''}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
