import { expect, test } from "vite-plus/test";
import { check, generate, probe, reason, solution, wrong, type Props } from "./Wortnetz.ts";

const verbinden: Props = {
  modus: "verbinden",
  tasks: [
    {
      kern: "Preiserhöhung",
      netz: [
        { wort: "Preisanpassung", verbindung: ["Synonym"] },
        { wort: "Preissenkung", verbindung: ["Gegenwort", "keine davon"] },
      ],
      erklaerung: "E",
    },
  ],
};
const steckbrief: Props = {
  modus: "steckbrief",
  tasks: [
    { kern: "Kita", netz: [], feld: "ursache", loesung: ["Sprachökonomie"], hinweis: "H", erklaerung: "E" },
    { kern: "Köter", netz: [], feld: "wertung", loesung: ["abwertend"], hinweis: "W", erklaerung: "E" },
  ],
};

test("jede richtige Verbindung gilt; die Rückmeldung nennt die Probe", () => {
  const task = generate(1, verbinden);
  expect(check(task, { verbindungen: ["Synonym", "keine davon"] })).toBe(true);
  expect(check(task, { verbindungen: ["Gegenwort", "Gegenwort"] })).toBe(false);
  expect(reason(task, { verbindungen: ["Gegenwort", "Gegenwort"] })).toContain("Dreht „Preisanpassung“");
  expect(probe("Synonym", "a", "b")).toContain("ersetzen");
});

test("Steckbrief: Lösung richtig, falsche Antwort falsch", () => {
  for (let seed = 1; seed <= 67; seed++) {
    for (const props of [verbinden, steckbrief]) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
    }
  }
});
