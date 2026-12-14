---
id: kap1
nummer: 1
titel: Einführung in die Fabrikplanung
termin: T2 (12.10.2026)
quelle: "Folien FAPLAN_T2_Kapitel1 (Blug, WS 2026/27); Burggräf/Schuh (Hrsg.): Fabrikplanung, 2. Aufl. 2021, Kap. 1"
lernziele:
  - Erklären, warum Fabrikplanung eine komplexe Planungsaufgabe ist
  - Planungsgrundfälle kennen und die Halle einordnen
  - Eine Fabrik als System beschreiben (Ebenen, Funktionen, Objekte)
  - Phasenorientiertes Vorgehen und Aachener Modell samt Unterschied kennen
  - Den Return on Planning erklären
  - Die vier Zielkonflikte kennen und eine Fabrik darin positionieren
  - Eine erste Anforderungsliste erstellen
---

# Kapitel 1: Einführung in die Fabrikplanung

Fabrikplanung ist mehr als das Anordnen von Flächen: Sie umfasst Standort, Prozesse, Logistik, Betriebsmittel, Personal, Steuerung, Gebäude und Anlauf. Die Aufgaben hängen voneinander ab, viele Fachrichtungen planen mit, und weil Fabriken Jahrzehnte leben, Produkte aber kürzer, ist Planung eine **Daueraufgabe**.

Als Pole dienen im ganzen Semester zwei Extreme: die **Werft** (Baustellenmontage, sehr flexibel, viel Fläche, lange Durchlaufzeit) und das **Golf-Fließband um 2000** (Fließmontage, hochproduktiv, gut automatisierbar, wenig flexibel, störanfällig). Beide sind für ihre Aufgabe optimal; die Forschungshalle liegt dazwischen (siehe [Positionierungsprofil](#begriff:positionierungsprofil), [Montageformen](#begriff:montageformen)).

## 1.1 Grundlagen der Fabrikplanung

### Warum Fabrikplanung komplex ist

Vier Komplexitätstreiber (Abschn. 1.1.1):

| Treiber | Inhalt |
|---|---|
| Projektcharakter | einmalige Vorhaben, viele Fachdisziplinen, Planung als Daueraufgabe |
| Zeit | Fabrik und Produkte altern, Elemente haben verschiedene Lebensdauern |
| Planungstiefe | vom Wertschöpfungsnetzwerk bis zum einzelnen Arbeitsplatz |
| Planungsbreite | viele unterschiedliche Aufgaben, gebündelt in Planungsdomänen |

Merksatz: Fabrikplanung ist ein **komplexes soziotechnisches System** – die Fabrik ist es, und die Planung selbst auch.

### Planung und Planungsanlass

- **Planung** ist die gedankliche Vorwegnahme der künftigen Realität, also der Entwurf eines anforderungsgerechten Plans (Modell der Fabrik zum Zeitpunkt t1; Ist-Zustand t0 → Soll-Zustand t1).
- **Planungsanlass** ist eine Diskrepanz zwischen Ist-Zustand der Fabrik und den (inner- oder außerbetrieblichen) Anforderungen. Die Größe der Diskrepanz bestimmt Umfang und [Planungsgrundfall](#begriff:planungsgrundfaelle). Bei einer noch nicht vorhandenen Fabrik ist der Ist-Zustand „nichts“.

### Planungsgrundfälle

| Gruppe | Grundfall | Kern |
|---|---|---|
| Neuplanung (Greenfield) | Neubau | „grüne Wiese“, maximale Freiheitsgrade, weitgehend optimale Gestaltung möglich, aber mehr Komplexität und Aufwand; zusätzliche Aufgaben wie [Standortwahl](#begriff:standortwahl) |
| Umplanung (Brownfield) | Umgestaltung | bestehende Anlagen, Prozesse, Gebäude modernisieren; Anlass: Programmänderungen; Herausforderung: bestehende Restriktionen (z. B. Infrastruktur) |
| Umplanung (Brownfield) | Erweiterung | Kapazitäten reichen nicht; kann mit Standortwahl verbunden sein; oft Neuaufbau für die Zusatzkapazität |
| Umplanung (Brownfield) | Rückbau | Gegenstück zur Erweiterung; Anlass: Überkapazitäten (Outsourcing, Umsatzrückgang); Restrukturierung und Redimensionierung |
| Umplanung (Brownfield) | Revitalisierung | im Kern Sanierung; Neu- oder Wiedernutzung stillgelegter Industriebetriebe (z. B. Industriebrache) |

Wichtig: **Viel Veränderung heißt nicht viel Komplexität.** Gewachsene Strukturen machen Umplanungen oft schwieriger als die grüne Wiese. In allen Grundfällen ändern sich Produktionsstruktur und Produktionslogistik.

### Projektcharakter und Projektmanagement

- Ein **Projekt** (nach DIN 69901) ist ein einmaliges Vorhaben mit eigenen Zielvorgaben, zeitlich, finanziell und personell begrenzt, mit eigener Organisation. Projektmanagement soll es sach-, termin- und kostengerecht abwickeln.
- Phasen des Projektmanagements (Abb. 1.4): **Projektdefinition** (Gründung, Ziel, Organisation, Risikoanalyse) → **Projektplanung** (Struktur-, Ablaufplanung, Termine, Kosten, Ressourcen) → **Projektdurchführung** (Termin-, Sachfortschritts-, Kostenkontrolle, Dokumentation) → **Projektabschluss** (Abnahme, Abschlussanalyse, Erfahrungssicherung, Auflösung). Präventives Projektmanagement erkennt Abweichungen früh.
- Projektplanung ist kein einmaliger Vorgang: Detaillierung reicht bei großen Vorhaben nur für die ersten Abschnitte, nachträgliche Anforderungen können Rücksprünge erzwingen.
- Es gibt **kaum Standardlösungen**: hoher Anteil an neuem Wissen, oft heuristische Methoden, Lösungen durch Vergleich und Bewertung von Varianten; Wissen liegt bei vielen Personen.

### Planungsbeteiligte

| Kreis | Rolle |
|---|---|
| Kernteam | je eine Person aus den wichtigsten Bereichen (häufig Fabrikplanung, Produktion/Produktionsplanung, TGA, Facility Management); dauerhaft im Projekt; koordiniert |
| Erweitertes Team / Funktionsteams | Spezialisten für Detailfragen, zeitweise hinzugezogen, bleiben informiert |
| Informiertes Umfeld | Belegschaft, die nicht direkt plant, oft auch Politik, Nachbarschaft, Verbände; Ziel: Vertrauen und Begeisterung durch transparente Planung (z. B. Meilensteinpräsentationen) |

Mitplanende Bereiche: Arbeitsvorbereitung, Organisation (IT, PPS), kaufmännische Bereiche (Kostenanalyse, [Investitionsrechnung](#begriff:investitionsrechnung)), Bauingenieurwesen/Industriearchitektur, Sondergewerke (Klima, Ver- und Entsorgung, Arbeitssicherheit), Planungs- und Entscheidungstechnik (Simulation).

### Fabrikplanung als permanenter Kreislauf

Anlass (Problem aus dem Betrieb) → Vorhaben (abgrenzen, Ziele) → Planung (Varianten erarbeiten und bewerten) → Realisierung (umsetzen, Ist mit Plan vergleichen) → Betrieb → neuer Anlass (z. B. Alterung). Planung lohnt sich nur bei komplexer, zunächst unbekannter Problemstruktur und mittel- bis langfristigem Zeitbedarf; sonst genügt Improvisation. Der Aufwand muss sich lohnen: [Return on Planning](#formel:return-on-planning).

### Lebenszyklus der Fabrik

- Die Elemente der Fabrik haben parallele, aber **unterschiedlich lange Lebenszyklen**. Nutzungsdauer (Reihenfolge, kurz → lang, Abb. 1.6): Produkt – Organisation – Informationssystem – Fertigungs- und Lagereinrichtungen – Technische Gebäudeausrüstung – Ausbau – Rohbau – Grundstück.
- **Gebrauchswert** = Nützlichkeit eines Objekts, unabhängig vom ökonomischen Wert. Produkt: anfangs hoch, sinkt durch Alterung, neue Generation hebt ihn kurz an. Prozess: Lern- und Skaleneffekte steigern Produktivität, neue Technologie ersetzt ihn. Gebäude: zeitlich begrenzt, Modernisierung/Sanierung verlängern die Nutzung über mehrere Produktgenerationen – darauf kann die Fabrikplanung gezielt Einfluss nehmen.
- Investitionen fallen in Planung und Errichtung an, Rückflüsse erst in Anlauf und Betrieb.
- Empfehlung: **Die Fabrik selbst als Produkt** mit definiertem Lebenszyklus betrachten, um Methoden des Produktdesigns zu übertragen.

### Planungstiefe: fünf Hierarchieebenen

| Ebene | Planungsinhalte |
|---|---|
| Wertschöpfungsnetzwerk | Eigenfertigung oder Fremdbezug ([Make-or-Buy](#begriff:make-or-buy)); bei Kapazitätsmangel neue Kapazität oder Vergabe |
| Fabrik | Generalbebauung, Werkslayout, inner-/außerbetrieblicher Materialfluss, Trennung von Personen- und Materialfluss, Grundstücksnutzung |
| Bereich / Segment | mehrere Linien und Gruppen strukturieren; QS und Instandhaltung berücksichtigen ([Segmentierung](#begriff:segmentierung)) |
| Linie / Gruppe | Arbeitsplätze zu Stationen/Gruppen zusammenfassen, nach Bearbeitungsprozess anordnen |
| Arbeitsplatz / Station | Betriebsmittel, Material, Personal; Maschinenfläche mit Bedien-, Bereitstellungs-, Wartungsflächen |

### Planungsbreite und Planungsdomänen

Sehr viele, projektspezifische, inhaltlich vernetzte Aufgaben werden in **Planungsdomänen** gebündelt, die den Buchkapiteln entsprechen: Standortplanung ([Kap. 2](#begriff:standortplanung)), Dimensionierung und Strukturierung ([Kap. 3](#begriff:dimensionierung)), Produktionsprozessplanung ([Kap. 4](#begriff:produktionsprozessplanung)), Produktionslogistikplanung ([Kap. 5](#begriff:produktionslogistik)), Ressourcenplanung ([Kap. 6](#begriff:ressourcenplanung)), Produktionssteuerung (Kap. 7), Layoutplanung (Kap. 8), Infrastrukturplanung/Gebäude und TGA (Kap. 9), Anlaufmanagement als Querschnittsaufgabe (Kap. 10).

### Die Fabrik als System

- **Fabrik als Ort der Wertschöpfung**: Input (Boden, Arbeit, Kapital, Energie, Information) → Transformation (qualitativ und quantitativ) → Output (Produkt). Produktion = zielgerichtete, nutzenerhöhende Transformation; Betrieb = Wirtschaftseinheit, die der Wertschöpfung dient.
- **System**: Elemente mit Eigenschaften und Beziehungen innerhalb einer Systemgrenze; das Ganze hat Eigenschaften, die sich erst aus dem Aufbau ergeben (DIN 25424: technisch-organisatorische Mittel zur autonomen Erfüllung eines Aufgabenkomplexes). Bertalanffy: „organisierte Komplexität“; Luhmann: Ziel der Systembildung ist Komplexitätsreduktion.
- **Drei Systemkonzepte**: hierarchisch (Teil eines Supersystems, zerlegbar in Subsysteme), funktional (Zweck, Input-Output-Transformation), struktural (Elemente und Relationen; Struktur bestimmt Funktion). Eine Fabrik hat Eigenschaften aller drei → dreidimensionale Betrachtung (**Würfelmodell**, Abb. 1.12).
- **Struktur und Funktion**: Die Struktur bestimmt die Funktion, nicht umgekehrt – eine Funktion ist über verschiedene Strukturen erreichbar. Holistisches Gesetz: Elemente immer in Abhängigkeit von System und Umwelt sehen.
- **Vier Grundfunktionen**: Bearbeiten (Zustandsänderung), Transportieren (Ortsveränderung), Lagern, Unterstützen.

### Objekte einer Fabrik

| Objektgruppe | Inhalt |
|---|---|
| Ressourcen | Grundstücke, Gebäude, Gebäudetechnik, Betriebsmittel (Fertigungs-, Montage-, Logistik-, Qualitäts-, IuK-Einrichtungen) |
| Prozesse | direkt (Fertigung: Werkstatt-, Gruppen-, Fließfertigung; Montage: Baustellen-, Gruppen-, Fließmontage) und indirekt (PPS, QM, Instandhaltung, Rechnungswesen, Auftragsabwicklung) |
| Organisation | Aufbauorganisation, Arbeitsorganisation, Logistikkonzept (Versorgung, Lagerstrategie, Handhabung, Distribution), Raum- und Flächenkonzepte |

**Wirkbeziehungen** zwischen Objekten sind stofflich, energetisch, informationell oder ökonomisch, zwei- oder mehrstellig. Wegen der Wechselwirkungen ist ein rein sequenzielles Vorgehen unmöglich – es wird **rekursiv/iterativ mit Varianten** geplant (Folienbeispiel: Der Kran hängt an Hallenhöhe, Tragwerk, Arbeitssicherheit, Versuchsaufbauten, Anlieferung, Kosten).

### Äußere Einflüsse und Anforderungen an die Fabrikplanung

- Weltweiter Wettbewerb, kundenindividuelle Produkte, kürzere Produktlebenszyklen, mehr Varianten; neben hoher Auslastung zählt zunehmend Flexibilität; Planungszeit soll drastisch sinken.
- **Anspruchsgruppen**: Kapitalgeber (Rendite, ROCE, Liquidität), Kunden (Preis, Merkmale, Verfügbarkeit), Mitarbeitende (Lohn, Qualifikation), Lieferanten, Konkurrenz, Staat (Steuern, Umweltschutz), Öffentlichkeit.
- **Produkt- und Fabriklebenszyklus** laufen parallel; vor dem Betrieb sind beide digitale Modelle („crossing life-cycles point“).
- **Subjektivität** (jeder sieht das Objekt anders, Informationen werden verschieden gedeutet, Pfadabhängigkeit) und **Interaktion** (Abhängigkeiten, lokale Optimierung, Zirkelschlüsse bei unsicheren Infos).
- **Zehn Anforderungen** an die Fabrikplanung: (1) hohe Planungsgeschwindigkeit und Sicherheit, (2) Umgang mit unvollständiger, unsicherer Informationsbasis, (3) hohe Bedeutung von Erfahrungswissen, (4) permanente statt einmaliger Planung, (5) vorwiegend Um- und Anpassungsplanung, (6) Planungsobjekte ändern sich durch Vernetzung, (7) starke Vernetzung der Planungszusammenhänge, (8) mehrdimensionale Objekte erfordern viele Beteiligte, (9) hohe Bedeutung humansozialer und organisatorischer Aspekte, (10) neue partizipative Methoden und Werkzeuge.
- Folge: keine klassische Zieldefinition im Vorfeld; Kompromiss zwischen Dynamik und Stabilität; vorausschauend wandeln ohne Über-/Unterdimensionierung; Heuristiken statt vollständiger Analyse.

## 1.2 Vorgehen und Aachener Modell

### Historische Entwicklung

Planungsvorgehen und Fabrikkonzept entwickeln sich gemeinsam: funktionsorientiert → phasenorientiert → prozessorientiert → modular → agil (Aachener Modell). Stationen: Taylor ab 1895 (wissenschaftliche Betriebsführung, Zeitstudien); erste Lehrstühle 1904 Berlin, 1906 Aachen (Schlesinger, Wallichs); Ford (Fließband; Modell T zwischen 1909 und 1924 um über 30 % günstiger; Kehrseite Monotonie, Fluktuation); 1920er–1950er Takt- und Transferstraßen, erste Phasenmodelle; 1955 Meißner: Planung in vier Stufen vom Groben zum Feinen; modulare Fabrik (1988), fraktale Fabrik (1992).

### Phasenorientiertes Vorgehen

Grundprinzip: **vom Groben zum Feinen, von der Ideal- zur Realplanung** (Modelle u. a. von Kettner, REFA, Aggteleky, Grundig, Felix, Wiendahl).

| Phase | Inhalt | Ergebnis |
|---|---|---|
| Vorbereitung | Randbedingungen und Ist-Zustand analysieren, Ziele und Aufgabe festlegen | Planungsgrundlage mit ersten Lösungsprinzipien |
| Strukturplanung | Produktionsablauf bestimmen, Betriebsmittel und Flächen dimensionieren, räumlich strukturieren | Struktur, zuerst ideal, dann real |
| Detailplanung | Struktur verfeinern | Feinlayout aller Betriebsmittel |
| Ausführungsplanung und Ausführung | Realisierung vorbereiten und durchführen | gebaute Fabrik |

Die Ideallösung ist der Maßstab für die Realplanung.

> **Ergänzung (Folie, nicht im Buch):** VDI 5200 Blatt 1 (2011) gliedert in Zielfestlegung, Grundlagenermittlung, Konzeptplanung, Detailplanung, Realisierungsvorbereitung, Realisierungsüberwachung, Hochlaufbetreuung. Die HOAI-Leistungsphasen (Grundlagenermittlung, Vorplanung, Entwurfsplanung, Genehmigungsplanung, LP 5–7 Ausführungsplanung/Vergabe, LP 8–9 Objektüberwachung/-betreuung) zeigen: Spätestens zur Entwurfsplanung müssen Layout, Lasten, Medien und Kran feststehen; ab der Genehmigungsplanung werden Änderungen teuer.

**Grenzen rein phasenorientierter Planung**: Seit dem Wandel zum Nachfragemarkt erzwingt Variantenvielfalt flexible, segmentierte Fabriken. Rein konsekutive Planung vernachlässigt Wirkzusammenhänge → Wartezeiten, Abstimmungsprobleme, lokale Optimierung, späte Fehlentscheidungen → verspäteter Produktionsstart, verfehlte Ziele, fehlende Akzeptanz, höhere Kosten.

**Bottom-up** (vom leeren Papier Schicht für Schicht) vs. **Top-down** (vom Konzept aus verfeinern).

### Das Aachener Modell der Fabrikplanung

- Start mit einer ausführlichen **Anforderungsliste** und einem Fabrikkonzept.
- Planungsaufgaben in **Modulen** mit definierten Ein- und Ausgängen (Eingangsinformationen aus Vorgängermodulen/externen Quellen; Vorgehensweisen, Methoden, Werkzeuge, Bewertungskriterien; Ausgangsinformationen an Nachfolger oder dasselbe Modul im nächsten Durchlauf).
- Je Projekt nur die benötigten Module, passend konfiguriert; vernetzt in einer **Modullandkarte**.
- **Statisches Modell**: transparente Vernetzung der Planungsinformationen. **Dynamisches Modell**: agiles Projektmanagement statt fester Phasenfolge.
- **Zirkelschlüsse auflösen** (z. B. Layout braucht Hallengröße, Hallengröße braucht Layout): Startwert oder Korridor setzen (z. B. 1.200–1.500 m²), abstimmen, in der nächsten Iteration bestätigen oder anpassen – besonders wichtig bei sprungfixen Abhängigkeiten.
- **Projekt konfigurieren**: Domänen und Module auswählen → fehlende Vorgänger ergänzen → Module instanziieren → Detaillierung und Methoden wählen → Projektplan (je Modul ein Arbeitspaket). Aufwand je Modul aus den Ausgangsinformationen abschätzbar.
- **Änderungen**: Veränderung erkennen → direkt betroffene Module über deren Ausgänge finden → indirekt betroffene finden → in den Projektplan übernehmen. Ohne Module löst jede Änderung hohen Neuplanungsaufwand aus.

### Projektorganisation

- Bis zu 100 Gewerke im Projektverlauf; eine Person kann mehrere Rollen haben; operative Mitarbeitende früh einbinden (weniger Fehler, mehr Akzeptanz); Kernteam klein, heterarchisch.
- **Fabrikplanung als lebensfähiges System** (Dannapfel 2020): System 5 normatives Leitwerk, System 4 Strategie und Technologie, System 3 operatives Multiprojektmanagement, System 2 Wissensmanagement, System 1 Fabrikplanungsprojekte.

### Digitale Methoden

- **BIM (Building Information Modeling)**: kooperative Planungsmethode mit informationsangereichertem 3D-Gebäudemodell als zentraler Informationsquelle. In der Praxis oft nur von der Bauseite genutzt. Mit dem Aachener Modell verbunden wandern Aufwände nach vorn, Fehler – auch konzeptionelle Kollisionen – fallen früh auf.
- **Integrated Factory Modeling**: Integration aller Fachbereiche, agiles Management (SCRUM), Reifegrade (Volumenmodell → Störkantenmodell → As-built), digitale Durchgängigkeit ab frühen Phasen.

### Return on Planning

Der Planungsaufwand muss sich lohnen. Planungskosten PK = E · G + Z; Projektnutzen N₀ als Barwert der Rückflüsse ab SOP; der Planung zurechenbarer Nutzen PN_abs; Planungsmehrwert PM = PN_abs − PK; **ROP = PM / PK** (ROP > 0: Mehrwert größer als Aufwand). Details und Rechenbeispiel: [Return on Planning](#formel:return-on-planning), Rechenbeispiel in der Formelsammlung.

## 1.3 Zielsystem der Fabrikplanung

In das Zielsystem fließen ein: (1) **Strategie**, (2) **Positionierung** in den vier Zielkonflikten, (3) **operative Ziele** (Planungsprojekt, Anlauf, Betrieb), (4) **Kultur**.

### Strategie

Fabrikplanung ist Teil der Unternehmensplanung (Strategie- → Struktur- → System- → Ausführungsplanung → Ausführung, parallel Produkt-, Personal-, Finanzplanung) und muss die strategische Ausrichtung als Vorgabe berücksichtigen. Ziel der Strategie: dauerhafte Wettbewerbsvorteile.

| Ansatz | Wettbewerbsvorteil durch | Folge für die Fabrikplanung |
|---|---|---|
| Marktorientiert (Porter) | Position im Markt, von außen nach innen | Fabrik als Reaktion auf Marktanforderungen |
| Ressourcenorientiert | einzigartige, schwer übertragbare Ressourcen | wertvolle Ressourcen langfristig stabil aufbauen, andere flexibel halten |
| Kompetenzorientiert | Kernkompetenzen als Brücke zwischen Ressourcen und Markt | Kernkompetenzen festlegen, Produkt- und Ressourcenstrategie ableiten |

**Kernkompetenz**: effizient, effektiv, nicht ersetzbar, nicht kopierbar (siehe [Kernkompetenz-Portfolio](#begriff:kernkompetenz-portfolio)).

**Fünf Wettbewerbskräfte (Porter) und die Fabrik**: Rivalität → Effizienz, die sieben Verschwendungen beseitigen; Lieferanten → Just-in-Time erlaubt Bereitstellung am Arbeitsplatz, sonst Lager und Puffer ([JIT](#begriff:just-in-time)); neue Anbieter → Zugang schützen, Flexibilität; Kunden → Qualität, Nachfragedynamik, Variantenbedarf, Lieferzeit analysieren; Ersatzprodukte → Ressourcenflexibilität.

### Vier Zielkonflikte (Dichotomien)

| Pol | Gegenpol | Spannungsfeld |
|---|---|---|
| Flexibilität | Effizienz | anpassen können vs. am optimalen Betriebspunkt produzieren |
| Verfügbarkeit | Auslastung | Kapazität frei halten vs. Ressourcen voll nutzen |
| Scope | Scale | Verbundeffekte vieler Produkte vs. Skaleneffekte großer Mengen |
| Redundanz | Komplementarität | gleiche Fähigkeiten als Reserve vs. sich ergänzende Spezialisten |

- **Effizienz**: Kostenoptimierung (Kostenführer), Prozesse am Rand des Machbaren, Ressourcen genau zugeschnitten, braucht stabile Umgebung und große Mengen. **Flexibilität**: Anpassung an veränderte Randbedingungen; Dimensionen Bandbreite, Mobilität, Uniformität; Grundlage modulare Struktur; kostet selten genutzte Zusatzfunktionen.
- **Auslastung**: genutzte zur verfügbaren Arbeitszeit; senkt Stückkosten (Fixkostendegression); braucht Auftragsbestand vor der Maschine; Nachfragespitzen nicht bedienbar. **Verfügbarkeit**: Nachfrage im Mittel unter der Kapazität; Eilaufträge möglich; weniger Bestand, kürzere Durchlaufzeit; Überkapazität kostet sicher, Mehrumsatz ist unsicher.
- **Economies of Scale**: große Mengen gleichartiger Produkte, Lerneffekte, Fixkosten auf viele Stück → Preisführerschaft. **Economies of Scope**: viele verschiedene Produkte nutzen Infrastruktur gemeinsam (Druckluft, Strom, Maschinen) → Differenzierung.
- **Redundanz**: vergleichbare Ressourcen mehrfach; sichert bei Ausfall/Überlast; fördert Dezentralität und Wandlungsfähigkeit; kostet, ohne dass eine Störung sicher kommt. **Komplementarität**: sich ergänzende Fähigkeiten; wirtschaftlich; empfindlich – so stark wie das schwächste Glied.

Die Positionierung ist eine **bewusste Entscheidung** und wird im [Positionierungsprofil](#begriff:positionierungsprofil) festgehalten (Werft W eher Flexibilität/Verfügbarkeit/Scope; Golf-Band F eher Effizienz/Auslastung/Scale – Positionen qualitativ, eigene Einschätzung der Folie).

### Flexibilität vs. Wandlungsfähigkeit

> **Ergänzung aus Bauernhansl/Al Assadi 2025, Kap. 3 (nach Wiendahl) und VDI 5201:** Wandlungsfähigkeitsklassen von oben nach unten: Agilität (Unternehmen, neue Märkte), Wandlungsfähigkeit (Fabrik, Struktur ändern über den Korridor hinaus), Flexibilität (Bereich/System, Anpassung innerhalb eines Korridors), Rekonfigurierbarkeit (System, Umbau für neue Werkstücke), Umrüstbarkeit (Maschine, Wechsel auf vordefinierte Operationen). VDI 5201: Wandlungsfähigkeit ist die strukturelle Veränderungsfähigkeit eines Produktionssystems zur aktiven Begegnung dynamischer Umfeldveränderungen.

[Wandlungsbefähiger](#begriff:wandlungsbefaehiger): Universalität, Mobilität, Skalierbarkeit, Modularität, Kompatibilität (Vertiefung in Kap. 3.6).

### Operative Ziele

- **Planungsprojekt**: Planungseffizienz (Kosten: Umfang, Intensität, Inhalt, Kompetenz) und Planungseffektivität (Nutzen: Investitionskosten, Anlaufzeit, Fabrikproduktivität, Wandlungsfähigkeit). Verhältnis = [Return on Planning](#formel:return-on-planning).
- **Anlauf**: Effektivität (Outputniveau, Qualität), Termin, Effizienz (geringe Anlaufkosten) → steile Anlaufkurve.
- **Betrieb**: Effizienz (Wertschöpfungsgrad), Schnelligkeit (Spezialisierung und Lernen, schnelle Prozesse, Leistungsabstimmung, kurze Übergangszeiten), Zuverlässigkeit (Qualität, Korrekturmöglichkeiten, Ressourceneignung). Oberziel: Gewinn (Output > Input).

### Unternehmenskultur

Die Fabrik ist **Sozialraum** (partizipative Planung, Ergonomie, Lärm, Luft, Barrierefreiheit, Gesundheit), **Kommunikationsraum** (Begegnung, produktionsnahe Büros, Sozialräume) und Ausdruck der **Unternehmensidentität** (Selbstbild, Image, Architektur, gläserne Fabrik).

## Bezug zur Forschungshalle (Folien)

- Grundfall: Neubau mit Restriktionen aus dem Campus.
- System: Ressourcen, Prozesse und Organisation hängen voneinander ab.
- Vorgehen: modular, mit Startwerten und Iterationen.
- Ziel: Wandlungsfähigkeit ist die zentrale Anforderung – die Halle ist eine Fabrik, deren Produkt sich ständig ändert.
- Anforderungsliste mit **Fest-, Mindest- und Wunschforderungen** (Einteilung nach Abschn. 2.3.1.1, siehe [Forderungsarten](#begriff:forderungsarten)).

## Verwandte Themen

- [Standortanforderungsprofil](#begriff:standortanforderungsprofil) (Kap. 2) baut auf der Anforderungsliste auf.
- [Auslastung vs. Verfügbarkeit](#begriff:zielkonflikte) kehrt bei der Dimensionierung (Kap. 3) und beim Servicegrad (Kap. 5) wieder.
- [Redundanz vs. Komplementarität](#begriff:zielkonflikte) kehrt bei der Wertschöpfungsverteilung (Kap. 2) wieder.
