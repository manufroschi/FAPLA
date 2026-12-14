# Lerninhalte Fabrikplanung

Inhaltsdaten für die Lernwebsite (Grundlage: Folien Blug WS 2026/27 und Burggräf/Schuh, *Fabrikplanung*, 2. Aufl. 2021).

- `kapitel/kapN.md` – Zusammenfassung je Kapitel, YAML-Front-Matter (`id`, `nummer`, `titel`, `termin`, `quelle`, `lernziele`).
- `begriffe.json` – Begriffsverzeichnis: `id`, `begriff`, `kapitel`, `abschnitt` (Überschriften-Slug), `kurz`, `verwandt`.
- `formeln.json` – Formelsammlung: `id`, `name`, `kapitel`, `abschnitt`, `formel_text`, `formel_latex`, `variablen[]`, `hinweise`, `beispiel`, `quelle`, `verwandt`.

Querverweise im Markdown: `[Text](#begriff:<id>)` und `[Text](#formel:<id>)`.
Slug-Regel für Überschriften: Kleinschreibung, ä→ae, ö→oe, ü→ue, ß→ss, alles außer a–z/0–9 → `-`.
Inhalte, die nicht aus Folien oder Lehrbuch stammen, sind als `> **Ergänzung …:**` markiert; Rechenbeispiele nennen ihre Quelle.
Übungsaufgaben liegen getrennt unter `data/lernen/`.

Kapitel 1–6 beruhen auf den Folien (mit Lehrbuch abgeglichen). Kapitel 7–10 beruhen vorerst nur auf dem Lehrbuch, weil die Folien zu T8–T11 noch fehlen; sie tragen dazu einen Hinweis oben im Text und werden nach Erhalt der Folien abgeglichen.
