import { marked } from 'marked';
import katex from 'katex';
import { aufgabeLink, begriffLink, begriffNach, formelLink, formelNach, slug } from './data';

function mathe(tex: string, block: boolean): string {
  try {
    return katex.renderToString(tex, { displayMode: block, throwOnError: false });
  } catch {
    return tex;
  }
}

/**
 * Wandelt Markdown in HTML um und ergänzt:
 * - IDs für Überschriften (Slug-Regel), damit #begriff-Links auf Abschnitte springen
 * - Querverweise: #begriff:<id>, #formel:<id>, #uebung:<id>
 * - farbige Kästen für "> **Ergänzung:**" und "> **Demo-Inhalt:**"
 * - Formeln in $...$ und $$...$$ (KaTeX)
 */
export function renderMarkdown(md: string): { html: string; abschnitte: { id: string; text: string; ebene: number }[] } {
  const platz: string[] = [];
  const merke = (html: string) => `@@M${platz.push(html) - 1}@@`;
  let quelle = md.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => merke(mathe(t, true)));
  quelle = quelle.replace(/(^|[^\\$])\$([^\s$][^$\n]*?)\$/g, (_, v, t) => v + merke(mathe(t, false)));

  let html = marked.parse(quelle, { async: false }) as string;
  html = html.replace(/@@M(\d+)@@/g, (_, i) => platz[Number(i)]);

  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const wurzel = doc.body.firstElementChild!;
  const abschnitte: { id: string; text: string; ebene: number }[] = [];
  const vergeben = new Set<string>();
  wurzel.querySelectorAll('h1,h2,h3,h4').forEach((h) => {
    let id = slug(h.textContent ?? '');
    let n = 2;
    while (vergeben.has(id)) id = `${slug(h.textContent ?? '')}-${n++}`;
    vergeben.add(id);
    h.id = id;
    const ebene = Number(h.tagName[1]);
    if (ebene <= 3) abschnitte.push({ id, text: h.textContent ?? '', ebene });
  });

  wurzel.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href') ?? '';
    const m = href.match(/^#(begriff|formel|uebung):(.+)$/);
    if (!m) {
      if (/^https?:/.test(href)) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      }
      return;
    }
    const [, art, id] = m;
    a.classList.add('xref', `xref-${art}`);
    if (art === 'begriff') {
      a.setAttribute('href', begriffLink(id));
      const b = begriffNach.get(id);
      if (b) a.setAttribute('data-tip', `${b.begriff}: ${b.kurz}`);
      else a.classList.add('xref-fehlt');
    } else if (art === 'formel') {
      a.setAttribute('href', formelLink(id));
      const f = formelNach.get(id);
      if (f) a.setAttribute('data-tip', `${f.name}: ${f.formel_text ?? ''}`);
      else a.classList.add('xref-fehlt');
    } else {
      a.setAttribute('href', aufgabeLink(id));
      a.setAttribute('data-tip', 'Zur Übung');
    }
  });

  wurzel.querySelectorAll('blockquote').forEach((q) => {
    const t = q.textContent?.trim() ?? '';
    if (/^Ergänzung:/i.test(t)) q.classList.add('ergaenzung');
    else if (/^(Demo-Inhalt|Hinweis):/i.test(t)) q.classList.add('demo');
    else if (/^(Merke|Wichtig|Klausur)/i.test(t)) q.classList.add('merke');
  });
  wurzel.querySelectorAll('table').forEach((t) => {
    const w = doc.createElement('div');
    w.className = 'tabelle';
    t.replaceWith(w);
    w.appendChild(t);
  });

  return { html: wurzel.innerHTML, abschnitte };
}

/** Kurztext (Karten, Aufgaben) mit Inline-Markdown und Formeln */
export function inline(md: string): string {
  return renderMarkdown(md).html;
}
