---
id: kap7
nummer: 7
titel: Gestaltung der Produktionssteuerung
termin: T8
quelle: "Burggräf/Schuh (Hrsg.): Fabrikplanung, 2. Aufl. 2021, Kap. 7 (Folien zu T8 folgen und werden nachgetragen)"
lernziele:
  - Rekonfiguration und inkrementelle Anpassung der Steuerung unterscheiden
  - Stabilität und Synchronisation als Grundprinzipien erklären
  - Push- und Pull-Steuerung gegenüberstellen
  - Die Produktion mit Wertstromanalyse und Kundenkopplungspunkt in Steuerungsabschnitte gliedern
  - Entkopplung durch Bestand und durch Kapazität abwägen
  - Die vier Kernaufgaben der Produktionssteuerung (Lödding) beschreiben
  - Eine Steuerungskonfiguration mit logistischen Kenngrößen und Simulation bewerten
---

# Kapitel 7: Gestaltung der Produktionssteuerung

> **Hinweis:** Zu diesem Kapitel liegen noch keine Folien vor. Die Zusammenfassung folgt dem Lehrbuch Burggräf/Schuh (Kap. 7), aus dem der Dozent den Stoff übernimmt. Sobald die Folien zu T8 da sind, wird abgeglichen und ergänzt.

Die **[Produktionssteuerung](#begriff:produktionssteuerung)** setzt die Vorgaben der Produktionsplanung (Produktionsprogramm, Aufträge) trotz unvermeidbarer Störungen um. Sie umfasst Auftragsveranlassung, -abwicklung und -überwachung und ordnet Prozesse terminlich, mengenmäßig und kapazitiv (örtlich) zu. Die daraus folgenden Materialflüsse wirken direkt auf Arbeitsplatzstrukturen und damit auf Flächen- und Raumbedarf ([Layoutplanung, Kap. 8](#begriff:layoutplanung)). Für die Halle ist das Ergebnis die **Belegung der Halle** (Kick-off-Plan T8).

Aufbau des Kapitels: Prinzipien (7.1) → Konfiguration (7.2) → Bewertung (7.3).

## 7.1 Prinzipien zur Auslegung der Produktionssteuerung

Weil sich die Rahmenbedingungen ständig ändern, muss die Steuerung **adaptiv** sein. Zwei sich ergänzende Prinzipien:

- **[Rekonfiguration](#begriff:rekonfiguration-steuerung):** gezielt eingeleitete, radikale Änderung von Steuerungslogik und -konfiguration. Die Fähigkeit, alte Ablaufmuster zu verlassen und eine leistungsfähigere Konfiguration einzunehmen, ist die [Wandlungsfähigkeit](#begriff:wandlungsfaehigkeit) der Steuerung. Empfehlung: erst ein Pilotprojekt, erst manuell, dann automatisieren.
- **Inkrementelle Anpassung:** kleine Verbesserungen im kontinuierlichen Verbesserungsprozess an der bestehenden Konfiguration.

### Stabilität und Synchronisation

Zwei Grundprinzipien einer schlanken Steuerung ([Stabilität und Synchronisation](#begriff:synchronisation-stabilitaet)):

- **Stabilität:** Schwankungen der Nachfrage werden durch **Bedarfsglättung** ([Nivellierung](#begriff:nivellierung)) gedämpft, damit die Prozesse gleichmäßig laufen.
- **Synchronisation** (Just-in-Time-Verständnis): Ausgangspunkt ist die **[Taktzeit](#formel:taktzeit)** = Gesamtzeit der Produktion / gesamte Kundennachfrage einer Periode. Alle Arbeitsinhalte werden auf eine annähernd gleiche Zykluszeit gebracht ([Leistungsabstimmung](#begriff:leistungsabstimmung), Kap. 4).
  - Die Station mit der längsten Zykluszeit ist der **Engpass** und gibt als **Schrittmacher** den Takt vor.
  - Stationen mit kürzerer Zykluszeit haben Ersatzkapazität und damit Flexibilität bei Störungen.
  - Effekte: optimierte Auslastung, Materialfluss mit [Just-in-Time](#begriff:just-in-time)-Anlieferung, keine Überproduktion.
  - Die Taktzeit muss pro Periode neu ermittelt werden; da Umrüsten und Schulung aufwendig sind, sollten die Annahmen **höchstens zweimal im Jahr** angepasst werden.

### Interdependenzen von Layout und Steuerung

Layout und Steuerung beeinflussen sich gegenseitig:

- Die Fabrikstruktur (Produktzuordnung, Produktionsbereiche) prägt die mögliche Steuerung.
- Die Steuerung bestimmt Flächenbedarfe, z. B. für Puffer und Lager.
- Das Layout wirkt **mittelbar** über Stammdaten (z. B. Transportzeiten) und **unmittelbar** über Pufferflächen. Ein fest gebautes Layout ist eine „starre" Steuerung.

### Segmentierte Steuerung

Statt einer zentralen Steuerung der ganzen Fabrik werden Bereiche ([Segmente](#begriff:segmentierung), Kap. 3) mit eigener Steuerung gebildet ([segmentierte Steuerung](#begriff:segmentierte-steuerung)). Wichtig ist die Datenkonsistenz an den Schnittstellen zwischen den Segmenten.

### Push- und Pull-Steuerung

([Push vs. Pull](#begriff:push-pull-steuerung), vgl. [Push/Pull in Kap. 5](#begriff:push-pull))

| | Push | Pull |
|---|---|---|
| Auslösung | antizipierend, aus dem Plan (Prognose) | reaktiv, aus dem tatsächlichen Verbrauch |
| Logik | zentral, über die Stückliste ([MRP](#begriff:mrp)) | dezentral: die Station vergibt einen Auftrag an die vorgelagerte Station, sobald sie Teile verbraucht |
| Beispiel | MRP-Lauf | [Kanban](#begriff:kanban) |

In der Praxis sind **hybride** Formen üblich (Push bis zu einem Punkt, danach Pull). Die Literatur grenzt Pull unterschiedlich ab (Ohno, Womack/Jones, Cheng/Podolsky).

## 7.2 Konfiguration der Produktionssteuerung

Mit den **[Produktionskennlinien](#begriff:produktionskennlinien)** (Wiendahl/Nyhuis) wird die Produktion logistisch positioniert: Man wählt einen Zielbestand als **Betriebspunkt**; daraus folgen Zielwerte für Auslastung und Durchlaufzeit, die als Stammdaten in die Planung gehen. Die Steuerung muss dann diesen Betriebspunkt trotz Störungen halten. Leistungsmaß: Einhaltung der Zielwerte für **Durchsatz, Betriebskosten, Bestand, Durchlaufzeit und Liefertermintreue**.

[Kanban](#begriff:kanban) begrenzt durch die feste Behälterzahl den Bestand (WIP) und koppelt Systeme; das ist einfach, funktioniert aber nur in engen Grenzen. Starke Schwankungen von Nachfrage, Wiederbeschaffungszeit oder -menge lassen ein solches System schnell kollabieren.

Dreistufiger Leitfaden zur Konfiguration:

1. Wertstromanalyse
2. Bildung von Steuerungsabschnitten (Entkopplungspunkte festlegen)
3. Gestaltung der Steuerungsaufgaben je Abschnitt

### Wertstromanalyse

Die **[Wertstromanalyse](#begriff:wertstromanalyse)** bildet für eine **Produktfamilie** (Produkte mit ähnlichen Prozessen/Ressourcen) den Material- und Informationsfluss ab:

- **Prozesskästen** mit **Datenkästen** (z. B. Zykluszeit, Rüstzeit, Verfügbarkeit),
- **Bestandsdreiecke** zwischen den Prozessen, mit Reichweite in Tagen,
- **Zeitlinie** unten: Bearbeitungszeit gegen Durchlaufzeit (zeigt, wie klein der wertschöpfende Anteil ist).

### Steuerungsabschnitte

Die Produktion wird horizontal in **[Steuerungsabschnitte](#begriff:steuerungsabschnitte)** gegliedert (produktionslogistische Segmentierung); an den Grenzen liegen **Entkopplungspunkte**.

Der wichtigste ist der **[Kundenkopplungspunkt (KKP)](#begriff:kundenkopplungspunkt)**: Übergang von der kundenanonymen zur kundenspezifischen Produktion.

- Vor dem KKP: Lagerfertigung (kundenanonym), Ziel vor allem niedrige Betriebskosten und Bestände.
- Nach dem KKP: Auftragsfertigung, Ziel kurze Durchlaufzeit und hohe Liefertermintreue.
- Lage des KKP: abhängig vom Verhältnis der geforderten **Lieferzeit** zur **Durchlaufzeit** und vom Punkt der **Variantenentstehung**. Auftragsfertigung geht nur, wenn die Durchlaufzeit kleiner als die geforderte Lieferzeit ist.
- Am KKP liegt ein **Synchronisationslager**, dessen Bestand sich am Abrufverhalten der Kunden orientiert.

Weitere Kriterien für Entkopplungspunkte:

- **Prozessstabilität:** stabile Prozesse zu einem Abschnitt zusammenfassen, instabile entkoppeln.
- **Prozesskommunalität:** wo die Wege der Teile auseinanderlaufen (Knick in der Kommunalitätskurve), davor entkoppeln.
- **Losgrößenrestriktionen:** z. B. Wärmebehandlung in großen Chargen; davor und danach entkoppeln.
- **Organisatorische Schnittstellen:** z. B. Fertigung → Montage, Fremdfertiger (lange, schwankende Durchlaufzeiten).
- **Engpässe:** gegen Störungen von vorn entkoppeln; ein Materialflussabriss am Engpass kostet Leistung der ganzen Produktion. Je weiter hinten der Engpass, desto größer die Unsicherheit.

### Entkopplungsmechanismen

Drei Mechanismen ([Entkopplungsmechanismen](#begriff:entkopplungsmechanismen)):

1. **Entkopplung durch Bestand:** Lagerbestände ([Sicherheits- und Losbestand](#begriff:bestandsarten)) gleichen zeitliche und mengenmäßige Unterschiede zwischen Zugang und Abgang aus. Durchlaufbestände (Work in Process, Transport) zählen nicht dazu. Nachteil: Kapital- und Flächenbindung, längere Durchlaufzeit.
2. **Entkopplung durch Kapazität:** flexible Kapazitäten gleichen Rückstände aus. Die **[Kapazitätsflexibilität](#formel:kapazitaetsflexibilitaet)** ist das Minimum aus Betriebsmittel- und Mitarbeiterflexibilität. Jede Anpassung braucht eine **Retardationszeit**. Eine Erhöhung muss zum Engpass passen, sonst wirkt sie nicht auf den Durchsatz.
   - Betriebsmittel: Maschinenzahl ändern, Fremdvergabe, Wartung verschieben, Ausweichmaschinen, Intensität erhöhen.
   - Mitarbeitende: Überstunden, Wochenendschichten, Kurzarbeit, Mehrfachqualifikation, Einstellung/Entlassung.
3. **Zeitliche Puffer:** Aufschläge auf die Durchlaufzeit; sie werden in der Realität immer zu Bestand oder zu ungenutzter Kapazität.

**Faustregel:** Nach dem KKP Kapazität statt Bestand zur Entkopplung nutzen, weil Bestand die Durchlaufzeit und damit die Lieferzeit verlängert.

### Steuerungsaufgaben nach Lödding

Die **[vier Kernaufgaben](#begriff:steuerungsaufgaben)** der Produktionssteuerung:

| Aufgabe | Wirkung | Funktionen / Konfiguration |
|---|---|---|
| **[Auftragserzeugung](#begriff:auftragserzeugung)** | Plan-Zugang, Plan-Abgang, Plan-Reihenfolge | Durchlaufterminierung, Beschaffungsdisposition, Arbeitsplanzuordnung, [Losgrößenbildung](#begriff:losgroessenplanung), Kapazitätsgrobplanung |
| **[Auftragsfreigabe](#begriff:auftragsfreigabe)** | Ist-Zugang | Verfügbarkeitsprüfung, Kapazitätsabgleich, Umlaufbestandskontrolle |
| **[Reihenfolgebildung](#begriff:reihenfolgebildung)** | Ist-Reihenfolge | Prioritätsregel |
| **[Kapazitätssteuerung](#begriff:kapazitaetssteuerung)** | Ist-Abgang | leistungsmaximierend oder rückstandsregelnd |

Auftragserzeugung und -freigabe liegen vor der Fertigung; Reihenfolgebildung und Kapazitätssteuerung greifen kurzfristig in den laufenden Auftrag ein.

**Auftragserzeugung** (Übergang Planung → Steuerung, von Stückzahlen zu Aufträgen). Konfiguration über:

- **Auslöseart:** Auftragsfertigung (Kundenauftrag löst Produktionsauftrag aus, nach dem KKP), Lagerfertigung (verbrauchsorientiert aus Lagerabgängen, kundenanonym), programmorientierte Lagerfertigung (aus geplantem/prognostiziertem Programm). Lagerfertigung: keine Kapazitätsrestriktionen, hohe Bestandskosten, braucht konstante Bedarfe und stabile Prozesse; Vorteil geringer Abstimmungsaufwand zwischen Segmenten.
- **Auslöselogik:** periodisch (einziges Verfahren: Bestellrhythmusverfahren; ungleichmäßige Aufträge) oder ereignisorientiert.
- **Erzeugungsumfang:** einstufig oder mehrstufig (über mehrere Stücklistenstufen, komplexer).
- **Verfahrenscharakter:** spezifisch oder generisch.
- Je besser die Prognose und je höher der Produktwert, desto eher programmorientiert statt verbrauchsorientiert. Feste Losgrößen aus Stammdaten (z. B. Bestellbestandsverfahren) reagieren nur indirekt über die Bestellfrequenz.

**Auftragsfreigabe** – vier Kriterien:

1. **Sofortige Freigabe** (Null-Kriterium): lange, streuende Durchlaufzeiten, hohe Bestände, kaum geeignet.
2. **Nach Plan-Starttermin** (MRP-II-Logik, in PPS-Systemen verbreitet): setzt den Plan exakt um, aber störanfällig, da der Umlaufbestand nicht berücksichtigt wird.
3. **Bestandsregelnd:** Freigabe, wenn der Bestand eine Grenze unterschreitet; koppelt Ist-Zugang an Ist-Abgang, stabilisiert Durchlaufzeiten. Beispiel **[ConWIP](#begriff:conwip)**. Kann mit Engpasssteuerung gekoppelt werden; Nachteil Abweichung vom Plan (Abhilfe: Vorgriffshorizont).
4. **Belastungsorientiert** (arbeitssystemspezifischer Belastungsabgleich): Sonderfall der bestandsregelnden Freigabe.

Weitere Parameter: **Detaillierungsgrad** (zentrale Bestandsregelung für den ganzen Auftrag vs. dezentrale je Arbeitsvorgang, komplexer, aber besser bei komplexem Materialfluss) und **Auslöselogik** (periodisch, z. B. zu Schichtbeginn, mit wenig Aufwand, aber Bestandsschwankungen; oder ereignisorientiert).

**Reihenfolgebildung:** legt per **Prioritätsregel** fest, welcher wartende Auftrag als nächster bearbeitet wird. Regeln für die Termintreue: **FIFO**, frühester Plan-Starttermin, frühester Plan-Endtermin (Earliest Due Date), kürzeste (KOZ) bzw. längste Operationszeit (LOZ), geringster Restschlupf. Für die Lagerfertigung: Regeln zur Erhöhung des [Servicegrads](#begriff:servicegrad-begriff). **Rüstzeitoptimierende** Reihenfolgen steigern den Abgang, aber auf Kosten von Termintreue und Bestand. Der Spielraum wächst mit dem Bestand, bei sinkenden Beständen verliert die Reihenfolgebildung an Bedeutung. Wirksam nur mit Reihenfolgedisziplin.

**Kapazitätssteuerung:** Aufträge endgültig Ressourcen zuordnen und Kapazität an den Bedarf anpassen (Überstunden, Springer, operative Fremdvergabe an Lohnfertiger, vgl. [Make-or-Buy](#begriff:make-or-buy)).

- **Leistungsmaximierend:** Engpässe mit maximaler Kapazität versorgen; bei hohem Outputbedarf oder sehr teuren Anlagen.
- **Rückstandsregelnd:** Rückstand = Plan-Abgang − Ist-Abgang minimieren; verbessert die Termintreue, setzt hohe Kapazitätsflexibilität voraus. Periodisch (z. B. Wochenendschichten planen) und ereignisorientiert kombinieren.

## 7.3 Bewertung von Konfigurationen der Produktionssteuerung

### Logistische Kenngrößen

Die **[Logistikeffizienz](#formel:logistikeffizienz)** ist die übergeordnete Kennzahl ([Begriff](#begriff:logistikeffizienz)):

- **Logistikleistung:** Durchsatz, Durchlaufzeit, Termintreue.
- **Logistikkosten:** Bestand(-skosten), Betriebskosten.

Die **Auslastung** ist bewusst **keine** eigene Zielgröße: hohe Auslastung erhöht Bestände und Durchlaufzeiten und verschlechtert die Termintreue. Sie gehört in die Technologie- und Investitionsplanung ([Kap. 6](#begriff:ressourcenplanung)).

Die einzelnen [Kenngrößen](#begriff:logistische-kenngroessen):

- **Bestand:** Lagerbestand (Rohmaterial, Halbfabrikate, Fertigware) und Fertigungsbestand (freigegebene, noch nicht fertige Aufträge); Umlaufbestand zwischen zwei Erfassungsstellen. Bestandswert = Materialeinzelkosten der Fremdbezugsteile; Kenngröße ist der mittlere Bestandswert. Weniger Bestand heißt weniger Kapitalbindung, kürzere Durchlaufzeit, höhere Termintreue, weniger Fläche, und er deckt Störungen auf.
- **Betriebskosten** (Theory of Constraints, Goldratt/Cox): Geld, das das System ausgibt, um Bestand in Durchsatz zu verwandeln (Gemeinkosten, Löhne, Zinsen, Abschreibungen, Energie, auch PPS-Kosten). Maschinenkosten sind „sunk costs" und deshalb kein Grund für hohe Auslastung.
- **Durchsatz** (ToC): Geld, das das System durch Verkäufe verdient = Nettoerlös − total variable Kosten der verkauften Produkte ([Formel](#formel:durchsatz-toc)). Nicht verkaufte Produkte zählen als Bestand. In der Lagerfertigung das Gegenstück zum Servicegrad.
- **Durchlaufzeit:** von der Auftragsfreigabe (Materialentnahme) bis zur Ablieferung ([Formel](#formel:durchlaufzeit-auftrag)). In der Auftragsfertigung die Untergrenze der Lieferzeit; in der Lagerfertigung senken lange und streuende Durchlaufzeiten den Servicegrad oder erfordern mehr [Sicherheitsbestand](#begriff:sicherheitsbestand).
- **Termintreue:** Anteil der Aufträge innerhalb der Toleranz um den Plantermin ([Formel](#formel:termintreue)). Vier Arten: Zugangs-, Abgangs- und relative Termintreue sowie **Liefertreue** (bezogen auf den Kundenwunschtermin; in der Lagerhaltung Servicegrad). Eine hohe Abgangstermintreue ist Voraussetzung für eine kostengünstige hohe Liefertreue.

### Positionierung der logistischen Ziele

Die Ziele sind teils komplementär, teils konkurrierend. Deshalb wird im Gesamtzielsystem „Logistikleistung zu Logistikkosten" positioniert, mit einheitlich definierten Größen, die über Standorte und Zeiträume vergleichbar sind. Bewertung über multikriterielle Verfahren: [Nutzwertanalyse](#begriff:nutzwertanalyse), Analytischer Hierarchieprozess (AHP), Data Envelopment Analysis (DEA). Die maximal mögliche Logistikeffizienz zeigt das Verbesserungspotenzial.

### Simulation

Zur Auswahl der passenden Konfiguration wird mit realen Daten **simuliert** ([Simulation](#begriff:simulation-produktionssteuerung)):

- Zwei Zwecke: neue Steuerungsstrategien entwickeln und konkrete Strategien (z. B. eine Reihenfolgeregel) validieren.
- Drei Ebenen (Helmig et al.): **strategisch** (Kennzahlen wie Durchlaufzeit, Bestand langfristig), **taktisch** (Einplanung auf Kapazitäten, z. B. Wochenplan), **operativ** (Folgen kurzfristiger Störungen).
- **Diskrete ereignisorientierte Simulation (DES)** ist Schlüsseltechnologie, auch online in der Steuerung. Anders als MRP kann sie begrenzte Kapazitäten abbilden. Erweiterbar mit Optimierungsverfahren (Threshold Accepting, Simulated Annealing, Evolutionsstrategien) und verteilter Rechnung.

## Zusammenfassung

- Die Steuerung setzt die Planung trotz Störungen um und muss adaptiv sein (Rekonfiguration + inkrementelle Verbesserung).
- Grundprinzipien: Stabilität (Glättung) und Synchronisation über die Taktzeit; der Engpass ist Schrittmacher.
- Vorgehen: Wertstromanalyse → Steuerungsabschnitte mit Entkopplungspunkten (v. a. KKP) → Konfiguration der vier Aufgaben Auftragserzeugung, Auftragsfreigabe, Reihenfolgebildung, Kapazitätssteuerung.
- Vor dem KKP mit Bestand, danach mit Kapazität entkoppeln.
- Bewertung über die Logistikeffizienz (Leistung: Durchsatz, Durchlaufzeit, Termintreue; Kosten: Bestand, Betriebskosten) und Simulation.

## Verwandte Themen

- Kap. 3: [Segmentierung](#begriff:segmentierung), [Produktionsprogramm](#begriff:produktionsprogramm)
- Kap. 4: [Taktzeit](#formel:taktzeit), [Leistungsabstimmung](#begriff:leistungsabstimmung), [Losgrößenplanung](#begriff:losgroessenplanung)
- Kap. 5: [Push/Pull](#begriff:push-pull), [Kanban](#begriff:kanban), [MRP](#begriff:mrp), [Servicegrad](#formel:servicegrad), [Sicherheitsbestand](#begriff:sicherheitsbestand)
- Kap. 6: [Ressourcenplanung](#begriff:ressourcenplanung)
- Kap. 8: [Layoutplanung](#begriff:layoutplanung)
