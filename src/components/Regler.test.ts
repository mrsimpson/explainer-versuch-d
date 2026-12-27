import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Regler.ts";

const einordnen: Props = {
  modus: "einordnen",
  links: "Dialekt",
  rechts: "Standardsprache",
  tasks: [
    {
      aeusserung: "I hob des ned gsehn.",
      stufen: [1, 2],
      merkmale: [
        { text: "a", da: true, warum: "A" },
        { text: "b", da: false, warum: "B" },
      ],
      erklaerung: "E",
    },
  ],
};
const reihe: Props = {
  modus: "reihe",
  links: "l",
  rechts: "r",
  tasks: [
    {
      aeusserung: "x",
      fassungen: [
        { text: "eins", stufe: 1 },
        { text: "drei", stufe: 3 },
        { text: "fünf", stufe: 5 },
      ],
      erklaerung: "E",
    },
  ],
};
const fassung: Props = { ...reihe, modus: "fassung", tasks: [{ ...reihe.tasks[0]!, ziel: 3 }] };

test("jede Stufe aus der Liste gilt, die Merkmale müssen genau passen", () => {
  const task = generate(1, einordnen);
  expect(check(task, { stufe: 1, merkmale: [0] })).toBe(true);
  expect(check(task, { stufe: 2, merkmale: [0] })).toBe(true);
  expect(check(task, { stufe: 2, merkmale: [0, 1] })).toBe(false);
  expect(check(task, { stufe: 5, merkmale: [0] })).toBe(false);
  expect(reason(task, { stufe: 5, merkmale: [0] })).toContain("Dialekt");
  expect(reason(task, { stufe: 1, merkmale: [0, 1] })).toBe("B");
  expect(reason(task, { stufe: 1, merkmale: [] })).toBe("A");
});

test("Lösung richtig, falsche Antwort falsch, über viele Nummern", () => {
  for (const props of [einordnen, reihe, fassung]) {
    for (let seed = 1; seed <= 67; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
    }
  }
});

test("die Reihe steht nie schon richtig da", () => {
  for (let seed = 1; seed <= 67; seed++) expect(generate(seed, reihe).ordnung).not.toEqual([0, 1, 2]);
});
