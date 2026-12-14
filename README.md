# FAPLA – Lernwebsite Fabrikplanung

Klausurvorbereitung Fabrikplanung (WS 2026/27) für Merges, Hannes, Manu und Marie.

## Bereiche

| Bereich | Was es kann |
|---|---|
| **Zusammenfassungen** | ein Kapitel je Seite, Inhaltsverzeichnis, Lernziele, Querverweise auf Begriffe, Formeln und Übungen (mit Tooltip), „gelesen“-Haken |
| **Begriffe** | Glossar mit Suche; jeder Begriff springt zum passenden Abschnitt |
| **Formeln** | Formelsammlung mit KaTeX, Variablen, Beispiel, Filter nach Kapitel, Favoriten ★ |
| **Karteikarten** | Lernkartei mit 6 Fächern (Phase-6-Prinzip), Markieren ★, Filter nach Kapitel, Modus und Kartentyp |
| **Aufgaben** | Zuordnung, Reihenfolge, Multiple Choice, Wahr/Falsch, Rechnung (Lösung aufdecken, selbst bewerten) |
| **Fortschritt** | Kapitel gelesen, Karten je Fach, gelöste Aufgaben, Aktivität, Gruppenvergleich, Export/Import |

## Entwickeln

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Ergebnis in dist/
```

## Inhalte einpflegen

Die Website liest die Inhalte beim Bauen direkt aus dem Repo. Solange dort nichts liegt, zeigt sie die Demo-Daten aus `src/demo/`.

```
content/
  kapitel/kap1.md … kapN.md   Markdown mit YAML-Front-Matter (id, nummer, titel, termin, lernziele[], quelle)
  begriffe.json               [{id, begriff, kapitel, abschnitt, kurz, verwandt[]}]
  formeln.json                [{id, name, kapitel, abschnitt, formel_text, formel_latex, variablen[], hinweise, beispiel, quelle, verwandt[]}]
  uebungen.json               [{id, kapitel, typ, titel, aufgabe, daten, loesung, schritte[], quelle, formeln[]}]
data/lernen/
  kapitel-1.json …            {kapitel, titel, lernziele[], karten[], aufgaben[]}
```

Querverweise im Markdown: `[ABC-Analyse](#begriff:abc-analyse)`, `[Andler](#formel:andler-losgroesse)`, `[Übung](#uebung:u3-01)`.
Überschriften bekommen IDs nach der Slug-Regel (klein, ä→ae, ö→oe, ü→ue, ß→ss, sonst „-“); `abschnitt` in Begriffen und Formeln verweist darauf.
Blockquotes, die mit `**Ergänzung:**` beginnen, werden gelb hervorgehoben. Formeln im Text gehen mit `$…$` und `$$…$$`.
Die Kapitelliste mit Terminen und Lernzielen für noch fehlende Kapitel steht in `src/kapitel-meta.json`.

## Annahmen

- **Login:** einfache Profilauswahl ohne Passwort. Für vier Personen genügt das; echte Konten bräuchten einen Server.
- **Speicherung:** Lernstand je Person im `localStorage` des Browsers. Wer Geräte wechselt, nutzt Export/Import auf der Fortschrittsseite.
- **Kartei-Intervalle:** Fach 1–6 = 1, 2, 4, 8, 16, 32 Tage. Nicht gewusst → zurück in Fach 1 und noch einmal am Ende der Runde.
- **Hosting:** GitHub Pages über `.github/workflows/pages.yml` bei Push auf `main` (in den Repo-Einstellungen unter Pages „GitHub Actions“ als Quelle wählen).
