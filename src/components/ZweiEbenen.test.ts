import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./ZweiEbenen.ts";

const props: Props = {
  tasks: [
    { situation: "s", aeusserung: "a", sach: ["1", "2", "3"], beziehung: ["4", "5", "6"], signal: "„schon wieder“" },
  ],
};

test("nur beide richtigen Deutungen gelten; die Rückmeldung zeigt das Signal", () => {
  for (let seed = 1; seed <= 67; seed++) {
    const task = generate(seed, props);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    expect([...task.sachOrdnung].sort((a, b) => a - b)).toEqual([0, 1, 2]);
  }
  expect(reason(generate(1, props), { sach: 0, beziehung: 2 })).toContain("schon wieder");
});
