#!/usr/bin/env python3
"""Prüft data/lernen/kapitel-*.json: Pflichtfelder, eindeutige IDs, Typen,
Verweise auf Lernziele und (falls vorhanden) auf content/begriffe.json und
content/formeln.json.

Aufruf: python3 scripts/validate_lernen.py [--content PFAD]
Exit-Code 1 bei Fehlern; Warnungen ändern den Exit-Code nicht.
"""
import argparse, glob, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KARTEN_TYPEN = {"begriff", "konzept", "analyse", "rechnung"}
AUFGABEN_TYPEN = {"zuordnung", "rechnung", "multiple-choice", "wahr-falsch", "reihenfolge"}
HERKUNFT = {"folie-uebung", "folie-beispiel", "folie-praxisphase", "neu"}

def lade_ids(pfad):
    if not os.path.exists(pfad):
        return None
    with open(pfad, encoding="utf-8") as f:
        return {x["id"] for x in json.load(f)}

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--content", default=os.path.join(ROOT, "content"),
                    help="Ordner mit begriffe.json und formeln.json")
    args = ap.parse_args()
    begriffe = lade_ids(os.path.join(args.content, "begriffe.json"))
    formeln = lade_ids(os.path.join(args.content, "formeln.json"))
    fehler, warnungen, alle_ids = [], [], set()
    dateien = sorted(glob.glob(os.path.join(ROOT, "data", "lernen", "kapitel-*.json")))
    if not dateien:
        print("Keine Dateien unter data/lernen gefunden."); return 1
    summe_k = summe_a = 0
    for p in dateien:
        name = os.path.basename(p)
        with open(p, encoding="utf-8") as f:
            d = json.load(f)
        E = lambda m: fehler.append(f"{name}: {m}")
        W = lambda m: warnungen.append(f"{name}: {m}")
        for feld in ("kapitel", "titel", "quelle", "stand", "lernziele", "karten", "aufgaben"):
            if feld not in d: E(f"Feld '{feld}' fehlt")
        nr = d.get("kapitel")
        if name != f"kapitel-{nr}.json": E("Dateiname passt nicht zur Kapitelnummer")
        lz = {l["id"] for l in d.get("lernziele", [])}
        for x in d.get("karten", []) + d.get("aufgaben", []):
            i = x.get("id", "?")
            if i in alle_ids: E(f"{i}: ID doppelt")
            alle_ids.add(i)
            if x.get("lernziel") and x["lernziel"] not in lz: E(f"{i}: Lernziel {x['lernziel']} unbekannt")
            if not x.get("themen"): W(f"{i}: keine themen")
            if begriffe is not None:
                for t in x.get("themen", []):
                    if t not in begriffe: E(f"{i}: Thema '{t}' nicht in begriffe.json")
            if formeln is not None:
                for fo in x.get("formeln", []):
                    if fo not in formeln: E(f"{i}: Formel '{fo}' nicht in formeln.json")
            if x.get("folie") is None and not x.get("buchabschnitt"):
                W(f"{i}: weder folie noch buchabschnitt")
        for k in d.get("karten", []):
            summe_k += 1
            i = k.get("id")
            for feld in ("frage", "antwort", "typ"):
                if not k.get(feld): E(f"{i}: '{feld}' fehlt")
            if k.get("typ") not in KARTEN_TYPEN: E(f"{i}: Kartentyp '{k.get('typ')}' unbekannt")
            if k.get("hinweis") and not k.get("ergaenzung"): E(f"{i}: hinweis ohne ergaenzung=true")
        for a in d.get("aufgaben", []):
            summe_a += 1
            i, t = a.get("id"), a.get("typ")
            for feld in ("titel", "aufgabe", "typ", "herkunft"):
                if not a.get(feld): E(f"{i}: '{feld}' fehlt")
            if t not in AUFGABEN_TYPEN: E(f"{i}: Aufgabentyp '{t}' unbekannt")
            if a.get("herkunft") not in HERKUNFT: E(f"{i}: Herkunft '{a.get('herkunft')}' unbekannt")
            if (a.get("herkunft") == "neu" or a.get("hinweis")) and not a.get("ergaenzung"):
                E(f"{i}: Ergänzung nicht markiert")
            if t == "zuordnung":
                paare = a.get("paare", [])
                if len(paare) < 2: E(f"{i}: weniger als 2 Paare")
                if any(not p.get("links") or not p.get("rechts") for p in paare): E(f"{i}: Paar unvollständig")
            elif t == "rechnung":
                if not a.get("loesungsweg") or not a.get("ergebnis"): E(f"{i}: Lösungsweg oder Ergebnis fehlt")
                for w in a.get("antworten", []):
                    if not isinstance(w.get("wert"), (int, float)): E(f"{i}: Antwort '{w.get('label')}' ohne Zahl")
                    if not isinstance(w.get("toleranz"), (int, float)) or w["toleranz"] < 0: E(f"{i}: Toleranz ungültig")
                if not a.get("antworten"): W(f"{i}: Rechenaufgabe ohne prüfbare antworten")
            elif t == "multiple-choice":
                o, k = a.get("optionen", []), a.get("korrekt", [])
                if len(o) < 2 or not k or any(not 0 <= j < len(o) for j in k): E(f"{i}: Optionen/korrekt ungültig")
            elif t == "wahr-falsch":
                for s in a.get("aussagen", []):
                    if not isinstance(s.get("korrekt"), bool) or not s.get("begruendung"): E(f"{i}: Aussage unvollständig")
            elif t == "reihenfolge":
                if len(a.get("elemente", [])) < 3: E(f"{i}: weniger als 3 Elemente")
    if begriffe is None: warnungen.append("content/begriffe.json nicht gefunden – Themen nicht geprüft")
    if formeln is None: warnungen.append("content/formeln.json nicht gefunden – Formeln nicht geprüft")
    for w in warnungen: print("WARNUNG", w)
    for e in fehler: print("FEHLER ", e)
    print(f"{len(dateien)} Kapitel, {summe_k} Karten, {summe_a} Aufgaben, {len(fehler)} Fehler, {len(warnungen)} Warnungen")
    return 1 if fehler else 0

if __name__ == "__main__":
    sys.exit(main())
