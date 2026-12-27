---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 3
failedChecks: { checks-pass: 4 }
---

# Plan: explainer-versuch-d, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-27. Explore, Plan, Code, Commit.*

## Goal

Kinder der Klassen 9–10 erkennen, wie Sprache sich wandelt, sich nach Region und Fach unterscheidet und wirkt (sachlich, verletzend, beeinflussend). Sie ordnen ein, formen um, begründen Wirkungen und schreiben verletzende oder manipulierende Äußerungen sachlich um.

## Key decisions

- Archetyp Explainer, Format 2: Auftrag; jede Seite erklärt und übt, eigene Komponenten sind möglich.
- Strang `deutsch/sprache`: alle sieben Bausteine liegen dort (Auftrag).
- `@lernapps/app-templates` genau `0.46.0`: Vorgabe der Orchestrator-Session.
- `scope` ja: die App hat offene Aufgaben (in `app.yaml` und auf jeder Seite).
- Keine Prüfer: Learner Check, Subject Check und Whole-app Check werden übersprungen (Vorgabe).

## Notes

**Strang:** `deutsch/sprache`. Lernlandkarte (https://lernapps.net/apps/map/deutsch.json, Stand „draft“, gelesen).

**Bausteine je Kapitel** (iCan wörtlich in der Karte):
1. `sprachwandel` (Wiederholung: `erbwort-lehnwort-fremdwort`, `bedeutungswandel`)
2. `dialekt` (Wiederholung: `standard-und-bildungssprache`)
3. `nominalstil-und-verbalstil`, `fachsprache` (Wiederholung: `nominalisierung-grossschreiben`, `standard-und-bildungssprache`)
4. `sach-und-beziehungsebene` (Wiederholung: `kommunikationsmodell`)
5. `manipulation-durch-sprache` (Wiederholung: `nachricht-und-kommentar`, `rhetorische-figuren`)
6. `diskriminierende-sprache` (Wiederholung: Kapitel 5)

**Voraussetzungen der Karte:** `fachsprache` braucht `nominalstil-und-verbalstil`; `manipulation-durch-sprache` braucht die beiden Wiederholungen; `diskriminierende-sprache` braucht Kapitel 5.

**Übungsmuster:** Regler (einordnen), Wortnetz mit Steckbrief (benennen, begründen), Umformen (`stil.ts`, generiert), ZweiEbenen (zwei Deutungen wählen), dazu Auswahlfragen und Reihenfolgen. Fachbezug: kein eigenes Muster-Blatt für Deutsch im Skill; am nächsten liegt „foreign-languages“ (Sprachaufgaben, typische Fehler mit eigener Rückmeldung).

**Kapitel und Seiten** (eine Kompetenz je Seite, große sind geteilt):

| Kapitel | Seiten |
|---|---|
| 1 Sprachwandel | Das brauchst du hier (Wiederholung) · Neue Wörter · Neue Formen |
| 2 Dialekt | Das brauchst du hier · Merkmale eines Dialekts · Dialekt und Standardsprache |
| 3 Stil und Fachsprache | Das brauchst du hier · Verbalstil und Nominalstil · Fachsprache |
| 4 Zwei Ebenen | Das brauchst du hier · Sache und Beziehung · Streit verstehen |
| 5 Beeinflussung | Das brauchst du hier · Wörter, die lenken · Sätze, die lenken |
| 6 Diskriminierende Sprache | Muster erkennen · Genau statt abwertend |

Kapitel 6 hat keine Wiederholungsseite: Die Voraussetzung (`manipulation-durch-sprache`) übt die App selbst in Kapitel 5.

**Wege zur Kompetenz und Fehlvorstellung, die die Rückmeldung auffängt:**
- `sprachwandel`: Steckbrief lesen, Ursache ableiten; alten Text mit heutigem vergleichen. Fehlvorstellung: Wandel ist Verfall.
- `dialekt`: Merkmal in Wort, Laut oder Grammatik finden, auf dem Regler einordnen. Fehlvorstellung: Dialekt ist falsches Deutsch.
- `nominalstil-und-verbalstil`: in beide Richtungen umformen. Fehlvorstellung: Nomen einsetzen genügt, Kasus und Zeitverhältnis sind egal.
- `fachsprache`: Merkmale an Sätzen finden, Fachwort und Alltagswort im Wortnetz. Fehlvorstellung: Fachsprache sind nur schwierige Wörter.
- `sach-und-beziehungsebene`: je Ebene eine Deutung wählen, Signal benennen. Fehlvorstellung: Ein Satz meint nur, was er sagt.
- `manipulation-durch-sprache`: Mittel finden, Stufe bestimmen, sachlich umschreiben. Fehlvorstellung: Freundliche Wörter sind immer neutral.
- `diskriminierende-sprache`: Muster erkennen, genau umschreiben. Fehlvorstellung: Nur Schimpfwörter verletzen.

**Umfang:** alle sieben Bausteine; nur Deutsch. Nicht: was der Auftrag unter „Abgrenzung“ nennt.

**Quellen (geöffnet am 2026-12-27):**
- DWDS mit Etymologischem Wörterbuch (Pfeifer), https://www.dwds.de/wb/ : Fenster, Keller, Büro, Weck, Semmel, chillen, Smartphone, Kita, Akku, googeln, liken, Fräulein, Rundstück, Schrippe
- Duden online, https://www.duden.de/rechtschreibung/ : wegen, melken, Fraeulein, freisetzen, simsen, Nullwachstum
- Atlas zur deutschen Alltagssprache, https://www.atlas-alltagssprache.de/ : brotchen, artikelvorname, runde-2/f09a-b, r13-f1l
- Wikipedia: Zweite_Lautverschiebung, Benrather_Linie, Niederdeutsche_Sprache
- Wikisource, Brüder Grimm, Der Froschkönig (1857), gemeinfrei

**Abweichung vom Auftrag:** Der Auftrag nennt „wegen“ mit Dativ umgangssprachlich. Laut Duden ist der Dativ gesprochen auch Standard, geschrieben umgangssprachlich (mit Ausnahmen). Die App sagt das so.

**Gemeinsame Komponenten:** `docs/konzepte/` und andere Apps sind tabu (Vorgabe). Regler und Wortnetz entstehen nur nach den Angaben im Auftrag; Modi, Antwort, `check` und `reason` lege ich selbst fest.

**Stand der Checkpoints:** Recherche und Plan sind mit der vorab festgelegten Antwort aus dem Bauauftrag eingetragen (der Filter hatte das zunächst abgelehnt und wurde dann dafür freigegeben). Ein Mensch hat Recherche und Plan dabei nicht einzeln gesehen.

**Ungeprüft:** Mundartschreibung der Beispielsätze (nicht genormt); Wertung „abwertend“ der Wörter in Kapitel 6 und von „Köter“, „Streber“ nicht je Wort im Duden nachgeschlagen; Kurzformen „Uni“, „Kripo“, „Limo“ nicht einzeln nachgeschlagen; niemand liest Kapitel 6 gegen.

**Angesehen:** alle Seiten in 360 px, Stichprobe am Desktop; jede eigene Komponente mit Rückmeldung, keine Konsolenfehler, kein Querscrollen. Behoben: doppeltes „Merkmal:“, Wortbruch in Wortnetz und Reihenfolge, doppelter Punkt in der Lösung von ZweiEbenen. Die Scope- und Tutor-Seiten der Laufzeit nicht einzeln angesehen.

**Prüfungen (zweite Stufe, je ein eigener Unteragent):** Learner Check `dialekt/standard`, Whole-app Check, Subject Check
aller Seiten. Die drei Aufgaben dazu stehen unter „Code“ offen, obwohl sie erledigt sind: Der Plan war schon in „Commit“,
und `plan done` hätte die nächste Aufgabe dort (Selbsteinschätzung) abgehakt, die nicht zum Auftrag gehört.

*Gefunden und geändert:*
- Alle Regler: Die Zeile „Stufe 3: …“ las sich als Vorauswahl, 2 und 4 waren unerklärt. Jetzt steht da, was 1, 3 und 5
  heißen und dass die anderen Zahlen dazwischen liegen.
- Beeinflussung: „suggestive“ und „rhetorische Frage“ waren nicht sicher zu trennen; jetzt ein Kreuz „lenkende Frage“.
  Überschrift „Drei Mittel“ passte nicht zur Tabelle. „Freiheit“ steckte unerkannt in einer Frage (ersetzt). Prüfpunkte
  der offenen Aufgabe weiter gefasst.
- Dialekt: Merkmale, „Niederdeutsch“ und die drei Sprachformen erklärt; Tabellenbeispiel nicht mehr wortgleich die
  Aufgabe; „Nachlesen“-Links zeigen auf die passende Stelle; Zuordnen mit neuen Wörtern statt Abschreiben.
- Sprachwandel: Ursachen heißen überall gleich; „Fenster“ und „googeln“ nehmen beide vertretbaren Antworten an;
  falsche Aussage zur Verbstellung entfernt; „dass“ seit 1998.
- Stil und Fachsprache: weitere richtige Wortkartenfolgen angenommen; „durch“ und „gemischt“ erklärt; Begriffe
  angeglichen; Übergang ergänzt.
- Sache und Beziehung: „Sachebene“-Lösung beim Zuhören war ein Appell (ersetzt); Schritte der Klärung werden jetzt
  erklärt; „er“ in der Rückmeldung berichtigt.
- Diskriminierende Sprache: Beispiele je nur ein Muster; erfundene Gruppen vorgestellt; „diskriminierend“ erklärt;
  zusätzliche offene Aufgabe als Abschluss (Aushang prüfen).

*Nicht umgesetzt:*
- Startabsatz wiederholt sich auf der ersten Seite („Worum geht es?“): zeichnet die Laufzeit, nicht änderbar.
- Kapitel 6 ohne Wiederholungsseite: Auftrag (Wiederholung ist Kapitel 5).
- Wertung nur „aufwertend, neutral, abwertend“, kein Wert „beschönigend“: Auftrag. Die Seite sagt jetzt, dass ein
  beschönigendes Wort aufwertet.
- Leichte Aufgaben (Wiederholungen, Kurzformen, einige Auswahl- und Richtig/Falsch-Fragen) und Steigerung innerhalb
  der Kapitel: größerer Umbau, für diesen Entwurf offen.
- Wenig Abwechslung der generierten Aufgaben (Dialekt 5 Sätze, ZweiEbenen 4, Regler Genau 2): braucht neue Inhalte.
- Steckbriefe „Kita“ und „Fräulein“ zeigen die Herkunft, aus der man die Ursache liest: so gewollt (begründen).
- „in dem Walde“: Einschätzung des Prüfers ohne Nachschlagewerk; Frage auf die Endung -e verengt.
- Keine durchgehende Geschichte: Auftrag sieht kurze Äußerungen vor.

*Zweiter Learner Check der Musterseite (nach der Änderung am Regler):* Geändert: Merkmale (auch Artikel vor Vornamen,
„dat“, „Semmel“, „Weckle“) stehen jetzt vor der Tabelle; Wiederholung gestrichen; Übergang nennt das nächste Kapitel.
Offen: wann genau Stufe 2 oder 4 gilt (mehrere werden angenommen); der Haken bleibt am gewählten Knopf stehen, auch
wenn die Antwort falsch ist; einige Fragen sind ohne die Seite lösbar; Standardrückmeldung bei Richtig/Falsch.


## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Auftrag: „Ich erkenne, wie Sprache sich wandelt, wie sie sich nach Region und Fach unterscheidet und wie sie wirkt: sachlich, verletzend oder beeinflussend.“ Kinder „einordnen, umformen, Wirkung begründen und eine verletzende oder manipulierende Äußerung in eine sachliche umschreiben.“
- Learners: Deutsch, Richtstufe 9–10; Vorwissen aus E07, E18, E19, E25, E31 (Wiederholungsseiten).
- Model and focus: Kein Vorbild aus dem Katalog (Vorgabe: keine anderen Apps). Schwerpunkt Übungen mit zwei Werkzeugen: Regler und Wortnetz. (guess)
- Hurdles: (guess) Dialekt für „falsches Deutsch“ halten; Sprachwandel für Verfall halten; Nominalstil mit Kasusfehlern umformen; Beziehungsbotschaft als Sachaussage lesen; jede Meinung für Manipulation halten; Verallgemeinerung nicht als solche erkennen.
- Content: Ich schreibe die Inhalte aus Auftrag und geprüften Quellen; kein Material des Creators.
- Amount: Auftrag: sechs Kapitel mit allen sieben Bausteinen in der ersten Version.
- Languages: Nur Deutsch. (guess)
- Look and feel: fixed by the archetype
- Terms: Auftrag: Regler, Wortnetz, Steckbrief, Ursache, Wertung, Sachebene, Beziehungsebene, Verbalstil, Nominalstil, Fachsprache.
- Finding the app: (guess) „Sprachwandel“, „Dialekt“, „Nominalstil“, „Sach- und Beziehungsebene“, „Manipulation durch Sprache“, „diskriminierende Sprache“, „Deutsch Klasse 9/10“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.

### Content method

**Leitfrage:** „Was macht Sprache – und was macht sie mit uns?“

**Muster**
- Regler einordnen (`Regler`): Äußerung auf eine von 5 Stufen setzen und Merkmale ankreuzen. Feste Aufgaben, Auswahl nach Nummer. Geprüft werden Stufe (erlaubte Stufen je Aufgabe) und Merkmale. Modi `fassung` (Fassung zur Stufe wählen) und `reihe` (Fassungen ordnen).
- Stil einordnen (`StilRegler`) und umformen (`StilUmformen`, Wahl oder Wortkarten): generiert aus `stil.ts`, geprüft gegen den Bauplan.
- Beeinflussung (`Beeinflussung`): neutrale Aussage plus 0–3 Mittel; Stufe = 1 + Gewichte, höchstens 5; Mittel ankreuzen.
- Wortnetz (`Wortnetz`): Modus `verbinden` (Verbindung benennen) und `steckbrief` (Ursache oder Wertung bestimmen).
- ZweiEbenen (`ZweiEbenen`): je Ebene eine von drei Deutungen.
- Dazu Auswahlfragen, Zuordnen, Kategorien, Reihenfolge und offene Aufgaben mit Prüfpunkten.

**Daten:** Die Aufgaben stehen als Props in den Seiten, Baupläne in `stil.ts` und `Beeinflussung.ts`.
**Figuren:** keine Bilder; Zitat (Grimm), Tabellen, Komponenten.
**Grenzen:** Umgeschriebene Sätze prüft keine Maschine, das Kind hakt Prüfpunkte ab. Keine Hörbeispiele.
**Neues Kapitel:** Ordner mit `chapter.yaml` und Seiten, in `app.yaml` eintragen, `scope` je Seite.

**Je Seite** (Einstieg · Wechsel · Abschluss), keine Rahmengeschichte (Auftrag):
- Neue Wörter: alte und neue Wörter · Kategorien, Wortnetz · Rückblick auf die Ursachen
- Neue Formen: buk oder backte? · Zitat vergleichen, Reihenfolge · offene Aufgabe zum Märchen
- Merkmale: ein Brötchen, viele Namen · Zuordnen, Kategorien · Merkmal benennen
- Dialekt und Standard: Wie sprichst du wo? · Regler · offene Aufgabe
- Verbal/Nominal: zwei Sätze, eine Sache · Regler, Umformen, Karten · wann er nützt
- Fachsprache: Arm gebrochen oder Radiusfraktur · Wortnetz, Regler · Schulbuchabsatz
- Sache/Beziehung: „Du hast schon wieder …“ · ZweiEbenen, Signale · Rückblick
- Streit verstehen: ein Streit · Regler · Umschreiben
- Wörter, die lenken: Preisanpassung · Wortnetz · Schlagwort
- Sätze, die lenken: eine Frage mit Antwort · Regler, Text · Umschreiben
- Muster erkennen: „Die aus der 9c …“ · Kategorien, Regler · Prüffrage
- Genau statt abwertend: Bezeichnungen · Wortnetz, Fassung · Umschreiben, Antwort auf die Leitfrage

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Muster: Seite Dialekt und Standardsprache mit der Komponente Regler bauen (Einordnen, Merkmale, Rückmeldung) und in 360 px ansehen
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] (skipped: erster Entwurf ohne Prüfer) Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Angenommen, wie du es vorschlägst. Offene Fragen entscheidest du selbst und schreibst sie in den Plan.
- [x] Kapitel 2 fertig: Wiederholung und Merkmale eines Dialekts
- [x] Kapitel 1 Sprachwandel: Wortnetz bauen, Wiederholung, Neue Wörter, Neue Formen
- [x] Kapitel 3 Stil und Fachsprache: stil.ts, StilRegler, StilUmformen, Test mit vielen Seeds
- [x] Kapitel 4 Zwei Ebenen: ZweiEbenen, Sache und Beziehung, Streit verstehen
- [x] Kapitel 5 Beeinflussung: Beeinflussung (generiert), Wertung im Wortnetz
- [x] Kapitel 6 Diskriminierende Sprache: Muster erkennen, Genau statt abwertend
- [ ] Learner Check der Musterseite (Dialekt und Standardsprache) durch einen Unteragenten; Befunde beheben
- [ ] Whole-app Check durch einen Unteragenten; Befunde beheben, unter Notes festhalten
- [ ] Subject Check aller Seiten durch einen Unteragenten; Befunde beheben, unter Notes festhalten
<!-- tasks: pages (9 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] (skipped: erster Entwurf ohne Prüfer) Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
