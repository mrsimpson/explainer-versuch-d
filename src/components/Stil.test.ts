import { expect, test } from "vite-plus/test";
import { BAUPLAENE, nachNominal, nachVerbal, nominalsatz, verbalsatz } from "./Stil.ts";

test("die Sätze des Auftrags", () => {
  const plan = BAUPLAENE[0]!;
  expect(verbalsatz(plan)).toBe("Nachdem der Kühlschrank auf dem Dach gelandet war, begrüßten ihn die Möwen.");
  expect(nominalsatz(plan)).toBe(
    "Nach der Landung des Kühlschranks auf dem Dach erfolgte die Begrüßung durch die Möwen.",
  );
});

test("Artikel nach Genus und Präposition", () => {
  expect(nominalsatz(BAUPLAENE[2]!)).toMatch(/^Vor dem Beginn des Konzerts/);
  expect(nominalsatz(BAUPLAENE[3]!)).toMatch(/^Während der Erklärung des Versuchs/);
  expect(nominalsatz(BAUPLAENE[6]!)).toMatch(/^Nach dem Abbruch des Spiels/);
});

test("vier verschiedene Umformungen, die richtige zuerst", () => {
  for (const plan of BAUPLAENE) {
    for (const liste of [nachNominal(plan), nachVerbal(plan)]) {
      expect(new Set(liste.map((u) => u.text)).size).toBe(4);
      expect(liste[0]?.art).toBe("richtig");
    }
  }
});

test("jede Wortkartenfolge benutzt jede Karte einmal", () => {
  for (const plan of BAUPLAENE) {
    for (const [teile, folgen] of [
      [plan.nominalTeile, plan.nominalFolgen],
      [plan.verbalTeile, plan.verbalFolgen],
    ] as const) {
      for (const folge of folgen) expect([...folge].sort((a, b) => a - b)).toEqual(teile.map((_, i) => i));
    }
  }
});

test("die erste Folge der Wortkarten ergibt den Satz", () => {
  const ohne = (s: string) => s.toLowerCase().replace(/[.,]/g, "");
  for (const plan of BAUPLAENE) {
    expect(ohne(plan.nominalFolgen[0]!.map((i) => plan.nominalTeile[i]).join(" "))).toBe(ohne(nominalsatz(plan)));
    expect(ohne(plan.verbalFolgen[0]!.map((i) => plan.verbalTeile[i]).join(" "))).toBe(ohne(verbalsatz(plan)));
  }
});
