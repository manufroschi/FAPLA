# Karteikarten und Übungsaufgaben

Eine Datei je Kapitel: `kapitel-1.json` bis `kapitel-10.json`.

- Kap. 1–6: aus den Folien (Blug, WS 2026/27, Termine 2–7). `folie` ist die Foliennummer aus der Fußzeile.
- Kap. 7–10: aus dem Lehrbuch Burggräf/Schuh, *Fabrikplanung*, 2. Aufl. 2021, weil die Folien noch fehlen (`quellentyp: "lehrbuch"`, `folie: null`, dafür `buchabschnitt`). Wird abgeglichen, sobald die Folien da sind.

Prüfen: `python3 scripts/validate_lernen.py` (prüft auch die Verweise auf `content/begriffe.json` und `content/formeln.json`, wenn vorhanden; sonst `--content <ordner>`).

## Kapiteldatei

```json
{
  "kapitel": 5,
  "titel": "…",
  "quelle": "…",
  "quellentyp": "folien | lehrbuch",
  "stand": "2026-12-14",
  "hinweis": "nur bei Kap. 7–10",
  "lernziele": [{"id": "lz5-1", "text": "…"}],
  "karten": [ … ],
  "aufgaben": [ … ]
}
```

## Karte

| Feld | Inhalt |
|---|---|
| `id` | `k5-001` |
| `frage`, `antwort` | Text |
| `typ` | `begriff`, `konzept`, `analyse`, `rechnung` |
| `themen` | Begriffs-IDs aus `content/begriffe.json` |
| `stichworte` | optional: feinere Schlagworte ohne eigenen Begriffseintrag |
| `lernziel` | `lz5-2` |
| `folie` / `buchabschnitt` | Fundstelle |
| `formeln` | Formel-IDs aus `content/formeln.json` |
| `ergaenzung`, `hinweis` | `true`, wenn etwas nicht wörtlich aus der Quelle stammt; `hinweis` sagt, was |

## Aufgabe

Gemeinsame Felder: `id` (`a5-01`), `typ`, `titel`, `aufgabe`, `themen`, `lernziel`, `folie`/`buchabschnitt`, `herkunft`, `ergaenzung`, optional `hinweis`, `formeln`.

`herkunft`: `folie-uebung` (Übung mit Lösung auf den Folien), `folie-beispiel` (Rechen- oder Tabellenbeispiel der Folien), `folie-praxisphase` (Praxisphase/Musterlösung), `neu` (selbst erstellt, immer `ergaenzung: true`).

| `typ` | Zusatzfelder |
|---|---|
| `zuordnung` | `paare: [{links, rechts}]` – die Website mischt die rechte Seite |
| `rechnung` | `gegeben?`, `gesucht?`, `loesungsweg: [..]`, `ergebnis`, `antworten: [{label, wert, einheit, toleranz}]` |
| `multiple-choice` | `optionen`, `korrekt: [index, …]` (auch mehrere), `erklaerung` |
| `wahr-falsch` | `aussagen: [{aussage, korrekt, begruendung}]` |
| `reihenfolge` | `elemente` in richtiger Reihenfolge – die Website mischt sie |

Alle Rechenwerte wurden per Skript nachgerechnet. Wo die Folie keine Lösung zeigt oder Übungsdaten selbst gewählt sind, steht das im `hinweis`.
