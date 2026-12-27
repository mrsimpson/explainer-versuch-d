import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./StilUmformen.ts";

test("über viele Nummern: Lösung richtig, falsche Antwort falsch, beide Richtungen", () => {
  for (const modus of ["wahl", "karten"] as const) {
    const richtungen = new Set<string>();
    for (let seed = 1; seed <= 200; seed++) {
      const task = generate(seed, { modus });
      richtungen.add(task.richtung);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
    }
    expect(richtungen.size).toBe(2);
  }
});

test("jede richtige Wortfolge gilt", () => {
  const props: Props = { modus: "karten" };
  for (let seed = 1; seed <= 20; seed++) {
    const task = generate(seed, props);
    for (const folge of task.folgen) expect(check(task, { karten: folge })).toBe(true);
  }
});

test("die Rückmeldung nennt, welches Verb zu welchem Nomen wurde", () => {
  const task = generate(1, { modus: "wahl" });
  expect(reason(task, wrong(task))).toContain("Genitiv");
  expect(reason(task, wrong(task))).toContain("wird");
});
