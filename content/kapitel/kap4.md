---
id: kap4
nummer: 4
titel: Produktionsprozessplanung
termin: T5 (02.11.2026)
quelle: "Folien FAPLAN_T5_Kapitel4 (Blug, WS 2026/27); Burggräf/Schuh (Hrsg.): Fabrikplanung, 2. Aufl. 2021, Kap. 4"
lernziele:
  - Die vier Ziele der Produktionsprozessplanung und ihre Konflikte kennen
  - Eine Produktionsaufgabe analysieren und Teilefamilien bilden
  - Fertigungsverfahren nach DIN 8580 zuordnen und Technologieketten bilden
  - Vorgabezeiten aufbauen und einen Arbeitsplan erstellen
  - Wirtschaftliche Losgrößen bestimmen
  - Einen Vorranggraphen aufstellen und eine Montage austakten
  - Die Prozesskette eines Versuchsaufbaus planen
---

# Kapitel 4: Produktionsprozessplanung

Kernfrage: **Wie werden die Anforderungen eines Produkts prozesstechnisch umgesetzt?** Teilverrichtungen werden zeitlich und räumlich aufeinander abgestimmt. Ergebnis: Technologieketten, Arbeitspläne, Montageabläufe, Zeiten. Einordnung: Kap. 3 fragt „wie viel, wie geordnet?“, Kap. 4 „wie wird gefertigt und montiert?“, Kap. 5 „wie fließt das Material?“ – genauere Zeiten aus Kap. 4 korrigieren die [Kapazitätsrechnung](#formel:maschinenanzahl).

Gliederung: 4.1 Ziele → 4.2 Produktionsaufgabe analysieren → 4.3 Prozesse in der Fertigung → 4.4 Prozesse in der Montage → 4.5 Bewerten.

## 4.1 Ziele

| Ziel | Kern |
|---|---|
| Zukunftsfähigkeit | Technologien, die dauerhafte Wettbewerbsvorteile sichern |
| Kostenminimierung | geringe Herstellkosten – das **einzige quantifizierbare** Kriterium |
| Prozess-Kommunalität | viele Produkte über gleiche Prozessketten |
| Nivellierung | gleichmäßige Auslastung, harmonisierte Zeiten |

Die Ziele widersprechen sich teilweise → vorab strategisch ausrichten.

- **Zukunftsfähigkeit nach Porter**: Kostenführerschaft (Lernkurve, Größendegression), Differenzierung (hohe Toleranzen, Qualitätskontrolle, zuverlässige Termine), Kostenschwerpunkt und Differenzierungsschwerpunkt (Wertkette auf ein Segment abstimmen).
- **Kostenminimierung**: zentral bei der Technologiewahl; Treiber Bearbeitungszeit × [Maschinenstundensatz](#begriff:maschinenstundensatz); Potenziale maximale Produktivität und Verfügbarkeit.
- **Prozess-Kommunalität**: Jede neue Variante kann zusätzliche Prozesse erzeugen → **variantenprägende Merkmale möglichst spät in die Kette** verlagern; neue Produkte auf bestehenden Maschinen; Umsetzung z. B. über [Segmentierung](#begriff:segmentierung).
- **Nivellierung**: ungleich verteilte Aufträge glätten (lieber etwas Fertigteilbestand), Bearbeitungszeiten harmonisieren; Ziel Fertigung im Takt mit minimalem Bestand. Folienbeispiel: Stationen 9/5/4 min → Engpass 9 min bestimmt den Ausstoß, Puffer vor dem Engpass; harmonisiert 6/6/6 min → ein Teil alle 6 min ohne Puffer. **Harmonisieren heißt Arbeitsinhalt verschieben, nicht nur schneller werden.**

## 4.2 Analyse der Produktionsaufgabe

Ziel: Bearbeitungsprofil für alle Werkstücke ermitteln, technologisch sinnvoll zu Teilegruppen zusammenfassen, mit den Fähigkeiten der Technologien abgleichen → anforderungsgerechtes Fertigungskonzept. Beschreibung über Auftragsdaten, Zeitwerte, Geometrie, Werkstoff.

- **Repräsentativ statt vollständig**: gesamtes Spektrum, Teilmenge, Zufallsstichprobe (ca. 20 % der Werkstücke für ausreichende statistische Sicherheit) oder [ABC-Analyse](#begriff:abc-analyse) (z. B. nach Kapazitätsbedarf).
- **Werkstückbezogene Merkmale**: Geometrie (Form, Maße, Maß-/Form-/Lagetoleranzen), Werkstoff (bestimmt mögliche Verfahren), Oberfläche (z. B. Rauheit), Randzone (Härte, Eigenspannung, Gefüge – nur zerstörend in Stichproben prüfbar). Nur ein Teil steht in der Zeichnung.
- Aus jedem Merkmal folgt ein Prozessschritt; **die Toleranz entscheidet über das Verfahren** (Folienbeispiel Deckel: Ebenheit 0,05 mm → Planfräsen; Ø 52 H7 → Ausspindeln oder Reiben).
- **Vom Produktzweck zum Prozess**: Produktzweck → Produktfunktionen → Wirkprinzipien → fertigungsbedingte Eigenschaften → Fertigungsprozesse. *Technology Footprint*: Eigenschaften, die unmittelbar durch Prozesse ins Material kommen. Erst technologische Machbarkeit, dann Wirtschaftlichkeit.
- **Simultaneous Engineering**: Produktgestaltung und Fertigungsplanung früh synchronisieren → größerer Spielraum, fertigungsgerechte Konzepte.

**[Teilefamilien](#begriff:teilefamilien)** – drei Ähnlichkeitsstufen:

| Art | Prinzip | Wirkung |
|---|---|---|
| Formgleichheit | Form (und meist Funktion) identisch | Wiederholteile, Sondermaschinen, Transferstraßen |
| Formähnlichkeit | ähnliche Form, gleiche/ähnliche Vorgangsfolge | Additivserien, Maschinenfließreihen, kurze Durchlaufzeit |
| gleiche Arbeitsvorgänge | gleiche Vorgänge an ähnlichen Werkstücken | bessere Auslastung, höhere Automatisierung |

## 4.3 Prozessplanung in der Fertigung

Vier Schritte: Fertigungssystem gestalten (4.3.1) → Technologien auswählen (4.3.2) → Zeitwirtschaft (4.3.3) → Arbeitsplan und Losgröße (4.3.4/4.3.5). Fehler aus Konstruktion und Technologieplanung kosten in Fertigung und Montage **30–40 % mehr Aufwand als ihre Vermeidung** → Technologieplanung eng an die Konstruktion binden.

### Drei Phasen nach Trommer

| Phase | Inhalt | Bewertung |
|---|---|---|
| [Technologieketten](#begriff:technologiekette) | unternehmensneutral, produktionsmittelunabhängig; breites Spektrum inkl. Innovationen (Gestalt, Technologie, Werkstoff) | Wertschöpfung ohne Restriktionen |
| Fertigungsfolgen | Projektion auf die konkrete Produktionsumgebung; nicht-wertschöpfende Schritte ergänzen (Transport, Handhabung, Lagerung, Prüfung) | multikriteriell: Kosten, Zeit, weitere |
| Einzelprozesse | Operations- und Bewegungsplanung (Werkzeug, Werkzeugbahn, Schnittparameter) | hoher Detaillierungsgrad und Aufwand |

Veränderungspotenzial und **Kostenfestlegung sind am Anfang am größten**; Informationsreifegrad, Planungstiefe und Ressourcenverzehr steigen nach hinten. Nicht-wertschöpfende Schritte werden erst in der Fertigungsfolge sichtbar und sind oft zeitlich größer als die Bearbeitung. Folienbeispiel: zwei alternative Ketten für ein Drehteil (u. a. mit Schmieden, Drehen, Härten, Hartdrehen bzw. Schleifen als Feinbearbeitung); entscheidend sind Toleranz, Oberfläche, Stückzahl und vorhandene Maschinen.

- **Verzahnung (nach Fallböhmer)**: Phase I Konstrukteur (funktionale Elemente, Werkstoff, Geometrie, Toleranzen, Oberfläche) → Phase II Technologieplaner (nicht-funktionale Elemente, alternative Ketten, Rückkopplung).
- **Drei Bewertungsmodelle nach Müller**: reifende Kostenbewertung (quantitativ, Fertigungs- und Montagekosten, wird genauer mit dem Planungsstand), qualitative Aspekte (Prozesssicherheit, Wandlungsfähigkeit, Arbeitssicherheit, Ergonomie, technisches Risiko), Einmalaufwände (Sonderbetriebsmittel, Vorrichtungen, Planungsaufwand, Serienreife).

### Fertigungsverfahren nach DIN 8580

| Hauptgruppe | Zusammenhalt | Beispiele (Gruppen) |
|---|---|---|
| 1 Urformen | schaffen | aus flüssigem (Gießen), plastischem (Extrudieren, Spritzgießen), breiigem, körnigem/pulverförmigem (Pressen, Lasergenerieren), span-/faserförmigem, gas-/dampfförmigem oder ionisiertem Zustand; **additive Fertigung/Rapid Prototyping** gehört zum Urformen |
| 2 Umformen | beibehalten | Druck- (DIN 8583: Walzen, Gesenkformen), Zugdruck- (8584: Tiefziehen, Drücken), Zug- (8585), Biege- (8586), Schubumformen (8587); warm/kalt: Grenze Rekristallisationstemperatur |
| 3 Trennen | vermindern | Zerteilen (8588: Scherschneiden), Spanen mit geometrisch bestimmter Schneide (8589: Drehen, Fräsen, Bohren, **Sägen**), Spanen mit unbestimmter Schneide (Schleifen, Honen, Läppen), Abtragen (8590), **Zerlegen** (8591: Schrauben lösen), **Reinigen** (8592) |
| 4 Fügen | vermehren | DIN 8593-0 ff.: Zusammensetzen, Füllen, An-/Einpressen, Fügen durch Ur-/Umformen, Schweißen, Löten, Kleben, textiles Fügen; Form-, Kraft-, Stoffschluss |
| 5 Beschichten | vermehren | fest haftende Schicht aus formlosem Stoff (Lackieren, Galvanisieren); Funktionen Korrosion, Verschleiß, Reibwert, Optik |
| 6 Stoffeigenschaft ändern | – | Wärmebehandeln (Härten), thermomechanisch, Sintern, Brennen, Magnetisieren, Bestrahlen |

Hauptgruppen 1–5 betreffen die Form (schaffen, ändern), 6 die Stoffeigenschaft. Fallstricke der Folie: **Sägen ist Spanen, nicht Zerteilen; Zerlegen und Reinigen gehören zum Trennen.** Montage = Fügen + Handhaben, Justieren, Kontrollieren.

**Spanen**: geometrisch bestimmte Schneide (Schneidenzahl, Form, Lage eindeutig; hohe Flexibilität; Hartfräsen/-drehen dank harter Schneidstoffe) vs. unbestimmte Schneide (viele Schneiden gleichzeitig; klassisch für Hartbearbeitung; sehr hohe Genauigkeit und Oberflächengüte).

**Genauigkeit als Auswahlkriterium**: Auswahlkriterien sind machbare Formen, erreichbare IT-Qualität und Rauheit. *Typische Richtwerte (Ergänzung der Folie)*: Sandguss IT 14–16, Ra 12,5–50 µm; Drehen/Fräsen IT 7–11, Ra 0,8–6,3; Schleifen IT 5–7, Ra 0,2–1,6; Honen IT 4–6; Läppen IT 3–5. **Je enger die Toleranz, desto weiter hinten in der Kette und desto teurer.**

### Zeitwirtschaft

**Zeitwirtschaft** = alle Aktivitäten zur Erfassung, Verwendung und Auswertung von Zeitdaten; genutzt für Terminierung, Kapazitätsplanung, Kalkulation, Investitionsplanung, Entgelt.

**[Vorgabezeit](#begriff:vorgabezeit)**: Zeit für die ordnungsgemäße Durchführung bei Normalleistung (geplant, kann von der realen Zeit abweichen, enthält auch Maschinenzeiten). Vier Wege: Schätzen (Vergleich), Messen (analytisch, REFA-Zeitaufnahme), Berechnen (synthetisch, MTM), Planzeiten (Tabellen, Formeln) – Genauigkeit und Aufwand steigen grob in dieser Reihenfolge, Planzeiten machen Aufwand wiederverwendbar.

**Aufbau der Vorgabezeit nach REFA** (Abb. 4.16): [Auftragszeit](#formel:auftragszeit-refa) T = t_r + t_a mit
- Rüstzeit t_r = Rüstgrundzeit t_rg + Rüsterholungszeit t_rer + Rüstverteilzeit t_rv
- Ausführungszeit t_a = m · t_e
- Zeit je Einheit t_e = t_g + t_er + t_v (Grundzeit, Erholungszeit, Verteilzeit; Verteilzeit meist Zuschlag 5–15 %)
- Grundzeit t_g = Hauptzeit t_h + Nebenzeit t_n

Folien-Merksatz: Bei kleinen Losen dominiert der Rüstanteil – **die Losgröße zählt**.

**REFA-Zeitaufnahme**: Soll-Zeiten durch Messen von Ist-Zeiten (Stoppuhr, Video, Zeitaufnahmebogen) mit paralleler Leistungsgradbeurteilung: [Soll-Zeit = Ist-Zeit × Leistungsgrad / 100 %](#formel:soll-zeit-leistungsgrad).

### Arbeitsplanbildung

- **Eingang**: Konstruktionsstückliste und -zeichnung, Auftragsdaten; Hilfsmittel Maschinenkartei, Standardarbeitspläne, IT. **Arbeitsplanung (auftragsneutral)** liefert Arbeitsplan, Fertigungsstückliste/-zeichnung, NC-Programm, Prüfplan. **Arbeitssteuerung (auftragsbezogen)**: Kapazitätsabstimmung, Fortschrittskontrolle, Leistungserfassung, Material, Termine.
- **[Arbeitsplan](#begriff:arbeitsplan)** = auftragsneutral; **Fertigungsauftrag** = Arbeitsplan + Auftragsdaten. Der Arbeitsplan enthält die Arbeitsvorgänge (AVO) in Reihenfolge, je mit Kostenstelle/Arbeitsplatz, Fertigungsmitteln und Vorgabezeit; Kopf (Sachnummer, Werkstoff, Rohmaß, Gewicht) und Fuß (Verfasser, Prüfer, Freigabe). Der Fertigungsauftrag ergänzt Auftragsnummer, Vorschriften, Termine, Mengen.
- Verwendung: Lohnermittlung (Akkord, Prämie), Personaleinsatz, Materialflusssteuerung, Kapazitätsplanung, Kalkulation.
- **Ablauf**: Ausgangsteil → Vorgangsfolge → Fertigungsmittel (erst technisch möglich, dann wirtschaftlich) → Vorgabezeiten; iterativ. Detaillierteste Form: NC-Programm.
- **Fünf Planungsmethoden** (Abb. 4.20): Wiederholplanung (sehr gering), Variantenplanung (Standardplan ausfüllen, gering), Anpassungsplanung (ähnlichen Plan anpassen, mittel), Neuplanung (hoch), Änderungsplanung (je nach Umfang).

### Losgrößenplanung

**Einflüsse** (Abb. 4.21): allgemein Lagerraum, Finanzspielraum, Lagerfähigkeit; bei Eigenfertigung Auslastung, Flexibilität, Durchlauf- und Rüstzeiten; bei Fremdbeschaffung Lieferfähigkeit, Preise, Transport-/Verpackungseinheiten. Kleine Lose: flexibel, wenig Fläche, kurze Durchlaufzeit. Große Lose: bessere Auslastung, günstigere Preise, volle Transporte.

- **[Optimale Losgröße nach Andler](#formel:andler-losgroesse)**: x_opt = √(2 · B · A / k_L); im Optimum sind losfixe Kosten und Lagerkosten gleich. Annahmen: konstanter Verbrauch, kein Sicherheitsbestand. Die Kostenkurve ist flach: Streubereich ½ bis 2 · x_opt kostet höchstens ca. 25 % mehr.
- **[Gleitende wirtschaftliche Losgröße](#formel:dynamische-stueckkosten)** (dynamisch): Periodenbedarfe so lange zusammenfassen, wie die Stückkosten (losfixe Kosten + Lagerkosten) / Losmenge sinken.
- **Losgrößen harmonisieren**: Der Bestand zwischen zwei Stufen fällt in Stufen der Nachfolge-Losgröße; Losgrößen aufeinander abstimmen (siehe [Losbestand bei Losgrößenwechsel](#formel:losbestand-losgroessenwechsel) in Kap. 5).
- **Trichtermodell**: Verteilermaschinen mit großen Losen blockieren lange, Folgemaschinen brauchen Vorrat → höherer Bestand, längere Durchlaufzeit. **Kleinere Lose**: weniger Arbeitsvorrat ohne Auslastungsverlust, kürzere Durchlaufzeit, geringere Kapitalbindung.

## 4.4 Prozessplanung in der Montage

**Ablauf** (iterativ): Erzeugnisstruktur (Baugruppen, Einzelteile) → Ablaufstruktur (Vorranggraph) → Daten (Vorgabezeiten) → Montagesystem (Organisation, Technik). Phasen nach VDI 2222/REFA-6-Stufen: Aufgabe erfassen, Randbedingungen, Grob-, Feinplanung. Ziel: flexible Struktur bei Menge, Variante, Fügetechnik, Organisation, Ergonomie.

- **Erzeugnisstruktur** (Abb. 4.26): Erzeugnis E, Baugruppen BG, Einzelteile T über Stufen 0, 1, 2 …; **Strukturstückliste** (alle Stufen) vs. **Baukastenstückliste** (je Baugruppe nur die nächst tiefere Ebene).
- **[Vorranggraph](#begriff:vorranggraph)**: Knoten = Teilverrichtungen, Kanten = Reihenfolgebeziehungen; Eintrag zum frühesten Zeitpunkt; parallele Pfade = Freiheitsgrade; Vorgabezeiten stehen nicht im Graphen.
- **Vier Grundformen der Montage** (Abb. 4.30): Arbeitsobjekt fest + Arbeitsplatz stationär = Baustellenmontage; Objekt beweglich + Platz stationär = Reihen- und Taktmontage; Objekt fest + Platz beweglich = Gruppenmontage (Personal wechselt zwischen Objekten); beides beweglich = Fließmontage.
- **Montagestrukturtypen** (Abb. 4.31): produktorientiert, personalqualifikationsorientiert (Elektrik, Hydraulik …), betriebsmittelorientiert (Kranbereich, Prüfstand), materialflussorientiert, produktstrukturorientiert (Baugruppen- → Endmontage); in der Praxis fast immer Mischformen.

### Zeiten in der Montage

- **[MTM](#begriff:mtm)**: Hinlangen → Greifen → Bringen → Fügen → Loslassen; [1 TMU = 1/100.000 h = 0,036 s](#formel:mtm-tmu). Verfahren: MTM-Grundverfahren (Grundbewegungen, ca. 8 TMU, Analyseaufwand 1 : 200–250), MTM-Standarddaten (ca. 15 TMU, 1 : 80–120), **MTM-UAS** (Grundvorgänge, ca. 53–100 TMU, 1 : 10–30; im Planungsstadium meist ausreichend). Normalleistung (LMS-Verfahren): Leistung eines mittelgut geübten Menschen, auf Dauer ohne Ermüdung.
- **Multimoment-Verfahren**: Stichprobe statt lückenloser Messung, 95 % statistische Sicherheit; MMH (Häufigkeiten bei zufälligen Rundgängen) und MMZ (zufällig fixierte Zeitmesspunkte).

### Leistungsabstimmung (Austaktung, Line Balancing)

Teilverrichtungen so auf Stationen verteilen, dass die [Taktzeit](#formel:taktzeit) (verfügbare Arbeitszeit / geforderte Stückzahl) nirgends überschritten wird; optimal, wenn sich die Stationszahl ohne Verletzung der Vorrangbeziehungen nicht weiter senken lässt.

| Problemtyp | Gegeben | Gesucht |
|---|---|---|
| ALBP-F | Stationszahl und Taktzeit | zulässige Verteilung |
| ALBP-1 | Taktzeit | minimale Stationszahl |
| ALBP-2 | Stationszahl | minimale Taktzeit (typisch bei bestehenden Linien) |
| ALBP-E | – | beides, maximale Linieneffizienz |
| ALBP-G | variable Raten und Stationszahl | minimale Summe der Stillstandszeiten |

Kennzahlen: [Ausgleichsverlust](#formel:ausgleichsverlust) T_A = Σ (Taktzeit − Stationszeit), [Linieneffizienz](#formel:linieneffizienz) = Σ Stationszeiten / (Stationszahl · Taktzeit), [theoretische Mindeststationszahl](#formel:mindeststationszahl) = ⌈Σ tᵢ / Taktzeit⌉.

- **Taktzeit auslegen**: Takt = höchste Stationszeit (keine Überlast, schlechteste Auslastung) oder Takt = mittlere Belastung (höhere Auslastung, Ausgleich nötig).
- **[Rangwertverfahren](#begriff:rangwertverfahren)** (Heuristik, Suboptimum möglich): Rangwert = eigene Zeit + Zeiten aller Nachfolger; Verrichtungen absteigend nach Rangwert den Stationen zuordnen, solange Takt und Vorrang eingehalten sind.
- **Fließprinzip**: getaktet (Objekt steht, gut für Justage, Takt darf nie überschritten werden) oder kontinuierlich (schwimmende Stationsgrenzen). **Verkettung**: starr (gleiche Geschwindigkeit, fester Abstand) oder flexibel (Werker bestimmt Übergabe, Puffer).
- **Kapazitive Ausgleichsmechanismen**: Reihenfolgebildung, Springer, selbstorganisierte Gruppe, stationsübergreifende Montage, Puffer, Driftbereiche („Schwimmen“).

## 4.5 Bewertung

- **Zukunftsfähigkeit** (qualitativ): Differenzierungspotenzial (außergewöhnliches Merkmal, geringe Verbreitung), Weiterentwicklung (Lebenszyklus, Multiplikationspotenzial), Außenwirkung (Energie, Emissionen, Image).
- **Kosten** über den [Maschinenstundensatz](#begriff:maschinenstundensatz) (Abschreibung, Zinsen, Instandhaltung, Raum-, Energie-, ggf. Werkzeugkosten). Ein doppelt so teurer Satz braucht doppelte Geschwindigkeit; nur die billigste Maschine zu wählen lässt teure schlecht ausgelastet.
- **[Montagesystembezogener Kostenvergleich](#formel:kostenvergleich-montage)** (Formel 4.2): K_F = K_VO/N_G + K_AW/N_A + K_AF + K_ZU/N_P; bei größeren Investitionen dynamische Verfahren ([Kapitalwert](#formel:kapitalwert)).
- **Kommunalität**: Abhängigkeitsgraph aus Arbeitsplänen – Linien über Bereichsgrenzen weisen auf Segmentierungsbedarf hin. **Nivellierung**: Austaktungsverluste; in der Fertigung Rüstzeit + Prozesszeit × Losgröße vergleichen.

## Zusammenfassung (Folie)

- Vier Ziele: Zukunftsfähigkeit, Kosten, Kommunalität, Nivellierung.
- Von der Produktionsaufgabe über Technologieketten zum Arbeitsplan.
- Vorgabezeit nach REFA: T = t_r + m · t_e – die Losgröße zählt.
- Losgröße: Andler statisch, gleitend dynamisch, Harmonisierung senkt Bestand.
- Montage: Erzeugnisstruktur → Vorranggraph → Austaktung → Ausgleichsmechanismen.

## Verwandte Themen

- [Montageformen](#begriff:montageformen) und [Fertigungsformen](#begriff:fertigungsformen) aus Kap. 3.
- [Andler-Bestellmenge](#formel:andler-bestellmenge) in Kap. 5 (gleiche Logik für Bestellungen).
- [Montagetechnik](#begriff:montagetechnik) und Fügen in Kap. 6.
