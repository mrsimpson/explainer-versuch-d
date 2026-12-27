import { expect, test } from "vite-plus/test";
import { check, generate, solution, wrong } from "./StilRegler.ts";

test("über viele Nummern: Lösung richtig, falsche Antwort falsch, alle drei Arten", () => {
  const arten = new Set<string>();
  for (let seed = 1; seed <= 200; seed++) {
    const task = generate(seed);
    arten.add(task.art);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
  expect([...arten].sort()).toEqual(["gemischt", "nominal", "verbal"]);
});
