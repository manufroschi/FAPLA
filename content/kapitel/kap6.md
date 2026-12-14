---
id: kap6
nummer: 6
titel: Fertigungsmittel- und Personaleinsatzplanung (Ressourcenplanung)
termin: T7 (30.11.2026)
quelle: "Folien FAPLAN_T7_Kapitel6 (Blug, WS 2026/27); Burggräf/Schuh (Hrsg.): Fabrikplanung, 2. Aufl. 2021, Kap. 6"
lernziele:
  - Die vier Ressourcengruppen und ihre Schnittstellen zur Fabrik kennen
  - Aufstellarten von Werkzeugmaschinen begründet zuordnen
  - Die Zahl benötigter Maschinen aus einer Kapazitätsrechnung bestimmen
  - Den Personalbedarf quantitativ und qualitativ ermitteln
  - Lasten- und Pflichtenheft unterscheiden
  - Statische und dynamische Investitionsrechnungen anwenden
  - Die Anlagenliste der Halle erstellen und bewerten
---

# Kapitel 6: Fertigungsmittel- und Personaleinsatzplanung

Die **[Ressourcenplanung](#begriff:ressourcenplanung)** stellt Kapazitätsangebot und Kapazitätsbedarf gegenüber, leitet daraus die Anzahl der Ressourcen ab und bereitet die Investitionsentscheidung vor. Vier Ressourcengruppen: **Personal, Fertigungsmittel, Montagemittel, Logistikmittel**.

| | Inhalt |
|---|---|
| Eingangsgrößen | vorhandener Maschinenkatalog, Personalbedarf, Kapazitätsbedarfsprofil (aus [Kap. 3](#begriff:dimensionierung)) |
| aus dem Umfeld | tarifliche Arbeitszeit, Stunden pro Schicht, Arbeitstage, Verfügbarkeit, Zeitnutzungsgrad |
| Rahmen | gesetzliche Vorgaben, je Ressource und Standort verschieden (z. B. Brandschutz im Lager) |
| Ergebnisse | Anzahl der Ressourcen, [Lastenheft](#begriff:lastenheft-pflichtenheft), kapazitive Restriktionen, verfügbare Zeit je Person und Maschine |
| danach | Vorgabezeiten, Investitions- und Betriebskosten, Qualifikationsprofil, Fläche |

Ablauf: Kapazitätsplanung (Angebot gegen Bedarf) → Ressourcenmodule (Personal, Fertigung, Montage, Logistik) → Lasten-/Pflichtenheft → Bewertung (quantitativ: Geld; qualitativ: Nutzen) → Investitionsentscheidung (Kapitalbedarf, Zeitpunkt, Dauer). Kosten: Investition, Personal für den Betrieb, Betrieb und Wartung, Umsetzung.

## 6.1 Produktionsressourcen

### Personal

- Erheblicher Kostenfaktor und **strategischer Erfolgsfaktor**; qualifizierte Leute braucht man mit Vorlauf; Wandlungsfähigkeit hängt an Technik **und** Kompetenzen.
- **Was Leistung bestimmt**: Konstitution (Körperbau, stabil → Arbeitsplatz anpassen), Disposition (Alter, Gesundheit → veränderlich, schwer beeinflussbar), Qualifikation und Kompetenz (durch Lernen veränderbar), Anpassung (Ermüdung, Motivation → kurzfristig gestaltbar).
- **Alter und Leistung**: keine generelle Abnahme belegbar; manches nimmt zu (soziale Kompetenz); Nachlassendes (Sehen, Reaktion, Kraft) ist oft ausgleichbar → alternsgerechte, gesundheitserhaltende Gestaltung.
- **Menschengerechte Arbeit** (Stufen): ausführbar, schädigungslos, erträglich, beeinträchtigungsfrei, zumutbar. Soziotechnischer Ansatz: soziales und technisches Teilsystem gleichzeitig gestalten; humane Arbeit ist zugleich effektiv und effizient.
- Personalplanung braucht Anforderungsprofile, regionales Arbeitskräfteangebot, Zeit für Beschaffung/Entwicklung; liefert früh quantitativen und qualitativen Bedarf, Personalkosten, Flexibilisierungspotenziale.

### Fertigungsmittel

- **Werkzeugmaschinen**: Einzelmaschinen (universal, z. B. Fräsmaschine; Einzweck, z. B. Kurbelwellen) und Mehrmaschinensysteme (nicht universell: Rundtaktmaschine, Transferstraße; universell: flexible Fertigungszelle, flexibles Fertigungssystem). Mehrere Verfahren → „Bearbeitungs-“, z. B. Bearbeitungszentrum.
- **Produktivität vs. Flexibilität** (Abb. 6.1): Mehrmaschinensysteme produktiver, aber weniger flexibel; Einzelmaschinen flexibler, aber weniger produktiv. Reihenfolge von produktiv nach flexibel: Transferstraße, Rundtaktmaschine, flexibles Fertigungssystem, flexible Fertigungszelle, Bearbeitungszentrum, Universalmaschine. Trend: modular und wandlungsfähig.
- **Werkzeuge**: ändern durch Relativbewegung Form oder Lage; Standzeit (Anschnitt bis Unbrauchbarwerden), wirtschaftliche Standzeit (Aufbereitung teurer als Restwertdifferenz); Universal- vs. Sonderwerkzeuge; modular (Wendeschneidplatte mit Klemmhalter).
- **Vorrichtungen**: Werkstück positionieren, halten, spannen; Kräfte sicher aufnehmen, Arbeitsraum kollisionsfrei; einheitliche Schnittstellen (Steilkegel, Hohlschaftkegel, PSC) bestimmen, wie schnell sich eine Maschine umrüsten lässt.
- **Kraftfluss beim Fräsen**: zwei Kraftflüsse von der Wirkstelle ins Gestell; Genauigkeit so gut wie das schwächste Glied (statisch, dynamisch, thermisch).
- **Zusatzeinrichtungen**: Schmierung, Späneentsorgung, Temperierung, Minimalmengenschmierung (10–50 ml je Prozessstunde), Kühlschmierstoff (dezentral oder zentral).

**[Aufstellarten](#begriff:aufstellarten)** (Abb. 6.6):

| Maschinengruppe | Problem | Aufstellung |
|---|---|---|
| kleine, steife Maschinen (Dreh-, Fräsmaschine) | keines | direkt auf dem Hallenboden, ggf. Stellelemente |
| Umformmaschinen (Presse, Hammer) | erzeugen Erschütterungen | **Aktivisolierung**: weiche Abfederung schützt die Umgebung |
| Feinbearbeitung (Schleifen, Feindrehen), Messmaschinen | empfindlich, wenig Eigensteifigkeit | Fundamentblock, elastisch gelagert (passive Isolierung) |
| große Maschinen (Portalfräse, Bohrwerk) | zu wenig Eigensteifigkeit | Fundament versteift die Maschine |

**Medien und Emissionen**: Strom (Anschlusswerte), Druckluft (Druck und Menge auch bei Maximalauslastung), Prozessgase; Emissionen (Schwingungen, Staub, Dämpfe, Lärm, Felder) → Absaugung; Kühlschmierstoff vermeiden, reduzieren, ersetzen.

### Montagetechnik

- **[Aufgaben in der Montage](#begriff:montagetechnik)**: Handhaben (Zuführen, Ordnen, Transportieren, Speichern, Kontrollieren), Fügen (DIN 8593, Hauptaufgabe), Inbetriebnahme (Justieren, Parametrieren, Prüfen), Qualitätsprozesse.
- **[Ordnungszahl](#formel:ordnungszahl)** = Orientierungsgrad / Positionierungsgrad (je 0–3): Schüttgut 0/0 → Wendelförderer (Vibration: Gleiten oder Mikrowurf) → orientiert in der Rinne 3/2 → Vereinzelung → greifbereit 3/3. Werkstückträger als Schnittstelle zwischen Transport und Werkstück.
- **Industrieroboter**: Portal (drei Linearachsen, großer Arbeitsraum), Knickarm (sechs Drehachsen, Allrounder), SCARA (schnell in der Ebene, Bestücken, Fügen), Zylinder-/Polarroboter (kompakt). Hauptachsen positionieren (max. drei), Nebenachsen im Handgelenk orientieren. Flexibel, aber teuer – manchmal genügt ein einfaches Handhabungsgerät.
- **Fügen**: form-, kraft- oder stoffschlüssig (entscheidet über Lösbarkeit); **Schrauben** ist das häufigste Verfahren (sicher, werkstoffunabhängig, automatisierbar; Stufen manuell → handgeführt motorisch → stationär geführt → automatisch; Schwierigkeit steigt exponentiell mit der Zahl gleichzeitig zu verschraubender Teile); **Kleben** wird wichtiger (Adhäsion, Kohäsion). Siehe [DIN 8580/8593](#begriff:din-8580) in Kap. 4.
- **Inbetriebnahme**: gehört dazu Justage (geplant), Parametrierung, Funktionsprüfung; **nicht** dazu Nacharbeit (ungeplant). Tipp: produkteigene Sensorik/Aktorik nutzen.
- **Montagesystem**: Basis (Profile, Plattform), Zuführung (Speicher, Greifer), Transport (mit/ohne Werkstückträger), Prozess (Schrauben, Kleben, Prüfen), Zusatz (Not-Aus, Lichtschranke, HMI). Änderungstreiber (Stückzahl, Variantenmix, Prozess-/Produktwechsel, Standortwechsel) → Antwort: Modularisierung (mehr Investition, längere Nutzung).
- **Schnittstellen zur Fabrik**: Energie (Strom, Druckluft, Wärme/Kälte), Daten (Bauteildaten, Fabriknetz), Bau (Tragfähigkeit Boden/Decke), Logistik (Bereitstellung, Kommissionierbereich, Versand) – für jede Ein- und Ausgangsgröße eine definierte Schnittstelle.

### Logistiksysteme

- **[Ladungsträger](#begriff:logistiksysteme)**: tragend (Flach-, Rollpalette), umschließend (Behälter, Gitterbox), abschließend (Container, Tankpalette). Funktionen: Schutz, Lagerung, Transport, Identifikation/Information. Ziel: wenige Varianten. Belastungen physikalisch, klimatisch, biologisch; größtes Problem unsachgemäßer Gebrauch. Mehrwegsysteme brauchen Rücktransport, Reinigung, Verwaltung; Pool-Systeme (Europalette, Gitterbox).
- **Lager**: Funktion (Vorrats-, Puffer-, Verteillager), Lagermittel (statisch: Gut ruht – Block-, Bodenzeilenlager, Fach-, Paletten-, Hochregal, Einfahrregal; dynamisch: Gut bewegt sich – Durchlaufregal, Verschiebe-/Umlaufregal, auf Fördermitteln), Lagergut, Platzvergabe (fest oder chaotisch/frei), Auslagerung (Fifo gegen Überalterung oder Lifo).
- **Förder- und Transportmittel**: Stetigförderer (kontinuierlicher Strom, eine Richtung: Band, Kette, Rollen-/Kugelbahn; hoher Durchsatz, ortsfest) vs. Unstetigförderer (Arbeitsspiele mit Last- und Leerfahrten; flurgebunden: Stapler, Hubwagen, Regalbediengerät; flurfrei: Brückenkran, Elektrohängebahn). **Ein Stapler allein ohne Peripherie ist nur noch selten wirtschaftlich** – Übergabestellen und Puffer mitplanen.
- **Kommissioniermittel** (Tab. 6.1 nach Gudehus): Wegzeit 40–60 %, Orientierungszeit 20–30 %, Rest Greifzeit u. a. → Optimierungen setzen fast immer bei den Wegen an (siehe [Kommissionierung](#begriff:kommissionierung)).

## 6.2 Vorgehen bei der Ressourcenplanung

Voruntersuchung (Anforderung, Kapazität; 6.2.1) → Aufgaben und Personal (6.2.2) → Fertigungssysteme (6.2.3) → Montagesysteme (6.2.4) → Logistiksysteme (6.2.5). Ergebnis: Art und Anzahl der Betriebsmittel + Anforderungen im Lastenheft. Grundlage: festgelegte Prozesse aus Fertigung und Montage (Kap. 4).

### Voruntersuchung

- **Bauteilanalyse**: organisatorisch (Stückzahl, Losgröße, Termine, Varianten), technologisch (Verfahren, Werkstoff, Genauigkeit, Oberfläche), geometrisch (Werkstückgröße, Formelemente, Gewicht) → Bearbeitungsaufgabe → Anforderungen an die Maschine.
- **[Profilabgleich](#begriff:profilabgleich)**: Bearbeitungsprofil (Bauteil) ⇄ Ressourcenprofil (Maschine: Arbeitsraum, Steuerung, Genauigkeit, Verfahren, Wirtschaftlichkeit, Umwelt). Erst qualitativ prüfen, ob das Bauteil passt, dann Kapazität rechnen.
- **[Kapazitätsrechnung](#formel:maschinenzahl-ressourcen)** (Abb. 6.20): Bedarf = Σ [n · tₛ + n · (tᵣ/LG)] / (NG · ZG); Angebot je Maschine = h/Schicht · Schichten/Tag · Tage/Jahr; Maschinenzahl = ⌈Bedarf / Angebot⌉. Gleiche Logik wie die [Maschinenanzahl in Kap. 3](#formel:maschinenanzahl).

### Aufgaben und Personal

- **Aufgaben gestalten**: Vollständigkeit (vorbereiten, ausführen, kontrollieren), Autonomie, Kooperation, Anforderungsvielfalt, Lernen. Zielkonflikt: kurze Takte vs. Spielräume – mit den Beschäftigten lösen.
- **[Arten des Personalbedarfs](#begriff:personalbedarf)** (Abb. 6.22): Einsatzbedarf + Reservebedarf (Urlaub, Krankheit, Weiterbildung) = **Bruttobedarf** (Soll); − Bestand ± Zu- und Abgänge = **Nettobedarf**. Netto positiv → Neubedarf (zusätzliche Stellen) bzw. Ersatzbedarf (Abgänge ersetzen); netto negativ → Überdeckung (Versetzung, Freisetzung). Immer mit Anzahl, Art, Zeitpunkt, Dauer und Ort.
- **Methoden der quantitativen Bedarfsplanung** (Tab. 6.2):

| Genauigkeit | Methode | Eignung |
|---|---|---|
| niedrig | Schätzung, Expertenbefragung | langfristig; Delphi-Methode, Szenariotechnik |
| mittel | stochastische Verfahren | Bedarf als Funktion der Arbeitsmenge aus Vergangenheitsdaten |
| mittel | [Kennzahlenmethode](#formel:kennzahlenmethode) | bei stabiler Relation, z. B. Stück je Arbeitsstunde |
| mittel | Stellenplanmethode | alle Betriebsgrößen, auch qualitativ |
| hoch | Rosenkranzformel | Bürotätigkeiten mit verschiedenen Bearbeitungszeiten |
| hoch | [Personalbemessung](#formel:personalbemessung) | kurz- und mittelfristig, Zeiten nach REFA oder MTM |

- **Qualitativer Bedarf**: Stellenbeschreibung (Aufgaben, Verantwortung, Befugnisse, Einordnung, Ziele) und Anforderungsprofil (Fachkenntnisse, Erfahrung, intellektuelle Fähigkeiten, soziale Kompetenz). **Anforderungsprofil (Soll) gegen Qualifikationsprofil (Ist)** → Unter- oder Überdeckung.
- **Beschaffen und entwickeln**: intern (Kenntnis, Vertrauen; § 93 BetrVG interne Ausschreibung) oder extern; Auswahl mit mehreren Instrumenten (Reliabilität, Validität, Objektivität; AGG: keine Benachteiligung); Entwickeln über Soll-Ist-Vergleich, Anlernen vor Inbetriebnahme, Herstellerschulungen. **Fehlt qualifiziertes Personal, verzögert sich die Inbetriebnahme – auch bei fertiger Halle.**

### Fertigungs-, Montage- und Logistiksysteme planen

- **Fertigungssysteme**: technologisch (Genauigkeit statisch/dynamisch/thermisch, Festigkeit, Arbeitsraum), wirtschaftlich (Automatisierung inkl. Materialfluss, Investition, Betrieb), Vorschriften (Maschinenrichtlinie, *ergänzt: ab 2027 Maschinenverordnung (EU) 2023/1230*, DIN EN ISO 12100, Umwelt). **Technologieverträglichkeit**: Erschütterungsquellen nicht neben Präzision. Struktur folgt aus Stückzahl und Ähnlichkeit der Erzeugnisse.
- **Montagesysteme**: Produkt (Funktion, Aufbau, Stückliste) → Prozess (Reihenfolge: Vorrangmatrix, [Vorranggraph](#begriff:vorranggraph)) → Organisation (Takt, Vor-/Endmontage, Puffer) → Betriebsmittel. Wechselwirkungen statt Einbahnstraße: Montierbarkeit gehört in die Konstruktion; Takt oft nur durch Vervielfachen von Stationen erreichbar.
- **Logistiksysteme**: Teilefamilien nach Größe, Stückzahl, Orten; je Familie Ladungsträger, Lager, Fördermittel; wenige Einzellösungen, hohe Kompatibilität; Förderketten per [Nutzwertanalyse](#begriff:nutzwertanalyse) bewerten. Ladungsträgerentwicklung: Vor-, Detail-, Weiterentwicklung; Maße am häufigsten Transportmittel ausrichten. Lagertyp nach Raum, Zugriffsart/-häufigkeit, Artikelzahl, Lagergut.

## 6.3 Bewertung der Ressourcenplanung

### Investitionen

- Arten: **Erstinvestition** (Gründung, Neubau), **Ersatzinvestition**, **Rationalisierung** (gleiche Leistung billiger), **Erweiterung** (mehr Kapazität). Ablauf: Aufgabe → Alternativen → Mengen und Werte → Rechnung → Entscheidung nach Liquidität, Rentabilität, Risiko, Sozialwirkung (Mischformen sind die Regel).
- **[Lastenheft und Pflichtenheft](#begriff:lastenheft-pflichtenheft)**: Das **Lastenheft** schreibt der **Auftraggeber** (was und wofür; alle Anforderungen und Wünsche; Angebots- und Vertragsgrundlage). Das **Pflichtenheft** schreibt der **Auftragnehmer** (wie und womit; prüft Realisierbarkeit; mit Kosten, Terminen, Meilensteinen). Oft stufenweise, eng abgestimmt.
- **Lastenheft in sieben Abschnitten**: (1) Anlass, Ziele, Randbedingungen, (2) Ist- und Soll-Zustand, (3) Schnittstellen, (4) Systemtechnik (Leistungsdaten, Verfügbarkeit, Sicherheit, Gewährleistung), (5) Inbetriebnahme und Einsatz, (6) Qualität, (7) Projektabwicklung.

### Investitionsrechnung

Zwei Fragen: Lohnt es sich überhaupt? Welche Alternative ist besser?

| Gruppe | Verfahren |
|---|---|
| statisch | Kostenvergleich, Gewinnvergleich, Rentabilität, Amortisation |
| dynamisch | Kapitalwert, Endwert, Annuität, interner Zinsfuß, dynamische Amortisation, VoFi |
| Unsicherheit | Sensitivitätsanalyse, Szenariotechnik, Best/Worst Case |
| Nutzwert | Nutzwertanalyse, paarweiser Vergleich, Portfolio |

**Statische Verfahren**:

| Verfahren | Kriterium | Voraussetzung | Wahl |
|---|---|---|---|
| [Kostenvergleich](#formel:kostenvergleich-statisch) | Abschreibung + kalk. Zinsen + Betriebskosten | gleiche Erlöse | geringste Kosten |
| Gewinnvergleich | Erlös − Kosten | Erlöse zurechenbar | höchster Gewinn |
| [Rentabilität](#formel:rentabilitaet) | Gewinn vor Zinsen / Ø Kapital | Vergleichszins bekannt | höchste Rendite |
| [Amortisation](#formel:amortisation-statisch) | Investition / Ø Rückfluss | gleichmäßiger Rückfluss | kürzeste Zeit |

**Schwäche der Statik**: Mit Durchschnittswerten sind Maschine A (Gewinn steigt 30 → 70 T€) und B (fällt 70 → 30 T€) gleich gut; dynamisch ist B besser, weil **frühes Geld mehr wert ist**.

**Dynamische Verfahren**:

- **[Kapitalwert](#formel:kapitalwert)** C₀ = −I₀ + Σ (Eₜ − Aₜ) · (1 + i)⁻ᵗ; > 0 heißt Verzinsung über dem Kalkulationszins, Mehrwert in Höhe des Kapitalwerts.
- **[Endwert](#formel:endwert)** (Wert am Ende, liquiditätswirksam) = C₀ · (1 + i)ⁿ; **[Annuität](#formel:annuitaet)** (gleicher Betrag pro Jahr) = C₀ · Wiedergewinnungsfaktor. Drei Blickwinkel auf dieselbe Zahlungsreihe – gleiche Rangfolge.
- **[Interner Zinsfuß](#formel:interner-zinsfuss)** r: Zins, bei dem der Kapitalwert null wird. Zinsfuß und Kapitalwert können verschieden entscheiden (Folie: A −1 €/+10 € → 900 %, C₀ = 8,09 €; B −10 €/+30 € → 200 %, C₀ = 17,27 € bei 10 %) – **maßgeblich ist der Kapitalwert**.
- **Amortisation**: statisch kürzer als dynamisch (Abzinsen verlängert die Zeit); kurz = geringes Risiko.

**Mit Unsicherheit rechnen**: Sensitivitätsanalyse – im Folienbeispiel sind Rückfluss und Nutzungsdauer kritisch, nicht der Zins.

**Nutzwertanalyse** für qualitative Kriterien (Folienbeispiel Flurförderzeug: Stapler 7,35 vor Deichselstapler + Hubwagen 6,80 vor Deckenkran 5,75), ergänzend Portfolio aus Wirtschaftlichkeit und Nutzwert.

## Bezug zur Forschungshalle (Folien)

- Anlagen: Fräsmaschine (Feni-X, vorhanden, dauerhaft), Laserschneid- und Laserabtragsanlage (fest, Absaugung, Laserschutzzone), Filter-/Absauganlage, Demontageanlage, Factory-in-a-Day-Module (rekonfigurierbar), Hebebühne, Industrieroboter, Bestückungszellen, Palettierroboter, humanoider Roboter, Sicherheitscontainer für Batterien, Stapler, Kompressor. Vieles ist vorhanden, aber nicht aufgebaut – es fehlt die Fläche.
- Standard-Aufstellplätze (z. B. 3 × 6 m) machen künftige Maschinen planbar; Bodenplatte für die schwerste denkbare Anlage oder Zonen festlegen.
- Qualifikationen vor Inbetriebnahme: Laserschutz, Hochvolt, Stapler, Robotik und Sicherheit.
- Investitionen mit Betrieb und Sensitivität bewerten, nicht nur den Kaufpreis.

## Zusammenfassung

- Vier Ressourcengruppen: Personal, Fertigungs-, Montage-, Logistikmittel.
- Menschen: Leistung hängt an Konstitution, Disposition, Qualifikation, Anpassung.
- Maschinen: Kompromiss Produktivität gegen Flexibilität – Fundament und Medien planen.
- Montage und Logistik: modular, mit definierten Schnittstellen zur Fabrik.
- Bewertung: Lastenheft (Auftraggeber) vs. Pflichtenheft (Auftragnehmer); Kapitalwert vor internem Zinsfuß; Sensitivität prüfen.

## Verwandte Themen

- [Maschinenanzahl](#formel:maschinenanzahl) und [Bearbeitungsprofil](#begriff:profilabgleich) aus Kap. 3.
- [Vorgabezeiten](#begriff:vorgabezeit), MTM und REFA aus Kap. 4 liefern die Zeiten für die Personalbemessung.
- [Kapitalwert](#formel:kapitalwert) als quantitatives Verfahren der Standortbewertung (Kap. 2).
- [Kanban](#begriff:kanban), Lager und Milk-Run aus Kap. 5.
