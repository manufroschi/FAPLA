---
id: kap3
nummer: 3
titel: Dimensionierung und Strukturierung
termin: T4 (26.10.2026)
quelle: "Folien FAPLAN_T4_Kapitel3 (Blug, WS 2026/27); Burggräf/Schuh (Hrsg.): Fabrikplanung, 2. Aufl. 2021, Kap. 3; Bauernhansl/Al Assadi (Hrsg.): Fluide Fahrzeugproduktion 2025, Kap. 3 und 13"
lernziele:
  - Dimensionierung und Strukturierung unterscheiden und einordnen
  - Ein Produktionsprogramm unter Unsicherheit mit Szenarien und Korridoren planen
  - Verfahren der Bedarfsermittlung sowie ABC- und XYZ-Analyse kennen
  - Den Kapazitätsbedarf berechnen und daraus die Maschinenanzahl ableiten
  - Ansätze und Prinzipien der Produktionssegmentierung kennen
  - Fertigungs- und Montageformen auswählen, z. B. über den Kooperationsgrad
  - Ein Raumprogramm mit Zonen für die Halle erstellen
---

# Kapitel 3: Dimensionierung und Strukturierung

Zwei Planungsbausteine:

| Baustein | Frage | Ergebnis |
|---|---|---|
| [Dimensionierung](#begriff:dimensionierung) | wie viel? Ressourcen für ein geplantes Produktionsprogramm in einem definierten Zeithorizont bestimmen | Bedarf an Betriebsmitteln, Personal, Fläche |
| [Strukturierung](#begriff:strukturierung) | wie geordnet? Funktionseinheiten ordnen, Beziehungen und Wechselwirkungen festlegen | Segmente, Organisationsform, Grundstruktur |

- **Struktur einer Fabrik**: Ordnung von Funktionseinheiten und deren Beziehungen, Abhängigkeiten und Wechselwirkungen.
- **Funktionseinheit**: Baustein einer komplexen Struktur, dem eine bestimmte Funktion obliegt (Produktion, Arbeitsstationen, Logistik, indirekte Bereiche, Verwaltung). Strukturbestimmend sind vor allem Produktion und Logistik.

## 3.1 Ziele

### Ziel der Dimensionierung

Der Bedarf schwankt über die Zeit → Szenarien betrachten. Ergebnis ist ein **Korridor** für die vorzuhaltenden Ressourcen; seine Breite hängt von der Prognosegenauigkeit ab. Gütekriterium: Der geplante Bedarf passt zum Bedarf für wirtschaftliche Fertigung.

### Ziel der Strukturierung

Die Struktur bestimmt Wege für Mensch und Material (→ Durchlaufzeit) und beeinflusst Bestände. Klare Strukturen erhöhen Transparenz (weniger verzweigte Ströme, weniger Schnittstellen); entkoppelte Funktionseinheiten verhindern, dass sich Störungen fortpflanzen. Ziele: funktionierende Struktureinheiten, Kosten senken, Produktivität und Qualität steigern.

### Zwei Zielkonflikte aus Kapitel 1

- **[Flexibilität vs. Effizienz](#begriff:zielkonflikte)** bestimmt die *Art* der Ressourcen (flexibles Bearbeitungszentrum oder effiziente Transferstraße) – festgelegt schon mit der Scale- oder Scope-Strategie.
- **Auslastung vs. Verfügbarkeit** bestimmt die *Menge*: Kapazität auf den Mittelwert (Spitzen nicht gedeckt) oder auf die Spitze (sonst Leerstand). Dazwischen liegt der Preis der Verfügbarkeit; Mittelweg: Grundkapazität plus Ausbaustufen oder Fremdvergabe in Spitzen.

### Vom Programm zur Struktur

Produktprogramm (was verkauft wird) → Produktionsprogramm (Art, Menge, Zeit; 3.2) → Kapazitätsbedarf (Betriebsmittel, Personal; 3.3) → Flächenbedarf (grob über Kennzahlen) = *Dimensionierung*; → Segmentierung (3.4) → Organisationsform (3.5) = *Strukturierung*; am Ende Bewertung der Alternativen (3.6). Ausgangspunkt ist bei Neu-, Umplanung und Erweiterung **immer das Produktprogramm** (mit historischen Daten abgeschätzt oder bei Neueinführung nur aus der Absatzprognose).

### Statisch oder dynamisch dimensionieren

- **Statisch**: Annahme gleichmäßiger Belastung; reicht oft für grobe Auslegung oder Investitionsabschätzung.
- **Dynamisch**: berücksichtigt Diskontinuitäten im Belastungsverlauf; für genaue Auslegung, auf Basis der statischen Rechnung.

Auslegungsfehler führen zu **Kapazitätsdisproportionen**, die im Betrieb nur bedingt ausgleichbar sind.

### Organisatorische und räumliche Struktur

- Organisatorische Ansätze: Produktorientierung, Betriebsmittelorientierung, Materialflussorientierung; Organisationsform: Linie, Werkstatt, Gruppe.
- Räumliche Grundformen: **Spine** (zentrale Achse, Bereiche docken an; gut erweiterbar, lange Wege an den Enden), **U-Form** (Ein- und Ausgang auf derselben Seite; kurze Wege für Anlieferung/Versand, Erweiterung nur in die Länge), **Ring-Form** (umlaufender Fluss um einen Kern; zentraler Ein-/Ausgang, schwer erweiterbar). *Stärken/Grenzen sind Ergänzung der Folie.*
- Die räumliche Struktur macht die organisatorische als Layout sichtbar.

## 3.2 Produktionsprogramm

Die **Produktionsprogrammplanung** legt Art und Menge der Erzeugnisse und den Zeitpunkt ihrer Fertigung für einen Planungszeitraum fest (verkaufsfähige Produkte und kundenanonym vorproduzierte Standardkomponenten). Mit der Fertigungstiefe folgt, was extern beschafft wird. Grundlage: strategische Positionierung und kapazitive Beschränkungen.

- Eingang: Strategie, Produktprogramm, Kundenaufträge, Absatzprognosen, kapazitive Restriktionen, Lieferzeit je Produkt.
- Ausgang: Produktionsprogramm, Referenzprodukte, Stückzahlszenarien, Bedarfsschwankungen, Kundentakt, Zulieferaufträge.

### Planen unter Unsicherheit

Kürzere Lebenszyklen, Turbulenzen, diversifiziertes Spektrum, technologischer und politischer Wandel → das Programm ändert sich laufend. Daher **Korridore statt Punktprognosen**: obere und untere Absatzgrenze je Produktgruppe (Stückzahlkorridor mit Szenarien, Abb. 3.4). Der Korridor gibt den Handlungsspielraum der Fabrik vor; Eintrittswahrscheinlichkeiten lassen sich meist nicht seriös angeben; für das Restrisiko braucht es [Wandlungsfähigkeit](#begriff:wandlungsbefaehiger).

### Drei Ebenen der Programmplanung (Tab. 3.1)

| Ebene | Horizont | Inhalt |
|---|---|---|
| langfristig (strategisch) | 5–10 Jahre | Produktfelder, Größenordnungen; Grundlage für Standort, Gebäude, Anlagen |
| mittelfristig (taktisch) | 2–5 Jahre | Produktarten, Sortimente, Mengenszenarien; Dimensionierung der Bereiche |
| kurzfristig (operativ) | 1 Jahr, teils ½ oder ¼ | Produkttypen und Mengen im Detail; Abläufe, Termine, Material |

Die Dimensionierung nutzt vor allem die strategische und taktische Ebene. Was langfristig feststeht (Gebäude), muss alle mittelfristigen Szenarien tragen.

### Bedarfsermittlung

| Verfahren | Grundlage | Typisch |
|---|---|---|
| Deterministisch | konkrete Kundenaufträge, Stücklisten auflösen | Sondermaschinen-, Anlagenbau |
| Heuristisch | Erfahrung, Intuition, Umfragen | wenige Produkte, Neuprodukte ohne Daten |
| Stochastisch | Vergangenheitswerte, Extrapolation mit Prognosemodellen | viele Daten, regelmäßiger Verlauf |

**Primärbedarf** (verkaufsfähige Produkte, Ersatzteile) → Auflösung über Stücklisten/Arbeitspläne → **Sekundärbedarf** (Rohteile, Zwischenprodukte); siehe auch [MRP](#begriff:mrp) in Kap. 5.

**Prognoseverfahren nach Bedarfsverlauf** (Abb. 3.5):

| Verlauf | Verfahren |
|---|---|
| konstant | Mittelwert (arithmetisch, gleitend, gewichtet), exponentielle Glättung 1. Ordnung |
| trendförmig | exponentielle Glättung 2. Ordnung, lineare/multiple Regression |
| saisonal | exponentielle Glättung 1. Ordnung mit Saisonindizes |
| unregelmäßig | stochastische Prognose stößt an Grenzen |

[Exponentielle Glättung](#formel:exponentielle-glaettung): Pₙ₊₁ = Pₙ + α · (Bₙ − Pₙ) – großes α reagiert schnell, kleines α glättet stark. Grenzen: gute Datenbasis nötig; Verfahren mit bestem Verhältnis Genauigkeit/Aufwand wählen; mehrere Szenarien, aus den Extremwerten den Korridor bilden.

### ABC- und XYZ-Analyse

- **[ABC-Analyse](#begriff:abc-analyse)** (Abb. 3.6): erfassen, ordnen, Summenkurve, Klassen bilden. Typisch A ≈ 20 % der Artikel mit 80 % des Absatzes, B ≈ 30 % mit 15 %, C ≈ 50 % mit 5 %. Nutzen: Renner und Langsamdreher trennen.
- **[XYZ-Analyse](#begriff:xyz-analyse)** (Abb. 3.7): X gut prognostizierbar (geringe Schwankungen), Y mittel (Saison oder Trend), Z schlecht prognostizierbar (unregelmäßig). Maß: [Variationskoeffizient](#formel:variationskoeffizient) v = σ/μ; *als verbreitetes Beispiel ergänzt*: X ≤ 0,25, Y bis 0,5, Z darüber.
- **Kombiniert**: A-X = Referenzteile, Kandidaten für eine effiziente Rennerfertigung; C-Z = Kandidaten für eine flexible Exotenfertigung.

### Teilegruppen und Referenzspektrum

- Technologisch ähnliche Teile zusammenfassen (Geometrie, technologische Daten, auch organisatorische Parameter wie Losgröße). Schritt 1 Ähnlichkeit messen (Aufwand steigt mit dem Quadrat der Merkmale → rechnergestützt), Schritt 2 Gruppen bilden (Clusteranalyse = disjunkt, bevorzugt; Faktorenanalyse = nicht disjunkt).
- **Referenzspektrum**: Teilespektrum → Teilegruppen → je Gruppe ein Referenzteil (meist A-X, real oder fiktiv) → Volumen der Gruppe hochrechnen → Basis der Dimensionierung. Weniger Objekte, gleiche Aussagekraft.

## 3.3 Kapazitätsbedarfsplanung

### Bilanzansatz

Bestand vs. Bedarf: Unterdeckung (Bestand < Bedarf), ausgeglichen, Überdeckung (Bestand > Bedarf).

| Unterdeckung | Überdeckung |
|---|---|
| Ressourcen zukaufen, alternative Fertigungsmöglichkeiten, Aufträge fremd vergeben, Programm ändern | Ressourcen veräußern/aussondern, über Programmänderungen anders einsetzen |

### Drei Arten von Kapazitätsbedarf

- **Betriebsmittel**: aus Programm und Arbeitsplänen, je Teilegruppe über Referenzprodukte; per Analogieschluss oder Berechnung.
- **Personal**: Zeitaufwand aus dem Programm; Verhältniskennzahlen, Berechnung, Statistik (Vertiefung in [Kap. 6](#begriff:personalbedarf)).
- **Fläche**: früh über [Flächenkennzahlen](#formel:flaechenkennzahl), später aus dem Betriebsmittelbedarf (Kap. 8).

Ergebnis: Kapazitätsbedarfsprofile als Korridor, passend zum Stückzahlkorridor.

- **Analogieschluss**: Erfahrungswerte ähnlicher Spektren oder Benchmarks übertragen; Voraussetzung ähnliche Rahmenbedingungen und ähnliches Spektrum; Abweichungen per Korrekturfaktor; oft kombiniert (Teile rechnen, Rest schätzen).
- **Ausbaustufen statt Überdimensionierung**: Betriebsmittel in kapazitiven Ausbaustufen vorsehen (flexibel, jeweils neueste Technik). **Nicht** für Infrastruktur (Hauptverkehrswege, Hauptleitungen, Ver-/Entsorgung): diese langfristig dimensionieren, weil Nachrüsten teuer ist.

### Kapazitätsbedarf berechnen – drei Schritte

1. **Kapazitätsbedarf**: Szenarien festlegen, Vorgabezeiten ermitteln.
2. **Kapazitätsdefizit**: Bearbeitungs- und Maschinenprofil abgleichen, Maschinenanzahl berechnen.
3. **Handlungsbedarf**: technische Investitionsplanung, Bewertung, Sensitivität.

Voraussetzung: Produktionsprogramm und Arbeitspläne liegen detailliert vor – sonst bleibt nur der Analogieschluss.

**Zeitdauern ermitteln** (Abb. 3.8): Ist-Zeit erfassen (Video, Selbstaufschreibung, REFA-Zeitaufnahme, Multimoment, automatische Zeitregistrierung), Planzeiten erstellen (Tabellen, Nomogramme, Regressions-/Prozesszeitformeln), Soll-Zeit bestimmen (REFA-Vorgabezeit, Systeme vorbestimmter Zeiten wie **MTM**, WF, MOST; Vergleichen und Schätzen). Voraussetzung jeder Vorgabezeit: Der Prozessablauf steht fest (Vertiefung [Kap. 4](#begriff:vorgabezeit)).

**MTM in einem Satz**: Manuelle Abläufe in Grundbewegungen mit Normzeitwerten gliedern; Summe = Tätigkeitszeit tₜ, plus Wartezeit t_w = Grundzeit t_g; keine Beobachtung nötig, schon im Planungsstadium nutzbar, liefert Ergonomie-Hinweise.

**Bearbeitungsprofil vs. Maschinenprofil** (Abb. 3.9): Bearbeitungsmerkmale (Werkstückgröße, Verfahren, Geometrie, Genauigkeit) gegen Maschinenleistung (Arbeitsraum, Verfahren, Steuerung, Genauigkeit, Wirtschaftlichkeit). Erst die Anforderungen, dann die Anlagen (siehe auch [Profilabgleich](#begriff:profilabgleich) in Kap. 6).

### Maschinenanzahl

[Maschinenanzahl](#formel:maschinenanzahl) (Abb. 3.10):

- notwendige Kapazität T_K = z · (t_r / z_L + t_e)
- korrigiert T_K* = T_K / (z_G · k_N)
- verfügbare Kapazität T_V = T_S · z_S · z_da
- m = T_K* / T_V, **aufrunden**

Merksatz: **Das Schichtmodell ist ein starker Hebel der Dimensionierung** (Folienbeispiel: 1 Maschine bei zwei Schichten, 2 Maschinen bei einer Schicht).

**Technische Investitionsplanung**: Kapazitätsbedarf und -angebot abgleichen; bei Erweiterung Maschinenalternativen quantitativ ([Investitionsrechnung](#begriff:investitionsrechnung)) und qualitativ bewerten; Sensitivitätsanalyse im Korridor.

## 3.4 Segmentierung

**[Segmentierung](#begriff:segmentierung)** entflechtet Leistungsbeziehungen zu produktorientierten, autonomen Einheiten („Fabrik in der Fabrik“) mit schnellem Material- und Informationsfluss und weniger Beständen. Ziel: Kosten- und Produktivitätsvorteile der Fließfertigung mit der Flexibilität der Werkstattfertigung verbinden.

- **Vertikal** (nach Produktgruppen): Kriterien Produktarten (Bauart, Funktion, Ablauf), Produktionsvolumen (Stückzahl, Wiederholgrad), Bedarfsprognosen (Trend, Schwankung).
- **Horizontal** (nach Stufen): Teilefertigung, Vormontage, Endmontage; Kriterien Produktionsprozess, Anlagen, Materialfluss.
- **[Renner- und Exotenfertigung](#begriff:renner-exoten)**: Rennersystem für konstant hohe Stückzahlen (homogener Fluss, hohe Auslastung und Effizienz); Exotensystem für geringe, schwankende Stückzahlen (hohe Flexibilität), parallel zum Rennersystem.

### Vier Merkmale von Segmenten

1. Markt- und Zielausrichtung (eigene Produkt-Markt-Produktions-Kombination, eigene Wettbewerbsstrategie)
2. Produktorientierung (Komplettbearbeitung, Durchlaufzeit vor Auslastung)
3. Kosten- und Ergebnisverantwortung (**Cost-Center**: Produkte nur intern, umfassende Kostenverantwortung; **Profit-Center**: Produkte direkt an den Markt, Ergebnisverantwortung, weitgehende Autonomie)
4. Übertragung indirekter Funktionen (Planung, Disposition ins Segment, weniger Schnittstellen)

### Sechs Gestaltungsprinzipien

| Prinzip | Kern |
|---|---|
| 1 Flussoptimierung | zentrales Prinzip: kürzere Übergangszeiten, weniger Bestand und Koordination |
| 2 Räumliche Konzentration | Betriebsmittel ablauforientiert zusammenrücken, variables Layout |
| 3 Selbststeuernde Regelkreise | Pull statt Push: Holpflicht, [Kanban](#begriff:kanban), nur Gutteile weitergeben |
| 4 Komplettbearbeitung | Teile/Baugruppen im Segment fertigstellen, weniger Liegezeit |
| 5 Entkopplung Mensch–Maschine | Automatisierung macht Kapazität für indirekte Aufgaben frei |
| 6 Teamorientierung | Gruppen mit ganzheitlicher Produkt- und Prozessverantwortung |

## 3.5 Festlegen der Organisationsform

Organisationsform innerhalb der Segmente, getrennt für Fertigung und Montage: räumliche Organisation (Anordnung zum Materialfluss) und zeitliche Organisation (Art, Niveau, Verlauf des Auftragsdurchlaufs). Synonyme: Strukturtypen, Anordnungstypen, Layouttypen.

### Fünf Fertigungsformen

| Form | Anordnung | Stärke / Schwäche | Einsatz |
|---|---|---|---|
| Punktfertigung | Erzeugnis ortsfest, Mittel und Personal kommen hin | für schwer bewegliche Objekte | Anlagen-, Schiffsbau |
| Werkstattfertigung | nach Verrichtung (Dreherei, Fräserei) | sehr flexibel; viel Transport | Einzel- bis Mittelserie |
| Gruppenfertigung | verschiedene Maschinen für verwandte Teile, oft ringförmig | Basis für Mehrmaschinenbedienung | Teilefamilien |
| Reihenfertigung | nach dominierender Vorgangsfolge, ohne Takt | gerichteter Fluss, Puffer erlaubt | Klein- bis Großserie |
| Fließfertigung | nach Vorgangsfolge, im Kundentakt | kurze Durchlaufzeit; störanfällig | Großserie, Masse |

**Flexible Fertigungssysteme** – Strukturen: Linie (wenig Platz, leicht erweiterbar; Wartung bei Störung schwer), Ring (zentrale Versorgung, ein Ein-/Ausgang; schlecht erweiterbar), Fläche (FTS/Portal; gut zugänglich, mehr Fläche), Leiter (Puffer vor jeder Maschine; kaum zugänglich).

### Fünf Montageformen

| Form | Prinzip | Einsatz |
|---|---|---|
| Baustellenmontage | ortsgebundenes Objekt, keine feste Arbeitsteilung | Großmaschinen, Anlagen, Schiffe |
| Einzelplatzmontage | vollständig an einem ortsfesten Platz | kleine, wenig komplexe Erzeugnisse |
| Reihenmontage | Stationen linear nach Montagefolge | Klein-/Mittelserie |
| Fließmontage | linear, kontinuierlich oder stationär, hohe Produktivität | Großserie, Masse |
| Taktstraßenmontage | starre Schritte, genaue Abtaktung, kaum Puffer | Großserie; störanfällig |

### Auswahl

- **Grob nach Produktionsart** (Abb. 3.11): bestimmt durch Auftragsumfang und Wiederholhäufigkeit; Ø Losgröße logarithmisch von Einmalproduktion (Anlagenbau) über Einzel-/Kleinserie (Werkzeugmaschinen) und Serie (Haushaltsgeräte) bis Massenproduktion (Elektronik-Kleinteile).
- **Einzel- und Kleinserie**: kleine Lose, universelle Mittel, häufige Umstellung, geringe Auslastung, geringer Hauptzeit-, hoher Neben-/Rüstzeitanteil – Großserie/Masse jeweils umgekehrt (Abb. 3.12).
- **Produktionsart und Organisationsform** (Abb. 3.13): Fertigung Punkt → Werkstatt → Gruppe → Reihe → Fließ; Montage Baustelle → Einzelplatz → Reihe → Fließ → Taktstraße, mit steigender Stückzahl und Spezialisierung (qualitativ – endgültig entscheidet die Rechnung).
- **[Kooperationsgrad nach Schmigalla](#formel:kooperationsgrad)**: κ = Σkᵢ / m (kᵢ = Arbeitsplätze, mit denen Platz i unmittelbar verbunden ist). Niedrig → Reihenstruktur, mittel → Gruppenstruktur, hoch → Werkstattstruktur (Abb. 3.14; Gruppe und Reihe nicht immer eindeutig trennbar).

> **Ergänzung aus Bauernhansl/Al Assadi 2025 (Kap. 3, 13):** Matrix- bzw. fluide Produktion zerlegt Anlagen in ortsflexible Module, die bedarfsgerecht neu verbunden werden (feste Linien auflösen, z. B. mit FTS). Freiheitsgrade: Operationssequenz, Arbeitsverteilung, Arbeitsinhalt, Layoutposition. Preis: komplexe Planungs- und Steuerungslogik, mehr Logistikaufwand. Prozessmodultypen: **dediziertes Prozessmodul (DPM)** – genau eine Aufgabe, Änderung aufwendig; **dediziertes Technologiemodul (DTM)** – breites Funktionsspektrum, hoher Entwicklungsaufwand; **rekonfigurierbares Technologiemodul (RTM)** – enger Funktionsumfang, modulare Schnittstellen, deutlich geringerer Änderungsaufwand.

## 3.6 Bewertung

| Kriterium | Inhalt |
|---|---|
| Wirtschaftlichkeit | Invest, Betriebskosten; Trade-offs Flexibilität und Auslastung/Verfügbarkeit |
| Logistik, Materialbereitstellung | Lager, Bestände, Wege, An-/Ablieferung, Transparenz |
| Flexibilität | Stückzahl-, Varianten-, Mitarbeiterflexibilität |
| Wandlungsfähigkeit | auf Unvorhersehbares reagieren, über den Korridor hinaus |
| Mitarbeiterorientierung | Gruppenarbeit, Selbstständigkeit, Fähigkeiten fördern (Job-Rotation, -Enrichment, -Enlargement) |

Häufiges Verfahren: [Nutzwertanalyse](#begriff:nutzwertanalyse).

**[Wandlungsbefähiger](#begriff:wandlungsbefaehiger)**: Universalität (für verschiedene Aufgaben nutzbar), Mobilität (mit geringem Aufwand ortsveränderlich), Skalierbarkeit (technisch/räumlich/personell erweiterbar), Modularität (standardisierte, austauschbare Einheiten), Kompatibilität (einheitliche Schnittstellen). **Wandlungsfähigkeit kostet Invest – sie muss bewusst gekauft werden.**

## Zusammenfassung (Folie)

- Dimensionierung: vom Produktionsprogramm über den Kapazitätsbedarf zur Fläche – als Korridor.
- ABC, XYZ und Referenzprodukte machen die Rechnung handhabbar.
- Maschinenanzahl m = T_K* / T_V – das Schichtmodell ist ein starker Hebel.
- Strukturierung: Segmente bilden, dann die Organisationsform wählen.
- Auswahl über Produktionsart und Kooperationsgrad; Wandlungsfähigkeit bewusst einplanen.

## Verwandte Themen

- [ABC-/XYZ-Analyse](#begriff:abc-analyse) wird in Kap. 5 zur Wahl des Bereitstellungsverfahrens wieder genutzt.
- [Vorgabezeiten](#begriff:vorgabezeit) und [Arbeitspläne](#begriff:arbeitsplan) (Kap. 4) liefern t_r und t_e für die Maschinenanzahl.
- Die [Kapazitätsrechnung in Kap. 6](#formel:maschinenzahl-ressourcen) ist dieselbe Logik in anderer Schreibweise.
- [Zielkonflikte](#begriff:zielkonflikte) aus Kap. 1.
