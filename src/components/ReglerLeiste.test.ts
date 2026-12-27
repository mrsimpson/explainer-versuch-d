import { expect, test } from "vite-plus/test";
import { stufenName } from "./ReglerLeiste.ts";

test("die Pole und die Mitte stehen im Namen der Stufe", () => {
  expect(stufenName(1, "Dialekt", "Standard")).toBe("Stufe 1 von 5: Dialekt");
  expect(stufenName(3, "a", "b", "Mitte")).toBe("Stufe 3 von 5: Mitte");
  expect(stufenName(3, "a", "b")).toBe("Stufe 3 von 5");
  expect(stufenName(5, "a", "b")).toBe("Stufe 5 von 5: b");
});
