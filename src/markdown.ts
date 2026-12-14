import { marked } from 'marked';
import katex from 'katex';
import { aufgabeLink, aufgaben, begriffLink, begriffNach, formelLink, formelNach, formeln, karten, slug } from './data';
import type { Formel } from './types';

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
export interface RenderOptionen {
  /** Kapitelseite: Formel-Kacheln einfügen und Abschnitte abhakbar machen */
  kapitel?: number;
  favoriten?: Record<string, boolean>;
  gelesen?: Record<string, boolean>;
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** HTML einer Formel-Kachel mit ausklappbarer Symbol-Legende und Links */
function formelKachel(f: Formel, fav: boolean): string {
  const tex = f.formel_latex ? mathe(f.formel_latex, true) : `<code>${esc(f.formel_text ?? '')}</code>`;
  const vars = (f.variablen ?? [])
    .map((v) => `<tr><td>${esc(v.symbol)}</td><td>${esc(v.bedeutung)}</td><td>${esc(v.einheit ?? '')}</td></tr>`)
    .join('');
  const nA = aufgaben.filter((a) => a.formeln?.includes(f.id)).length;
  const nK = karten.filter((k) => k.formeln?.includes(f.id)).length;
  const bsp = f.beispiel && (f.beispiel.aufgabe || f.beispiel.rechnung)
    ? `<details><summary>Beispiel</summary>${f.beispiel.aufgabe ? `<p>${esc(f.beispiel.aufgabe)}</p>` : ''}${f.beispiel.rechnung ? `<p class="rechnung">${esc(f.beispiel.rechnung)}</p>` : ''}${f.beispiel.ergebnis ? `<p><strong>Ergebnis: ${esc(f.beispiel.ergebnis)}</strong></p>` : ''}</details>`
    : '';
  return `<div class="formel-kachel" id="kachel-${esc(f.id)}">
  <div class="fk-kopf"><span class="fk-name">ƒ ${esc(f.name)}</span><button class="stern ${fav ? 'an' : ''}" data-fav="${esc(f.id)}" title="${fav ? 'Favorit entfernen' : 'Als Favorit merken'}">${fav ? '★' : '☆'}</button></div>
  <div class="formel-tex">${tex}</div>
  ${vars ? `<details class="fk-symbole"><summary>Was bedeuten die Symbole?</summary><table class="variablen"><tbody>${vars}</tbody></table></details>` : ''}
  ${bsp}
  <div class="verweise">
    <a class="chip chip-formel" href="${formelLink(f.id)}">In der Formelsammlung</a>
    ${nA ? `<a class="chip" href="#/aufgaben?f=${encodeURIComponent(f.id)}">Aufgaben (${nA})</a>` : ''}
    ${nK ? `<a class="chip" href="#/karten?f=${encodeURIComponent(f.id)}">Karteikarten (${nK})</a>` : ''}
  </div>
</div>`;
}

export function renderMarkdown(md: string, opt: RenderOptionen = {}): { html: string; abschnitte: { id: string; text: string; ebene: number }[] } {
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

  const formelStellen = new Map<string, Element>();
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
      if (!formelStellen.has(id)) formelStellen.set(id, a);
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

  if (opt.kapitel) {
    // Formel-Kacheln: hinter dem Absatz, der die Formel zuerst erwähnt; sonst am Ende ihres Abschnitts
    const block = (el: Element) => {
      let b: Element = el;
      while (b.parentElement && b.parentElement !== wurzel) b = b.parentElement;
      return b;
    };
    const ziele = new Map<Element, Formel[]>();
    for (const f of formeln.filter((x) => x.kapitel === opt.kapitel)) {
      let ziel: Element | null = null;
      const stelle = formelStellen.get(f.id);
      if (stelle) ziel = block(stelle);
      else if (f.abschnitt) {
        const h = wurzel.querySelector(`[id="${f.abschnitt}"]`);
        if (h) {
          const ebene = Number(h.tagName[1]);
          let b: Element = h;
          while (b.nextElementSibling && !(/^H[1-6]$/.test(b.nextElementSibling.tagName) && Number(b.nextElementSibling.tagName[1]) <= ebene)) b = b.nextElementSibling;
          ziel = b;
        }
      }
      if (ziel) ziele.set(ziel, [...(ziele.get(ziel) ?? []), f]);
    }
    for (const [ziel, liste] of ziele) {
      const w = doc.createElement('div');
      w.className = 'formel-kacheln';
      w.innerHTML = liste.map((f) => formelKachel(f, !!opt.favoriten?.[f.id])).join('');
      ziel.after(w);
    }
    // Abschnitte abhakbar
    wurzel.querySelectorAll('h2[id], h3[id]').forEach((h) => {
      const erledigt = !!opt.gelesen?.[`${opt.kapitel}:${h.id}`];
      if (erledigt) h.classList.add('erledigt');
      const b = doc.createElement('button');
      b.className = `abhaken ${erledigt ? 'an' : ''}`;
      b.setAttribute('data-abschnitt', h.id);
      b.setAttribute('title', erledigt ? 'Als ungelesen markieren' : 'Abschnitt als gelesen abhaken');
      b.textContent = erledigt ? '✓ gelesen' : '○ abhaken';
      h.appendChild(b);
    });
  }

  return { html: wurzel.innerHTML, abschnitte };
}

/** Kurztext (Karten, Aufgaben) mit Inline-Markdown und Formeln */
export function inline(md: string): string {
  return renderMarkdown(md).html;
}
