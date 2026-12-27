import { expect, test } from "vite-plus/test";
import { aeusserung, check, generate, solution, stufeVon, THEMEN, wrong } from "./Beeinflussung.ts";

test("Gewichte: ohne Mittel Stufe 1, lenkende Frage zwei Stufen, höchstens 5", () => {
  expect(stufeVon([])).toBe(1);
  expect(stufeVon(["suggestiv"])).toBe(3);
  expect(stufeVon(["schlagwort", "verallgemeinerung", "rhetorisch"])).toBe(5);
  expect(aeusserung(THEMEN[4]!, ["suggestiv"])).toContain("ohne Sonnenbrille");
});

test("über viele Nummern: Lösung richtig, falsche Antwort falsch, null bis drei Mittel", () => {
  const anzahlen = new Set<number>();
  for (let seed = 1; seed <= 500; seed++) {
    const task = generate(seed);
    anzahlen.add(task.mittel.length);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
  expect([...anzahlen].sort((a, b) => a - b)).toEqual([0, 1, 2, 3]);
});
