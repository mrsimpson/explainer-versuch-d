---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Sprache und Wirkung“, Deutsch, Richtstufe 9–10, Strang `deutsch/sprache`. Leitfrage: „Was macht Sprache – und
was macht sie mit uns?“ Bauauftrag: `AUFTRAG.md`.

## Curriculum

Orientierung ist die Lernlandkarte (https://lernapps.net/apps/map/deutsch.json, Strang `sprache`), Jahrgang 9–10, alle
Schulformen. Kein Lehrplan. Wo der Auftrag und eine Quelle auseinandergehen, gilt die Quelle (siehe „Rules learned“).

## Competencies

| Kapitel (Ordner) | Seite (Datei) | Kompetenz |
|---|---|---|
| `sprachwandel` | `wiederholung`, `neue-woerter`, `neue-formen` | `sprachwandel`; Wiederholung `erbwort-lehnwort-fremdwort`, `bedeutungswandel` |
| `dialekt` | `wiederholung`, `merkmale`, `standard` | `dialekt`; Wiederholung `standard-und-bildungssprache` |
| `stil` | `wiederholung`, `verbal-nominal`, `fachsprache` | `nominalstil-und-verbalstil`, `fachsprache`; Wiederholung `nominalisierung-grossschreiben` |
| `ebenen` | `wiederholung`, `sache-beziehung`, `streit` | `sach-und-beziehungsebene`; Wiederholung `kommunikationsmodell` |
| `beeinflussung` | `wiederholung`, `woerter`, `saetze` | `manipulation-durch-sprache`; Wiederholung `nachricht-und-kommentar`, `rhetorische-figuren` |
| `abwertung` | `muster`, `genau` | `diskriminierende-sprache` |

## Content structure

- Jede Lernseite: `einstieg` (Situation und Fund), Erklärung (ein Gedanke), `uebung` (mindestens vier Aufgaben, nicht
  alle gleicher Art, mindestens eine Frage oder generierte Aufgabe), Abschluss mit einem Satz zum nächsten Schritt.
- Wiederholungsseite: `recap`, kurzer Text mit den Namen der Bausteine, ein bis zwei `self-test`. Kapitel `abwertung`
  hat keine: Seine Voraussetzung (`manipulation-durch-sprache`) übt die App selbst in Kapitel 5.
- Höchstens 350 Wörter Lesetext und 350 Wörter Aufgaben und Rückmeldungen je Seite.
- Keine Rahmengeschichte: kurze Äußerungen und Textausschnitte.
- `scope` steht in `app.yaml` und auf jeder Seite (nötig wegen offener Aufgaben).

## Terminology

- Du-Anrede. „Äußerung“, „Regler“, „Stufe“, „Merkmal“, „Wortnetz“, „Steckbrief“, „Ursache“, „Wertung“.
- „Verbalstil“, „Nominalstil“, „Fachsprache“, „Sachebene“, „Beziehungsebene“, „regionale Umgangssprache“.
- Dialekt ist nie „falsch“ oder lustig. Keine abwertende Bezeichnung für echte Gruppen ausschreiben; Beispiele in
  Kapitel 6 nur mit erfundenen Gruppen (FC Wolkenkuckucksheim, Klasse 9c, Planet Zork). Ein Klischee steht nie ohne den
  Hinweis, dass es eines ist.

## Exercise patterns

- **Regler** (`Regler.vue`, `Regler.ts`): Äußerung auf Stufe 1–5 setzen und Merkmale ankreuzen; Aufgaben als `tasks` in
  der Seite (`modus: einordnen`, `fassung`, `reihe`). Beispiele: `dialekt/standard` (einordnen), `abwertung/genau` (fassung).
- **StilRegler**, **StilUmformen** (`Stil.ts`): generiert aus Bauplänen; Beispiel `stil/verbal-nominal`.
- **Beeinflussung** (`Beeinflussung.vue`, `Beeinflussung.ts`): neutrale Aussage zu fünf erfundenen Themen plus 0–3
  Mittel (Schlagwort, beschönigendes Wort, Verallgemeinerung je +1; lenkende Frage, suggestiv oder rhetorisch, +2);
  Stufe = 1 + Gewichte, höchstens 5. Das Kind wählt Stufe und Mittel oder „keines“. Die Gewichte stehen auch in der Tabelle auf
  `beeinflussung/saetze`: beides zusammen ändern.
- **ReglerLeiste**: die fünf Stufen, von allen Reglern benutzt. `Zufall.ts`: fester Zufall je Aufgabennummer.
- **Wortnetz** (`Wortnetz.vue`, `Wortnetz.ts`): `modus: verbinden` oder `steckbrief`; Steckbrieffelder `ursache`
  (Sprachkontakt, neue Sache oder Technik, Sprachökonomie, digitale Kommunikation, Wandel der Norm) und `wertung`
  (aufwertend, neutral, abwertend); bei Wertung nennt die Rückmeldung das Synonym mit anderer Wertung.
- **ZweiEbenen** (`ZweiEbenen.vue`): Äußerung, je Ebene eine von drei Deutungen; die Rückmeldung zeigt das Signal.
- Standardblöcke: Auswahl, Richtig/Falsch, Zuordnen, Kategorien, Reihenfolge, offene Aufgabe mit Prüfpunkten.

## Figures

Keine Bilder. Zitate, Tabellen, die Komponenten. Farben nur aus den Variablen der Laufzeit; jede
Auswahl hat neben der Farbe ein zweites Zeichen.

## Sources

Geprüft an DWDS (mit Pfeifer), Duden online, Atlas zur deutschen Alltagssprache, Wikipedia (Lautverschiebung,
Benrather Linie, Niederdeutsch), Wikisource (Froschkönig 1857, gemeinfrei). Sie stehen in `src/app.yaml` unter
`sources`. Ungeprüft: die Mundartschreibung der Beispielsätze.

## Adding a chapter or round

1. Kompetenz aus der Karte wählen, Voraussetzungen prüfen (sonst Wiederholungsseite).
2. Ordner unter `src/` mit `chapter.yaml` und Seiten; in `src/app.yaml` unter `chapters` eintragen.
3. Übungen nach den Mustern oben; jedes Komponenten-Beispiel (`examples`) eintragen.
4. `scope` je Seite; `npx --no -- lernapps check`; commit.

## Rules learned from mistakes

- „wegen“ mit Dativ nicht pauschal „umgangssprachlich“ nennen: Laut Duden ist er gesprochen Standard, geschrieben
  umgangssprachlich.
- Keine zwei Antwortmöglichkeiten, die sich nicht sicher trennen lassen (suggestive/rhetorische Frage als getrennte
  Kreuze). Bei Kategorien jedes Beispiel so wählen, dass nur ein Muster auffällt.
- Dieselbe Sache heißt auf allen Seiten gleich (Ursachen für Wörter, Namen der Mittel und Signale).
- Was eine Aufgabe abfragt, steht vorher auf der Seite (Schritte, Begriffe wie „niederdeutsch“).
- Ein Beispiel aus Erklärung oder Tabelle kommt nicht wortgleich als Aufgabe wieder.
- Bei Wortkarten alle richtigen Reihenfolgen eintragen (Verb an zweiter Stelle).
