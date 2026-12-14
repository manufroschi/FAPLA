---
id: kap10
nummer: 10
titel: Integriertes Anlaufmanagement
termin: T11
quelle: "Burggräf/Schuh (Hrsg.): Fabrikplanung, 2. Aufl. 2021, Kap. 10 (Folien zu T11 folgen und werden nachgetragen)"
lernziele:
  - Das Anlaufmanagement in die Fabrikplanung einordnen
  - Die Spannungsfelder Produktion vs. Erprobung, Instabilität und Zielsysteme erklären
  - Einflussgrößen auf den Anlauf nennen
  - Die Anlaufkurve (Potenz- und S-Funktion) beschreiben und anwenden
  - Die Stufen Prototypen-, Vor-, Nullserie und Hochlauf unterscheiden
  - Aufgaben des Anlaufmanagements (Produkteinführung, Änderungs-, Störungsmanagement, Qualifizierung, Logistik, Anlagenbeschaffung) erläutern
---

# Kapitel 10: Integriertes Anlaufmanagement

> **Hinweis:** Zu diesem Kapitel liegen noch keine Folien vor. Die Zusammenfassung folgt dem Lehrbuch Burggräf/Schuh (Kap. 10). Sobald die Folien zu T11 da sind, wird abgeglichen und ergänzt.

Das **[Anlaufmanagement](#begriff:anlaufmanagement)** führt das neue Produktionssystem vom ersten Teil bis zur stabilen Serie. Für die Halle: **Inbetriebnahme und Hochlauf** (Kick-off-Plan T11).

## 10.1 Grundlagen des Anlaufmanagements

### Einordnung in die Fabrikplanung

Klassische Fabrikplanungsmodelle enden mit der Ausführungsplanung (Inbetriebnahme, Abnahme, Umzugsplanung). Im **nicht-konsekutiven, agilen** Planungsprozess (parallele Arbeit in interdisziplinären Teams) setzt das Anlaufmanagement dagegen **früh** an:

- Es ist eine **Unterstützungsfunktion**, die nach dem Prinzip des **Simultaneous Engineering** parallel zur Planung läuft.
- Schon ab Machbarkeitsanalyse und Konzept prüft es die Planung laufend und bewertet ihren **Reifegrad**.
- Es gleicht die Zielsysteme der Bereiche ab und sorgt dafür, dass die Ergebnisse der [Planungsdomänen](#begriff:planungsdomaenen) zusammenpassen; Störungen und Änderungen werden systematisch behandelt.
- Fabrikplanungs- und Anlauforganisation gehen ineinander über.

### Spannungsfelder im Anlauf

[Spannungsfelder](#begriff:anlauf-spannungsfelder):

1. **Produktion vs. Erprobung:** Kundenfähige Teile liefern und Termine halten vs. das System erproben, Erfahrung sammeln und Mitarbeitende qualifizieren. Vom ersten Prototyp bis zur Kammlinie vergehen je nach Branche ein bis zwei Jahre.
2. **Instabilität:** Der Anlauf hat zeitveränderliche Zustände; das Verhalten ist nicht vorhersagbar, die reale weicht stark von der geplanten Anlaufkurve ab. Ziel ist der Übergang in einen **stabilen Zustand** („sichere Produktion"), definierbar z. B. über einen Zeitpunkt nach Produktionsstart, eine erreichte Durchlaufzeit, eine Zahl fehlerfreier Teile, die geplanten Stückkosten oder die Qualitätsziele. Typische Störungen: Fehlteile, falsche Konstruktionsstände, Qualitätsmängel, fehlende Lager-/Bereitstellflächen, Unterkapazität, fehlende Werkzeug- oder Teilefreigabe.
3. **Abgleich der Zielsysteme:** Hauptziele Leistung, Kosten, Zeit stehen im Konflikt; dazu viele Unterziele (Fehler-, Ausschussquote, Änderungen, Logistikkosten, Termintreue, Quality Gates). Lokale Ziele einzelner Abteilungen weichen vom globalen Ziel (Erfolg des Serienanlaufs) ab: Entwicklung und Qualität wollen früh Informationen, aber einen späten Hochlauf; der Vertrieb will schnell hohe Stückzahlen; Produktionsplanung und Logistik wollen konstante Bedarfe.

### Einflussgrößen auf den Anlauf

Elf [Einflussgrößen](#begriff:anlauf-einflussgroessen), technologisch oder organisatorisch:

Vielfalt (Teile, Prozesse), Varianz (Varianten), Neuheitsgrad, Dimensionierung, Automatisierungsgrad, Mitarbeiterqualifikation, Produktionsform, Verkettung, Losgröße, Wertschöpfungstiefe, sprachliche und kulturelle Einflüsse.

### Anlaufkurve

Die **[Anlaufkurve](#begriff:anlaufkurve)** zeigt das Produktionsvolumen je Zeitraum über die Anlaufperiode (x-Achse z. B. Monate, y-Achse Output je Zeitraum oder Anteil an der Maximalkapazität). Sie beginnt mit den ersten Teilen auf einer Qualifizierungslinie und endet an der **Kammlinie** (geplante Normalproduktivität). Begründung für den steigenden Verlauf: **Lern- bzw. Erfahrungskurven**.

- **[Potenzfunktion](#formel:anlaufkurve-potenz):** Yᵢ = α · xᵢ^β (am häufigsten verwendet); die Steigung wächst mit α und β.
- **[S-Kurve](#formel:anlaufkurve-s)** (Stanford-Kurve): in der Praxis typisch. Erst flach (Erprobung), dann steil (Lernen), dann Abflachen vor der Kammlinie; mathematisch zwei Potenzfunktionen für zwei Bereiche.
- **Anwendung:** Zielgrößen festlegen (Kammlinienstückzahl, Markteintritt, kundenfähige Stückzahl bei Markteintritt), α aus der Art der Umstellung und den Produktionstests, β aus vergangenen ähnlichen Anläufen schätzen. Ergebnis ist eine **Soll-Anlaufkurve**, an der der Fortschritt gemessen wird; bei Abweichung greift das Anlaufmanagement ein.

### Stufen des Produktionsanlaufs

[Stufen](#begriff:anlaufstufen) (v. a. Automobilindustrie):

1. **Prototypenserie:** Versuchswerkzeuge (einfach, kurze Lebensdauer); mehrere Iterationen bis zum Serienwerkzeug; Rapid Prototyping kann die Phase verkürzen, aber nicht ersetzen.
2. **Vorserie:** nach Freigabe des Serienanlaufs; Teile aus Vorserien- bzw. seriennahen Versuchswerkzeugen, noch nicht kundenfähig; Fertigungs- und Montageabläufe werden getestet; Betriebsmittelplanung bis Ende der Vorserie abgeschlossen.
3. **Nullserie:** alle Teile auf **Serienwerkzeugen**, Kaufteile aus der Serienproduktion der Lieferanten, späteres Serienpersonal; seriennahe Bedingungen. Oft noch umfangreiche Änderungen.
4. **Produktionshochlauf:** vom **SOP** („Start of Production", „Job No. 1", erstes kundenfähiges Produkt) bis zur Kammlinie; danach Serienbetrieb.

### Zielsystem im Anlauf

[Zielsystem nach Zeugträger](#begriff:anlauf-zielsystem), drei Ebenen mit **dynamischer Gewichtung** je nach Anlauffortschritt:

- **Ergebnisebene:** Termin (**Time-to-market**, **Time-to-volume**), Effektivität (Leistung, Gutteilmenge, Qualität), Effizienz (wenig Ressourcen, niedrige Anlaufkosten).
- **Betriebsebene:** Phase 1 Qualität und Zuverlässigkeit der Anlagen, Phase 2 Mengenleistung, vor der Kammlinie organisatorische Maßnahmen.
- **Basisebene:** Gewinnung und Nutzung von **Erfahrungswissen** als Kernkompetenz.

### Anlaufmanagement als Querschnittsaufgabe

Im Anlauf werden alle zuvor getrennt geplanten Objekte und Disziplinen erstmals zusammengeführt, bei Hersteller und Zulieferern. Unterschiedliche Befugnisse und Interessen führen zu Reibungsverlusten, Kommunikationsdefiziten und Schuldzuweisungen; Fehler wirken auf nachfolgende Prozesse.

## 10.2 Aufgaben des Anlaufmanagements

### Produkteinführung

[Produkteinführung](#begriff:produkteinfuehrung) mehrerer Varianten:

| | parallel | sukzessiv | gestuft |
|---|---|---|---|
| Verkürzung Anlaufdauer | + | − | o |
| Zuordnung von Problemen | − | + | (Mischform) |

- **Parallel:** alle Varianten gleichzeitig; kürzeste Time-to-market, aber Störungen überlagern sich.
- **Sukzessiv:** erst Grundvariante auf Kammlinie, dann Derivat; Probleme eindeutig zuordenbar, Erfahrungen werden genutzt.
- **Gestuft:** sukzessiv mit möglichst großer Überlappung.

Produktwechsel (Auslauf alt, Anlauf neu) in der Fließfertigung:

- **Radikaler Wechsel:** fester Stopp, keine Mischproduktion; Risiko hoher Absatzverluste, steile Hochlaufkurve nötig.
- **Blockumstellung** und **Leertaktmethode:** gleitender Übergang auf derselben Linie; weniger Absatzverluste, aber höhere Anforderungen an Logistik und PPS.

### Änderungsmanagement

[Technische Änderungen](#begriff:aenderungsmanagement) sind große Kosten- und Zeittreiber im Anlauf (isolierte Änderungen, nicht abgestimmte Einsatztermine, mehrere Änderungsstände, fehlende Dokumentation, aufwendige Werkzeugfreigaben). Ziel ist **nicht** die Minimierung der Änderungsanzahl (Änderungen bringen oft Qualität und Kostensenkung), sondern ihre **Vorverlagerung** in frühe Phasen. Drei Phasen: **Änderungsplanung** (präventiv: vermeiden, vorziehen, Auswirkungen abschätzen), **Änderungsausführung**, **Änderungsabsicherung**.

**Eskalation:** Probleme, die das Gesamtziel gefährden, gehen an die nächsthöhere Ebene, die ab dann verantwortlich ist.

- Intern (Romberg), drei Stufen: (1) Ressourcenkonflikte, nach zweimaliger erfolgloser Regelkommunikation **muss** eskaliert werden; (2) Risikothemen wie Änderungen und Planabweichungen; (3) Budget, Projektverlust; bei rechtlichen Themen oder Rückrufen (Haftung) **muss** eskaliert werden.
- Lieferanten, drei Stufen: Kritikgespräch (Einkauf) → Prozessaudit beim Lieferanten (Lieferantenentwicklung) → höchste Stufe mit Analyse aller Ursachen.

### Störungsmanagement

[Störungen](#begriff:stoerungsmanagement-anlauf) sind unvorhersehbare Ereignisse, die Ist- von Plan-Werten abweichen lassen.

- **Extern** (Objekte, auf die das Projekt keinen alleinigen Einfluss hat): Zulieferteile, Mitarbeitende, Anlagen/Technik, Informationen, Flächen, Dienstleistungen.
- **Intern** (im Projekt): unklare Verantwortlichkeiten, unpassende Stellenbesetzung, Fehler bei der Ausführung unter hohem Zeitdruck.
- **Prävention:** standardisierte Störungslisten an die verursachende Abteilung, störanfällige Prozesse vermeiden, Simulation/digitale Fabrik, Lieferantenbewertung, Qualitätssicherung, fertigungs- und montagegerechte Konstruktion, Lean Production, TQM.
- **Umgang:** Planänderungen vermeiden durch **Antizipation** (Toleranzen, Reserven, flexible Planungsverfahren) oder **Ignoranz** (kleine Störungen nicht berücksichtigen), oder Planänderungen durchführen durch **Reaktion** (Umplanung über Kapazitätsnachfrage oder -angebot, Neuplanung).

### Qualifizierung und Wissensmanagement

[Qualifizierung im Anlauf](#begriff:anlauf-qualifizierung):

- **Multiplikatoren:** ausgewählte Schlüsselmitarbeitende (oft spätere Meister/Vorarbeiter) sind von Anfang an in die Prozessentwicklung eingebunden und schulen später die übrigen; bei großen Projekten mehrere Generationen.
- **Mentoring:** neue Mitarbeitende begleiten eine erfahrene Person über längere Zeit.
- **Anlaufgerechte Produktionsumgebung:** Pilothallen, Pilot-/Qualifizierungslinien im Werk oder temporär umgerüstete Serienlinien. Dilemma: viel Schulung senkt anfangs den Output („**lost sales**" = sinkende Gesamtverkäufe durch verzögerten Anlauf), wenig Schulung senkt die Qualität. Ausweg: Linienpersonal früh in die Prozessentwicklung einbinden.
- **Sicherung von Erfahrungswissen**, damit es bei Personalwechseln nicht verloren geht.

### Logistik im Produktionsanlauf

- **Vorserienlogistik:** schnelle, flexible, termintreue Beschaffung und Bereitstellung (Fehlteile verzögern den Anlauf); eher **technikorientiert**, während die Serienlogistik auf Kosten zielt. Organisatorisch entweder durch die Serienlogistik, durch eine eigene Vorserieneinheit für die Disposition oder (in der Automobilindustrie häufig) durch eine eigenständige Vorserienlogistik.
- **Anlauflager:** wegen Geheimhaltung, vieler Änderungsstände (verwechslungssicher lagern) und Platzmangel bei paralleler Lagerung von Alt- und Neuteilen.
- **[Lieferantenintegration](#begriff:lieferantenintegration):** besonders Werkzeug- und Anlagenlieferanten früh einbinden, weil in der Produktentwicklung 50–70 % der späteren Kosten festgelegt werden. Formen: nicht koordinierte Einzel-F&E, koordinierte Einzel-F&E, gemeinsame F&E. Kritische Teilumfänge werden gefiltert und besonders begleitet.

### Anlagenbeschaffung und Produktionstests

- **Kapazitätsplanung im Anlauf** ist schwierig (Variantenvielfalt, Hektik, unklare Aufgaben, unsichere Lieferanten).
- **Personalbedarfsplanung** nach Ender in vier Schritten: Modelldefinition (Ziele: wenig Personal, hohe **OEE**), Eröffnungsverfahren (Heuristik oder lineare Optimierung), Verbesserungsverfahren (Anlaufsimulation mit Soll-Ist-Regelkreis, Lerneffekte), Auswertung (Personalbedarfskennfelder). Vgl. [Personalbedarf Kap. 6](#begriff:personalbedarf).
- **Terminplanung** nach Gustmann: auf Basis von Anlaufkurven der Form y = a · xᵇ und Anlaufexponenten früherer Produkte (Daten nicht älter als fünf Jahre); Aufwand des ersten Erzeugnisses über die Parametermethode (Regression); daraus Endstückzahl und Dauer des Anlaufs.
- **Produktionstests** und Erstmusterprüfung nach **PPAP** (Production Part Approval Process, Automobilindustrie).

## Zusammenfassung

- Anlaufmanagement läuft parallel zur Planung (Simultaneous Engineering) und bewertet laufend den Reifegrad.
- Kernkonflikte: Produktion vs. Erprobung, Instabilität, lokale vs. globale Ziele.
- Die Anlaufkurve (Potenz- oder S-Funktion) ist die Soll-Vorgabe bis zur Kammlinie.
- Stufen: Prototypen → Vorserie → Nullserie (Serienwerkzeuge) → SOP → Hochlauf → Serie.
- Aufgaben: Produkteinführung, Änderungs- und Störungsmanagement mit Eskalation, Qualifizierung (Multiplikatoren), Vorserienlogistik, Lieferantenintegration, Personal- und Terminplanung, Produktionstests.

## Verwandte Themen

- Kap. 1: [Phasenorientiertes Vorgehen](#begriff:phasenorientiertes-vorgehen), [Planungsdomänen](#begriff:planungsdomaenen), [Zielkonflikte](#begriff:zielkonflikte)
- Kap. 4: [Leistungsabstimmung](#begriff:leistungsabstimmung)
- Kap. 6: [Personalbedarf](#begriff:personalbedarf), [Lastenheft und Pflichtenheft](#begriff:lastenheft-pflichtenheft)
- Kap. 7: [Steuerungsaufgaben](#begriff:steuerungsaufgaben)
- Kap. 9: [Gebäudeplanung](#begriff:gebaeudeplanung)
