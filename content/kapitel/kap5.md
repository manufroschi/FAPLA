---
id: kap5
nummer: 5
titel: Produktionslogistikplanung
termin: T6 (16.11.2026)
quelle: "Folien FAPLAN_T6_Kapitel5 (Blug, WS 2026/27); Burggräf/Schuh (Hrsg.): Fabrikplanung, 2. Aufl. 2021, Kap. 5"
lernziele:
  - Ziele der Materialbereitstellung und ihre Zielkonflikte kennen
  - Verbrauchs- und bedarfsorientierte Verfahren unterscheiden und zuordnen
  - Die Zahl der Kanban-Karten berechnen
  - Material nach ABC und XYZ klassifizieren
  - Losbestand, Sicherheitsbestand und Maximalbestand bestimmen
  - Eine wirtschaftliche Bestellmenge berechnen und einordnen
  - Ein Logistik- und Flusskonzept für die Halle entwerfen
---

# Kapitel 5: Produktionslogistikplanung

**Abgrenzung**: Beschaffungslogistik (Lieferant bis Wareneingang) – **[Produktionslogistik](#begriff:produktionslogistik)** (Wareneingang bis Warenausgang: Lager, Kommissionierung, Bereitstellung am Platz, Puffer) – Distributionslogistik (Warenausgang bis Kunde). Im Kern geht es um die **innerbetriebliche Materialbereitstellung**; die Lagerstufen werden maßgeblich durch die Art der Bereitstellung bestimmt.

Warum das die Fabrikplanung betrifft: Bereitstellflächen folgen aus den erwarteten Beständen, jede Lagerstufe braucht Fläche, Regal, Zugang und Fördertechnik, Bestände binden Kapital und Raum, Wege und Transportmittel bestimmen Verkehrsflächen und Tore. **Falsche Bereitstellung → falsche Flächen.**

## 5.1 Innerbetriebliche Materialbereitstellung

### Ziele: die fünf R

Richtiges Material, richtige Menge, richtige Zeit, geforderte Qualität, richtiger Ort. Logistikleistung maximieren ([Servicegrad](#formel:servicegrad) als wichtigste Größe, Fehlteile vermeiden) und Logistikkosten minimieren (Bestände: Kapitalbindung und Fläche; Bereitstellungskosten: Transporte, Personal).

### Zielsystem und Zielkonflikte

Hoher Servicegrad, niedrige Bestände und geringer Ressourceneinsatz gehen nicht zugleich – gesucht ist eine wirtschaftliche Position, je Prozess, Lagerstufe und Teil eigens festgelegt (Abb. 5.1).

| Konflikt | Warum |
|---|---|
| Servicegrad ↔ Bestände | hohe Verfügbarkeit verlangt Puffer, minimale Bestände gefährden sie |
| Bestände ↔ Effizienz | wenig Bestand heißt kleine Lose synchron zum Verbrauch, also häufige Transporte |
| Effizienz ↔ Servicegrad | kleine Lose ohne häufigere Transporte → Verfügbarkeit leidet |
| dazu: Unsicherheit | der Materialbedarf ist nicht sicher bekannt („Fächer“ der Zukunft) |

**Was ein Fehlteil kostet**: Verzögerung der ganzen Montage, Überstunden, Kapitalkosten durch Liegezeit, Verzugsstrafen, unnötig belegte Montagefläche, Verschiebung anderer Aufträge → Logistikleistung ist eine auftragsübergreifende Aufgabe.

### Aufgaben nach REFA (Abb. 5.2)

- **Planung (Bereitstellungsplanung)**: Bedarfsplanung (wann, wo, wie viel, welches Material?), Bestandsplanung (wie viel auf Lager?), Beschaffungs- und Transportplanung (wie bereitgestellt?).
- **Steuerung (Betrieb)**: Bestandsbestimmung, Bestandsführung, Bestellauslösung (bestimmt das Verfahren), Bereitstellung.

Ergebnis: Soll-Bestände, Bestelltermine und -mengen → Servicegrad und Ressourcen.

### Bereitstellungsstrategien

| Strategie | Auslöser | Verfahren |
|---|---|---|
| [verbrauchsorientiert](#begriff:verbrauchsorientierte-bereitstellung) | Entnahme / Bestand | Bestellpunkt, Bestellrhythmus (Push), [Kanban](#begriff:kanban) (Pull) |
| [bedarfsorientiert](#begriff:bedarfsorientierte-bereitstellung) | Auftrag / Bedarf | Einzelbeschaffung im Bedarfsfall (Einzel-/Kleinserie), einsatzsynchron: [Just in Time](#begriff:just-in-time), [Just in Sequence](#begriff:just-in-sequence) (Großserie) |

**[Push vs. Pull](#begriff:push-pull)**: Beim Schieben (Push) wird aus Lager- und disponiblem Bestand bestellt, geplante Entnahmen werden berücksichtigt, die Menge ist theoretisch unbegrenzt (Bestellpunkt- und Bestellrhythmusverfahren). Beim Ziehen (Pull) löst die Entnahme Nachlieferung aus (selbststeuernder Regelkreis), eine feste Kartenzahl begrenzt den Bestand (Kanban). **Entscheidend: Gibt es eine Obergrenze für den Bestand?**

### Verbrauchsorientierte Verfahren

- **Bestellpunktverfahren**: Bestellung, wenn der Bestand den Meldebestand s unterschreitet; s deckt den Verbrauch in der Wiederbeschaffungszeit (WBZ) plus Sicherheitsbestand; Prüfung nach jeder Entnahme.
- **Bestellrhythmusverfahren**: Bestellung in festen Intervallen T, Auffüllen auf den Sollbestand S (Menge variiert); passt zu festen Touren (Milk-Run); keine ständige Bestandsprüfung.
- **[Vier Bestellpolitiken](#begriff:bestellpolitiken)** (Abb. 5.4):

| Auslösung \ Losgröße | fest (Q) | variabel (auf S auffüllen) |
|---|---|---|
| Bestellpunkt s | (s,Q): bei Unterschreiten von s feste Menge Q | (s,S): bei Unterschreiten von s auf S auffüllen |
| Rhythmus T | (T,Q): alle T feste Menge – eigentlich prognoseorientiert | (T,S): alle T auf S auffüllen |

### Kanban

- Japanisch „Karte“; Pull-Verfahren nach dem Vorbild amerikanischer Supermärkte der 1950er: Jeder Prozess bedient sich aus dem Puffer („Supermarkt“) des Vorgängers; die Entnahme erzeugt den Auftrag, die Kartenzahl begrenzt den Bestand.
- **Regelkreis**: (1) Verbraucher entnimmt vollen Behälter → (2) Karte geht als Auftrag an den Lieferanten → (3) Lieferant liefert genau diese Menge nach → (4) voller Behälter mit Karte zurück in den Supermarkt. Mehr Material als Karten im Umlauf ist nicht möglich.
- **[Kartenzahl](#formel:kanban-kartenzahl)**: AK = WBZm · VRm / LG · (1 + S) – **immer aufrunden**; der Höchstbestand AK · LG bestimmt den Platz im Supermarkt. S wird meist geschätzt und im Betrieb durch Zugabe/Entnahme von Karten justiert. Worst-Case-Sicht: [AK = Vmax / LG](#formel:kanban-worst-case).
- **Zweistufiges Kanban** (Abb. 5.5): Produktions-Kanban (Fertigung → zentraler Supermarkt, gibt Fertigungsaufträge frei) und Entnahme-Kanban (Supermarkt → Arbeitsstation, gibt nur Transportaufträge frei); für einen zentralen, weiter entfernten Supermarkt, der mehrere Stationen versorgt.
- **Kanban ohne Karte**: Behälter-Kanban, Signal-Kanban (Dreieckskarte, Ampel, Bodenmarkierung min/max), Fifo-Regal, Schubwagen. Voraussetzung: Information, begrenzte Zahl, umlauffähig.

### Bedarfsorientierte Verfahren

- Auslöser ist der Bedarf aus Kunden- oder Produktionsaufträgen, nicht der Bestand: Primärbedarf → Stücklistenauflösung → Sekundärbedarf → Rückwärtsterminierung mit WBZ → Bestelltermin. Weitgehend ohne Lager, aber Prognose und Stammdaten müssen stimmen.
- **[MRP-I-Logik](#begriff:mrp)** (Abb. 5.7): Programmplanung → Mengenplanung (Primärbedarf → Bruttosekundärbedarf − Lagerbestand → Nettosekundärbedarf → Lose) → Termin- und Kapazitätsplanung → Auftragsveranlassung. Mengen- und Terminplanung getrennt, Kapazität wird erst nachträglich abgeglichen.
- **[Just in Time](#begriff:just-in-time)**: einsatzsynchrone Bereitstellung; Bestände verdecken störanfällige Prozesse; Ideal „Zero Inventories“; Grundlage Aufträge mit Vorlauf oder verlässliche Prognosen; manchmal technisch zwingend (Gießerei → Warmwalzwerk). **Kanban braucht einen Puffer – ist also nicht einsatzsynchron.**
- **[Just in Sequence](#begriff:just-in-sequence)**: Reihenfolge der Endmontage = Reihenfolge der Anlieferung (Tier 2 → Tier 1 bildet Sequenz, montiert vor → Endmontage); „Perlenkette“: Sequenz früh festlegen, dann nicht mehr ändern; kaum Puffer, kaum Variation.
- **Einzelbeschaffung im Bedarfsfall**: wenn weder Lager noch Synchronisation passen; Bestellung erst bei bestehendem Kundenauftrag, Liefertermin rückwärts terminieren; auch für interne Lieferanten; zeit- und kostenaufwendig, typisch im Anlagenbau.

| Verfahren | Auslöser | Bestand | typisch für |
|---|---|---|---|
| Bestellpunkt (s,Q) | Bestand < s | mittel | Lagerteile, feste Gebinde |
| Bestellrhythmus (T,S) | Zeit T | mittel | feste Touren, Milk-Run |
| Kanban | Entnahme | begrenzt | stetiger Verbrauch, gleiche Lose |
| MRP / einsatzsynchron | Auftrag, Prognose | gering | planbare Serie |
| Just in Sequence | Montagesequenz | minimal | Automobil-Endmontage |
| Einzelbeschaffung | Kundenauftrag | keiner | Einzelfertigung, Anlagenbau |

### Kommissionierung

**[Kommissionieren](#begriff:kommissionierung)** (VDI 3590) = Zusammenstellen bestimmter Teilmengen aus einer Gesamtmenge, vom lagerspezifischen in den verbrauchsspezifischen Zustand; Ergebnis: Kommissionen. Schnittstelle zwischen Lagerhaltung und Bereitstellung; Sortieren gehört in die Logistik, nicht zum teureren Montagepersonal.

- **Nach Auftrag** (sequenziell: einfach, viele Wege; parallel: Material einer Auftragsserie holen, dann verteilen) oder **nach Materialart** (ein Material für mehrere Aufträge entnehmen, dann verteilen).
- **Mann zur Ware** (statisch: suchen, entnehmen, bringen) vs. **Ware zum Mann** (dynamisch: Gut kommt mit Ladehilfsmittel zum Platz, meist automatisch, z. B. Hochregallager; keine Wege, hohe Investition).
- **Einzonig** (eine Person, klare Verantwortung, lange Wege) vs. **mehrzonig** (kürzere Wege, mehr Koordination).
- Gestaltungsprinzipien: Pickliste in Lagerreihenfolge, Renner vorne (Gängigkeitszonen), feste Plätze, was zusammen gebraucht wird zusammen, Sets bilden, Zwei-/Drei-Kasten-System, Pick by Voice/Light. **Hebel Nummer eins: Wegezeit + Totzeit.**

## 5.2 Ablauf der Bereitstellungsplanung

Vier Schritte: Bedarfsplanung (5.2.1) → Bestandsplanung (5.2.2) → Bestellmengenplanung (5.2.3) → Transportplanung (5.2.4). Ausgangspunkt: Produktionsprogramm oder Bedarfsprognose mit erwarteten Schwankungen.

### Bedarfsplanung

Materialspektrum festlegen, Bedarf nach ABC und XYZ klassifizieren, mittel- bis langfristig prognostizieren, Methode wählen (deterministisch oder stochastisch). Regelmäßig wiederholen.

- **[ABC-Analyse](#begriff:abc-analyse)** im Logistikkontext: *Mengenanalyse* nach Stückzahl oder *Kostenanalyse* nach Wertanteil (zeigt die Kapitalbindung). Typische Richtwerte: A ≈ 20 % der Artikel / 75–80 % Wert, B ≈ 30 % / 15 %, C ≈ 50 % / 5–10 %.
- **[XYZ-Analyse](#begriff:xyz-analyse)**: X gleichmäßig, Y schwankend (Trend, Saison), Z sporadisch; Übungsgrenzen nach Variationskoeffizient X bis 25 %, Y bis 50 %, Z darüber.
- **ABC-XYZ-Matrix** (Abb. 5.9/5.19, vereinfacht): A-X einsatzsynchron/JIT; B-X Kanban oder JIT; C-X Kanban/Zwei-Behälter; A-Y bedarfsorientiert (MRP); B-Y abwägen; C-Y Bestellpunkt (s,Q); A-Z Einzelbeschaffung; B-Z bedarfsorientiert; C-Z Puffer, abwägen.

### Bestandsplanung

- **Lagersortenplanung** (was wo?): bedarfs- oder verbrauchsorientiert, lohnt Lagerhaltung, braucht das Material einen Puffer?
- **Lagermengenplanung** (wie viel?): Losbestand aus der Losgröße, Sicherheitsbestand aus den Unsicherheiten, Ziel geforderter Servicegrad; Ergebnis Durchschnitts- und Maximalbestand. Zu sparsam → Fehlteilrisiko; zu großzügig → Kapitalbindung, Lagerkosten.
- **[Servicegrad](#formel:servicegrad)** SG = ABN / AN · 100 %. Die Kennlinie Servicegrad über Bestand ist oben flach: **jedes Prozent wird teurer**, von 97 auf 99 % können sich die Lagerkosten bis verdoppeln; Sicherheitsbestandskosten steigen progressiv, Fehlmengenkosten fallen → Optimum meist unter 100 %.
- **Sägezahnmodell** (Abb. 5.11/5.15): [Losbestand](#formel:losbestand) LB = LG/2; [Durchschnittsbestand](#formel:durchschnittsbestand) DB = LB + SB (→ Kapitalbindung); [Maximalbestand](#formel:maximalbestand) B0,max = 2 · LB + SB (→ Lagerfläche). Große Lose → große Zähne → viel Bestand; beim Umlauf-Kanban ist der Losbestand im Ideal null.
- **[Losgrößenwechsel](#formel:losbestand-losgroessenwechsel)** (Zugangs- ≠ Entnahmelosgröße): LB1 = (LG1 + LG2)/2 − LG1·LG2/KGV; der Losbestand wächst nicht monoton → gleiche Losgrößen oder kleines gemeinsames Vielfaches wählen.

### Sicherheitsbestand

Drei Unsicherheiten: Nachfrage (SBN, „Schwankungspuffer“), Beschaffungszeit (SBB), Liefermenge/Ausschuss (SBL). Auch bei einsatzsynchroner Bereitstellung können Puffer nötig sein.

| Methode | Rechnung | Eigenschaft |
|---|---|---|
| konservativ | Maximum ansetzen, z. B. SBN,K = Vmax · ZIm − 2 · LB0 | ≈ 100 % Servicegrad, teuer, Vmax unsicher |
| [Prozentmethode](#formel:sicherheitsbestand-prozent) | SB = Vm · ZIm · S = LG · S | einfach, braucht Erfahrung |
| statistisch | Standardabweichung des Bedarfs im Zugangsintervall | 1σ ≈ 68,3 %, 2σ ≈ 95,4 % der Bedarfe gedeckt |

**[Puffer zusammenführen](#formel:sicherheitsbestand-quadratisch)**: SB = √(SBN² + SBB² + SBL²) – alle drei Störungen gleichzeitig sind unwahrscheinlich, Addieren wäre äußerst konservativ. Beim Umlauf-Kanban steckt der Sicherheitsbestand im Aufschlag S (AKs = SB/LG; S = SB / (WBZm · Vm)).

### Bestellmengenplanung

- Konflikt: große Lose → wenige Bestellungen, viel Bestand; kleine Lose → wenig Bestand, viele Bestellungen. Minimum der Summe = wirtschaftliche Bestellmenge.
- **[Andler-Formel](#formel:andler-bestellmenge)**: LGopt = √(2 · BT · CR / ((CL + CZ) · T)). **Im Optimum sind bestellfixe Kosten und Lagerkosten gleich groß.** Prämissen: Bedarf bekannt und konstant, gleiche Bestellmengen, kontinuierlicher Abgang, keine Engpässe, kein Sicherheitsbestand, konstante Preise ohne Rabatte.
- **Flache Kurve, Streubereich**: ±30 % kosten nur etwa 3–6 % mehr, halbe oder doppelte Menge +25 % → im Streubereich nach anderen Kriterien wählen (Lagerraum, Finanzspielraum, Lagerfähigkeit, Transport-/Verpackungseinheiten, Rabatte).
- **[Dynamische Losgrößen](#formel:dynamische-stueckkosten)** (gleitende wirtschaftliche Beschaffungsmenge): Periodenbedarfe zusammenfassen, solange die Stückkosten sinken; weitere Verfahren: Cost-Balancing/Part-Period (Lagerkosten ≤ bestellfixe Kosten), dynamische Programmierung.

### Transportplanung

- **[Milk-Run](#begriff:milk-run)**: feste Route, fester Takt, eine Richtung. [Bereitstellungsintervall](#formel:milk-run-intervall): Bedarf wird übergeben (Kanban, s,Q) → BI = MZ; Logistiker trägt Material mit (T,S, JIS) → BI = MZ / AL (MZ = Zyklusdauer, AL = Zahl der Logistiker). Kürzeres Intervall: Route kürzen oder nach Bedarf fahren.
- **Transport nach Bedarf**: jeder Bereitstellungsauftrag erzeugt einen Transportauftrag; keine feste Route, flexibel bei unregelmäßigem Bedarf; Prioritätsregeln (einfachste Fifo); mehr Leerfahrten; theoretisch Problem des Handlungsreisenden, in der Praxis Heuristiken.

## 5.3 Bewertung der Bereitstellungsprozesse

**Vier Einflussgrößen**: Wiederbeschaffungszeit (realisierbar länger als gefordert → Lagerstufe nötig), Schwankung des Bedarfs (Z-Teile bräuchten riesige Puffer), Wert pro Einheit (teures Material bindet Kapital), Bedarfsmenge (hohe Mengen verbrauchsorientiert leichter steuerbar).

- **Kosten- vs. Mengensicht** (Abb. 5.19): Nach Wertanteil (A = teuer) sind alle A-Teile sowie B-Y und B-Z bedarfsorientiert, alle C-Teile sowie B-X verbrauchsorientiert. Nach Mengenanteil (A = hohe Menge) sind alle X-Teile sowie A-Y und B-Y verbrauchsorientiert, alle Z-Teile sowie C-Y bedarfsorientiert (Tendenz, vereinfacht).
- **(s,Q) oder (T,S)?** (Abb. 5.20): (s,Q) bei hohen Rüst- oder Transportkosten und spontanem Transport (feste Mengen); (T,S) bei organisiertem Transport (feste Touren, wenig Steuerung); (T,Q) und (s,S) sind Spezialfälle.
- **Kanban bewerten**: Signal-Kanban entspricht im Prinzip (s,Q) bzw. (T,S), operativ zählt nur der physische Bestand, sinnvoll bei ungleichen Losgrößen; Umlauf-Kanban vorteilhaft bei gleichen Zugangs- und Entnahmelosen (Entnahme eines Loses = Bestellung eines Loses), transparent und einfach.
- **Just in Time – fünf Faktoren**: zuverlässige Versorgung und Nachfrage entlang der Kette, Mitarbeiterpotenziale (Störungen vorbeugen, schnell beheben), kontinuierlicher Materialfluss, strukturierte Flüsse, harmonisierte Produktion (kleine Lose).
- **Einzelbeschaffung**, wenn der Bedarf ungewiss, Vorratshaltung unnötig oder das Material sehr teuer/nicht lagerfähig ist (typisch Einzelfertigung). **Kommissionierung** lohnt, wenn sie günstiger als losweise Bereitstellung ist, Monteure nicht mehr suchen und die Aufwandsbilanz insgesamt sinkt.

## Bezug zur Forschungshalle (Folien)

Reale Planungsdaten (Bedarfsanforderung Technikumshalle UCB): Gebäude ca. 35,5 × 25,0 m (ca. 890 m² EG), LKW-Zufahrt mit Sektionaltor ca. 6 × 5 m, Sicherheitscontainer außen für Batterien, **Deckenkran geprüft und verworfen** → Stapler und Hubwagen, Material- und Kleinteilelager 36 m², Wareneingang/Inspektion 24 m², Verkehrs- und Rangierfläche 481,6 m² (zugleich Fluchtweg). Folgerungen: Verkehrsfläche und Tor sind die logistische Hauptressource; Lager klein → Losgrößen nach Platz, nicht nur nach Formel; Batteriemodule als Einzelbeschaffung plus Container; Kleinteile per Kanban und fester täglicher Runde.

## Zusammenfassung (Folie)

- Ziel: fünf R – zwischen Servicegrad, Beständen und Ressourceneinsatz.
- Verbrauchsorientiert: Bestellpunkt, Rhythmus, Kanban – Auslöser ist die Entnahme.
- Bedarfsorientiert: MRP, Just in Time, Just in Sequence, Einzelbeschaffung.
- Kommissionierung: Wege sparen, Sortieren in die Logistik.
- Bestände: Losbestand + Sicherheitsbestand; Durchschnitt für Kapital, Maximum für Fläche; Andler mit flacher Kostenkurve.

## Verwandte Themen

- [ABC-/XYZ-Analyse](#begriff:abc-analyse) aus Kap. 3.
- [Andler-Losgröße](#formel:andler-losgroesse) und Losgrößenharmonisierung aus Kap. 4.
- Selbststeuernde Regelkreise und Pull in der [Segmentierung](#begriff:segmentierung) (Kap. 3).
- [Logistiksysteme](#begriff:logistiksysteme) (Ladungsträger, Lager, Förderer) in Kap. 6.
