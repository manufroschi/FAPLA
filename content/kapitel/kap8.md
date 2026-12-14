---
id: kap8
nummer: 8
titel: Layoutplanung
termin: T9
quelle: "Burggräf/Schuh (Hrsg.): Fabrikplanung, 2. Aufl. 2021, Kap. 8 (Folien zu T9 folgen und werden nachgetragen)"
lernziele:
  - Die sieben Gestaltungsprinzipien eines Lean Layouts nennen
  - Werkzeuge der Materialflussplanung (Funktionsschema, Sankey-Diagramm, Materialflussmatrix, Affinitätsmatrix) anwenden
  - Anordnungsverfahren (Kreis-, Dreiecks-, CRAFT-Verfahren) unterscheiden
  - Flächenarten gliedern und den Flächenbedarf bestimmen
  - Vom Werksstrukturlayout über Ideal- und Reallayout zum Feinlayout vorgehen
  - Arbeitsumgebung (Klima, Licht, Lärm) und Arbeitsplatz (Golden Zone, Ergonomie) gestalten
  - Layoutalternativen mit Kriterien und Nutzwertanalyse bewerten
---

# Kapitel 8: Layoutplanung

> **Hinweis:** Zu diesem Kapitel liegen noch keine Folien vor. Die Zusammenfassung folgt dem Lehrbuch Burggräf/Schuh (Kap. 8). Sobald die Folien zu T9 da sind, wird abgeglichen und ergänzt.

Die **[Layoutplanung](#begriff:layoutplanung)** setzt alle bisherigen Ergebnisse (Segmente, Prozesse, Logistik, Ressourcen) in bauliche Strukturen um: Wo liegt welche Fläche, und wie groß ist sie? Teilbereiche: Materialflussplanung und Betriebsmittelanordnung, Flächenbedarfsplanung, Groblayout, Feinlayout, Bewertung. Die Bearbeitung ist oft **iterativ**, weil früh mit Annahmen gearbeitet wird. Für die Halle ist das Ergebnis **Ideal-, Real- und Feinlayout** (Kick-off-Plan T9).

## 8.1 Prinzipien der Layoutplanung

Das Layout bestimmt maßgeblich, wie wertschöpfend produziert werden kann, und wird oft unterschätzt. Sieben **[Gestaltungsprinzipien](#begriff:layout-gestaltungsprinzipien)** (nach Eversheim) für ein „Lean Layout":

1. **Prozessfokussierung:** Gesamtanordnung folgt dem Prozess, klarer Materialfluss entlang des Wertstroms.
2. **Transport & Handling:** klar gekennzeichnete (farbige) Bereitstellflächen; direkt wertschöpfende Flächen strikt von nicht direkt wertschöpfenden trennen.
3. **Anlagenanordnung:** Mehrmaschinenbedienung ermöglichen, kompakt, ohne die Instandhaltung zu behindern.
4. **Layoutrestriktionen:** Flächen müssen „atmen" können, Erweiterungen mit wenig Aufwand einplanbar.
5. **Standardisierung:** einheitliche Arbeitsplätze und Bereiche, schnelle Einarbeitung, keine Suchzeiten.
6. **Kommunikation:** kommunikationsintensive Bereiche zentral anordnen.
7. **Transparenz:** Wertzuwachs geradlinig und stetig entlang des Materialflusses abbilden.

Manche Prinzipien ergänzen sich (Prozessfokussierung und Transparenz), andere konkurrieren (kompakte Anordnung gegen Flächen für Erweiterungen). Häufigster Fall ist die **Umplanung** im bestehenden Gebäude ([Planungsgrundfälle](#begriff:planungsgrundfaelle)).

## 8.2 Materialflussplanung und Betriebsmittelanordnung

Zwei Kernziele der [Materialflussplanung](#begriff:materialflussplanung):

- einheitlicher, **richtungsorientierter** Materialfluss (Vorwärtslauf, Wertzuwachs),
- **distanzminimale** Anordnung aller Funktionseinheiten.

Der Materialfluss verkettet Bearbeitungs- (wertschöpfend), Bewegungs- und Lagerungsprozesse (unterstützend). Alles andere ist Verschwendung.

### Werkzeuge der Materialflussplanung

- **Funktionsschema:** abstrakte Darstellung der Zusammenhänge der Bereiche, aus Arbeitsplänen oder dem Ist-Layout. Das **ideale Funktionsschema** zeigt den Betriebsablauf ohne Restriktionen.
- **[Sankey-Diagramm](#begriff:sankey-diagramm):** Transportintensitäten als mengenproportional dicke Pfeile. Braucht Wertstrom, [Produktionsprogramm](#begriff:produktionsprogramm) und Segmente. Schneller Überblick, aber keine räumliche Lage/Entfernung, bei vielen Beziehungen unübersichtlich. Dynamische Variante: tatsächlich gefahrene Routen über die Zeit.
- **Materialflussmatrix** (Von-nach-Matrix): Spalten = Sendestellen, Zeilen = Empfangsstellen; Rückflüsse erkennt man an Einträgen auf der anderen Seite der Diagonalen. Gut bei vielen Funktionseinheiten, aber aufwendig zu befüllen.
- **[Affinitätsmatrix](#begriff:affinitaetsmatrix):** qualitative Beziehungen zwischen Bereichen: + (Nähe vorteilhaft), o (kein Einfluss), − (stören sich, z. B. Lackierung neben Fertigung).

### Anordnungsverfahren

[Anordnungsverfahren](#begriff:anordnungsverfahren): mathematisch (analytisch oder heuristisch: Vertauschungs-, Aufbau-, kombinierte Verfahren) und grafisch. In der Praxis bewähren sich heuristische und grafische Verfahren, weil sie schnell hinreichend genaue Ergebnisse liefern. Sie vernachlässigen allerdings die qualitativen Infos der Affinitätsmatrix.

- **Kreisverfahren (Schwerdtfeger):** grafisch. Betriebsmittel auf einem Kreis, Beziehungen als Linien; Plätze tauschen, bis transportintensive Paare nebeneinander liegen und das Kreisinnere möglichst leer ist. Kein systematisches Vorgehen, Vorstufe für mathematische Verfahren.
- **Dreiecksverfahren (Bloch/Schmigalla):** Aufbauverfahren. Das Betriebsmittel mit der größten Transportintensität kommt zuerst in ein Dreiecksraster, dann jeweils das mit der höchsten verbleibenden Intensität auf das günstigste Nachbarfeld.
- **CRAFT** (Computerized Relative Allocation of Facilities Technique): Vertauschungsverfahren. Ausgangslayout wird so lange paarweise vertauscht, bis kein Gewinn mehr entsteht oder eine Grenze erreicht ist; berücksichtigt Flächengröße, Umriss und Fixpunkte. Das Ergebnis hängt von der Ausgangslösung ab.

Ergebnis von 8.2: optimierter Materialfluss, ideales Funktionsschema, Affinitäten.

## 8.3 Flächenbedarfsplanung

Ziel: Flächenbedarf bestimmen, damit die Investition erstmals über einen Kostensatz pro m² abgeschätzt werden kann. Anzustreben ist ein hoher **[Flächennutzungsgrad](#formel:flaechennutzungsgrad)**. Ein **Wirknetz** zeigt: mehr Fläche bedeutet längere Wege, mehr Steuerungs- und Handlingsaufwand, höhere Flächenkosten, aber auch mehr Reserve.

### Flächenarten

[Flächenarten](#begriff:flaechenarten) auf vier Ebenen:

1. **Grundstücksfläche** = unbebaute Fläche + Bruttogrundrissfläche
2. **Gebäudefläche** (Makroebene): Bruttogrundrissfläche = Konstruktionsfläche + Nettogrundrissfläche; Nettogrundrissfläche = Verkehrs- + technische Funktions- + Nutzfläche
3. **Bereichsfläche** (Mesoebene): Nutzfläche = Hauptnutz- + Nebennutzfläche
4. **Werkstattfläche** (Mikroebene): z. B. Produktions-, Lager-, Büro-, Sozial-, Sanitärflächen

Der Detaillierungsgrad steigt im Laufe der Planung.

### Bestimmung der Flächen

- In der Praxis **heuristisch** mit den Produktionsverantwortlichen (Erfahrungswerte), nicht rein rechnerisch.
- **Mikroebene:** Maschinenkatalog (Anzahl aus der Kapazitätsplanung, [Kap. 6](#formel:maschinenzahl-ressourcen)), Maße, Bodenlast, Lagerflächen. Die **Maschinenarbeitsplatzfläche** umfasst Maschine, Bedienung, Wartung, Werkzeuge, Späne/Abfall, Logistikflächen.
- Neuplanung: Interviews und **[Analogieschluss](#begriff:analogieschluss)** von bekannten Maschinen auf neue.
- Lagerflächen gut analytisch bestimmbar (Halbzeuge vor dem Arbeitsplatz, Fertigteile, plus Sicherheitsfaktor), mit **Anbahnhof** und **Abbahnhof**.
- **Verkehrswege:** Hauptwege 3–4 m breit, Nebenwege nicht deutlich unter 2 m; bei Staplerverkehr Fußwege abtrennen.
- Summe ergibt Bereichs-, dann Nutz-, dann Nettogrundrissfläche; Erweiterungsflächen früh einplanen. Raumhöhe aus Maschinen und Kran, Bodentragfähigkeit aus Bodenlasten.
- Hilfsmethoden: **Flächenfaktoren** (Maschinengrundfläche × Faktor), **Kennzahlen/Richtwerte** je Branche ([Flächenkennzahl, Kap. 3](#formel:flaechenkennzahl); nur grob), **Zuschlagsfaktoren** auf die Ausrüstungsfläche (Bedienung, Transport, Wartung, Zwischenlager, Bereitstellung; abhängig von der Fertigungsform). VDI 3644 gibt nur Anhaltspunkte.
- Die Bereichsflächen werden zu Blöcken zusammengefasst → **Blocklayout**.

## 8.4 Groblayoutplanung

Reihenfolge: Werksstrukturlayout → Groblayout (Ideal-, dann Reallayout als Blocklayout) → Feinlayout (8.5) → Bewertung (8.6).

### Werksstrukturplanung

Der **[Werksstrukturplan](#begriff:werksstrukturplan)** besteht aus:

- **Werksstrukturlayout:** gröbste Darstellung des Werks in der Draufsicht (Grundstücksgrenzen, Gebäude, Wege, Versorgung, Verkehrsanbindung, Parkplätze); Ist- und Soll-Zustand.
- **Generalbebauungsplan:** visionärer Masterplan für die langfristige Nutzung, muss flexibel sein.
- **Organisationskonzept:** Grundregeln der Ablauf- und Aufbauorganisation.

Werksstrukturen sind meist **historisch gewachsen**, weil Gebäude viel länger leben als Produkte. Schrittweise Verbesserung über den Generalbebauungsplan und Reserveflächen.

Drei Optimierungsgrößen: **Flächen** (so groß wie nötig, so klein wie möglich), **Wege** (kurz, kreuzungsfrei), **Erweiterbarkeit/Flexibilität** (wirkt oft gegen die beiden anderen).

Restriktionen u. a.: bebaubare Fläche, Bodentragfähigkeit, Lärmemissionen zur Nachbarschaft, Versorgungsleitungen, keine Festinstallationen in Erweiterungsachsen, Pausen-/Umkleideräume, Brandabschnitte und Fluchtwege. Logistik: getrennte Zuwege für Personen und Güter, Zahl der Laderampen, Lkw-Umfahrung statt Wenden, Fußgänger vom übrigen Verkehr trennen.

### Grundrissformen

[Grundrissformen](#begriff:grundrissformen) erzeugen erste Blocklayoutalternativen:

- **I-Anordnung:** geradliniger Fluss ohne Rücklauf, Idealform der Linie, braucht aber viel Länge.
- **U-, L-, S-, M-Anordnung:** Ableitungen der I-Form, an das Grundstück angepasst. Die **U-Form** ist besonders häufig: gemeinsame Bereiche in der Mitte, schnelle Kapazitätsverlagerung bei flexiblen Mitarbeitenden, Wareneingang und -ausgang auf derselben Seite.
- **Ring-/Sternanordnung** und **Kamm-/Fingeranordnung (Spine):** für die Montage modularer Produkte; Vormontagen in Strahlen/Zinken liefern an die Hauptlinie; Mikroerweiterung (Zinken verlängern) und Makroerweiterung (Hauptlinie verlängern).

### Ideal- und Reallayout

Eingänge: [Segmentierung](#begriff:segmentierung), Materialflussplanung, Flächenplanung, Informationsfluss, Restriktionen.

- **[Ideallayout](#begriff:ideallayout-reallayout):** materialflussoptimale, distanzminimale Anordnung **ohne Restriktionen**, als Blocklayout aus einfachen Rechtecken. Mehrere Alternativen (getrennt nach Materialfluss, Affinitäten, Kompetenzen) erzeugen.
- **Reallayout:** Fortführung des Ideallayouts **mit realen Restriktionen** (Stützen, Fundamente, Versorgung, Puffer, Tore/Türen). Drei Schritte: (1) Varianten entwerfen, (2) Schnittstellen festlegen, (3) Vorzugsvariante auswählen. Einflussfaktoren: Produktionsfluss, Produktionsgestaltung, Flächen- und Raumstrukturen. Anpassungsfaktoren: Fixpunkte, funktionelle Trennung, Anordnung der Ausrüstung, Standortpräferenzen.
- Danach Ausdetaillierung mit Architektur und Fachplanung (Rastermaß, Deckenhöhe, Statik, Bodenlasten, [Kap. 9](#begriff:gebaeudeplanung)); Rücksprünge in die Groblayoutplanung sind normal.

Neuere Ansätze für mehr Änderungsflexibilität:

- **Modulares Layout:** Fläche nach Stützenraster in Module mit festgelegter Funktion (z. B. starke Fundamente für Pressen, Module ohne Medien für Lager); Module lassen sich austauschen.
- **Generative/automatisierte Layoutplanung:** evolutionäre Algorithmen im parametrischen 3D-Modell erzeugen und bewerten sehr viele Alternativen.

## 8.5 Feinlayoutplanung

### Arbeitsumgebung

[Arbeitsumgebung](#begriff:arbeitsumgebung): Klima, Licht, Lärm.

**Klima** (DIN 33403: Lufttemperatur, -feuchte, -bewegung, Wärmestrahlung → Klimasummenmaß CNET):

- Energieumsatz: Grundumsatz ca. 70 W, schwere Arbeit bis 500 W.
- Subjektiv: 9-stufige Skala von +4 (sehr heiß) bis −4 (sehr kalt), Ziel 0 (DIN EN ISO 10551).
- Rechnerisch nach DIN EN ISO 7730: **PMV** (−3 bis +3, Ziel −0,5 bis +0,5) und **PPD** (5 % bei PMV = 0; bis 10 % akzeptabel).
- Maßnahmen in der Reihenfolge **technisch → organisatorisch → persönlich**.

**Licht:**

- Bis zu 90 % der Informationen werden visuell aufgenommen; gute Beleuchtung senkt Fehler um 30–60 %.
- Größen: Lichtstrom Φ [lm], Lichtstärke I [cd], **[Beleuchtungsstärke](#formel:beleuchtungsstaerke) E = Φ/A [lx]**, Leuchtdichte L = I/A, Reflexionsgrad.
- Richtwerte: Verkehrswege, Sanitär 50–100 lx; Büro, Maschinen, Montage ca. 250–500 lx; Großraumbüro, Mess- und Prüfplätze 750–1000 lx.
- Tageslicht nutzen (Blendschutz), Prüfplätze ans Fenster, Allgemeinbeleuchtung nie heller als die Arbeitsplatzbeleuchtung, flimmerfrei (mind. 75 Hz).

**Lärm:**

- Schalldruckpegel in dB, A-bewertet dB(A); Beurteilung über den **[Tagesexpositionspegel](#formel:tagesexpositionspegel)** L_EX,8h.
- **85 dB(A)** (obere Auslöseschwelle, LärmVibrationsArbSchV): Gehörschutz, Vorsorge, Lärmminderungsprogramm.
- Empfehlungen: 35–40 dB(A) hohe Konzentration und Pausenräume, 40–45 dB(A) Kommunikation, bis 55 dB(A) geistige Tätigkeit, 45–55 dB(A) Leitstände, 75–80 dB(A) an Werkzeugmaschinen.
- Maßnahmen: Entstehung vermeiden (z. B. Schneiden statt Stanzen) → Ausbreitung verhindern (Kapselung, Schirme) → persönlicher Schutz/Organisation als letztes Mittel.

### Arbeitsplatzgestaltung

- **[Golden Zone](#begriff:golden-zone):** alles Benötigte unmittelbar erreichbar, keine vermeidbaren Wege, kein Warten. Analyse mit **Spaghetti-Diagramm** und Zeitermittlung ([MTM](#begriff:mtm), Video). Beispiel WZL: Monteur verbrachte 17 % der Zeit mit Suchen, Transport und Warten auf den Kran; mit mobiler Bereitstellung, Kran je Platz und Kanbanregalen (von hinten befüllt) wurden 17 % eingespart. Nachteil: weniger Kommunikation „zwischendurch".
- **Ergonomie/Anthropometrie:** Körpermaße nach DIN 33402 als Perzentile; sicherheitskritisch 1.–99. Perzentil, sonst 5.–95. Perzentil. Kräfte nach DIN 33411. Sitz-Steh-Kombination ist am besten (Stehen max. 20 min); Arbeitsfläche auf Ellenbogenhöhe, mind. 1600 × 800 mm.
- **Arbeitsformen:** mechanisch, motorisch, reaktiv, kombinativ, kreativ (von energetisch zu informatorisch); Bewertung kraftbetonter Arbeit z. B. mit NIOSH, OWAS, Leitmerkmalmethode, DIN EN 1005.
- **Hilfsmittel:** Somatographie (Kieler Puppe nach DIN 33408, Schablonen 1:10), digitale Menschmodelle (RAMSIS, Jack).
- **Sicherheit:** unmittelbare (konstruktive) vor mittelbarer Sicherheitstechnik; Schutzeinrichtungen trennend, ortsbindend (Zweihandschaltung), mit Annäherungsfunktion (Lichtschranke), fangend. § 5 ArbSchG: Gefährdungsbeurteilung.

## 8.6 Risikobetrachtung und Bewertung

Layoutalternativen werden mit einer **[Nutzwertanalyse](#begriff:nutzwertanalyse)** bewertet; Gewichtung per [paarweisem Vergleich](#begriff:paarweiser-vergleich); Risiken ähnlich einer FMEA einbeziehen. Quantitative Kriterien sind besser, aber nur wenige sind mit vertretbarem Aufwand messbar (z. B. Wegstrecke). [Bewertungskriterien](#begriff:layout-bewertungskriterien):

- **Werkslayout:** optimaler Materialfluss (intern und extern), Flexibilität und Erweiterbarkeit, Flächenverbrauch ([Flächennutzungsgrad](#formel:flaechennutzungsgrad); ungenutzte Fläche wird schnell zur Abstellfläche), Transparenz.
- **Layout:** Transportaufwand (Transportspielzeit, Transportintensität; [Total traffic](#formel:total-traffic)), Nähe von Segmenten mit gleichem Material/Personal/Werkzeug, Trennung aus Sicherheits-, Lärm- oder Reinheitsgründen, Energie-, Personal- und Informationsfluss, Umsetzungsaufwand (Investitionen, Unterbrechungen, stufenweise Realisierbarkeit), Rechts- und Sicherheitsvorschriften.
- **Arbeitsbereich:** Materialfluss, Ergonomie (alles griffbereit), Übersichtlichkeit, Störanfälligkeit (je höher, desto größere Puffer), Humanität (Klima, Licht, Lärm, …), Akzeptanz, Work in Process, Bestände.

## Zusammenfassung

- Sieben Prinzipien für ein Lean Layout; Materialfluss ist das wichtigste Kriterium auf allen Ebenen.
- Werkzeuge: Funktionsschema, Sankey-Diagramm, Materialfluss- und Affinitätsmatrix; Anordnung mit Kreis-, Dreiecks- oder CRAFT-Verfahren.
- Flächen auf vier Ebenen; Bestimmung überwiegend heuristisch, Hauptwege 3–4 m.
- Vorgehen: Werksstruktur → Ideallayout (ohne Restriktionen) → Reallayout (mit Restriktionen) → Feinlayout (Klima, Licht, Lärm, Golden Zone, Ergonomie) → Bewertung per Nutzwertanalyse.

## Verwandte Themen

- Kap. 1: [Planungsgrundfälle](#begriff:planungsgrundfaelle), [Wandlungsfähigkeit](#begriff:wandlungsfaehigkeit)
- Kap. 2: [Nutzwertanalyse](#begriff:nutzwertanalyse)
- Kap. 3: [Segmentierung](#begriff:segmentierung), [Räumliche Grundformen](#begriff:raeumliche-grundformen), [Flächenkennzahl](#formel:flaechenkennzahl)
- Kap. 4: [MTM](#begriff:mtm)
- Kap. 7: [Wertstromanalyse](#begriff:wertstromanalyse), [Layout und Steuerung](#begriff:produktionssteuerung)
- Kap. 9: [Gebäudeplanung](#begriff:gebaeudeplanung)
