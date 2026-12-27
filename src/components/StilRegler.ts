// Einordnen zwischen Verbalstil (1) und Nominalstil (5), generiert aus den Bauplänen in Stil.ts: derselbe Inhalt als
// Verbalsatz, gemischt oder ganz im Nominalstil.
import { BAUPLAENE, nominalsatz, verbalsatz } from "./Stil.ts";
import { gleicheMenge, reihum } from "./Zufall.ts";

export interface Task {
  satz: string;
  art: "verbal" | "gemischt" | "nominal";
  stufen: number[];
  merkmale: number[];
  wandel: string;
}

export interface Antwort {
  stufe?: number | undefined;
  merkmale?: number[] | undefined;
}

export interface Props {
  /** @verbatim */
  stil?: string;
}

export const MERKMALE = [
  "Ein Nebensatz mit eigenem Verb (nachdem, bevor, während)",
  "Die Handlung steckt in einem Nomen nach „nach“, „vor“ oder „während“",
  "„erfolgte“ und ein Nomen statt eines Verbs",
];

/** Alle Sätze: je Bauplan verbal, gemischt und, wo möglich, ganz nominal. */
const SAETZE: Task[] = BAUPLAENE.flatMap((plan) => {
  const liste: Task[] = [
    { satz: verbalsatz(plan), art: "verbal", stufen: [1, 2], merkmale: [0], wandel: plan.wandel },
    { satz: nominalsatz(plan, false), art: "gemischt", stufen: [2, 3, 4], merkmale: [1], wandel: plan.wandel },
  ];
  if (plan.hauptNominal) {
    liste.push({ satz: nominalsatz(plan), art: "nominal", stufen: [4, 5], merkmale: [1, 2], wandel: plan.wandel });
  }
  return liste;
});

/** Die Nummer springt durch die Sätze, damit nicht dreimal derselbe Inhalt folgt. */
export function generate(seed: number, _props?: Props): Task {
  return reihum(SAETZE, (((seed - 1) * 7) % SAETZE.length) + 1);
}

export function check(task: Task, answer: Antwort): boolean {
  return task.stufen.includes(answer.stufe ?? 0) && gleicheMenge(answer.merkmale ?? [], task.merkmale);
}

export function solution(task: Task): Antwort {
  return { stufe: task.art === "verbal" ? 1 : task.art === "gemischt" ? 3 : 5, merkmale: task.merkmale };
}

export function wrong(task: Task): Antwort {
  return { stufe: task.art === "verbal" ? 5 : 1, merkmale: task.merkmale };
}

export function reason(task: Task, answer: Antwort, _props?: Props, _lang?: string): string | undefined {
  const teile: string[] = [];
  if (answer.stufe !== undefined && !task.stufen.includes(answer.stufe)) {
    teile.push("Zähle: Wie viele Handlungen stehen als Verb da, wie viele als Nomen?");
  }
  if (!gleicheMenge(answer.merkmale ?? [], task.merkmale)) {
    teile.push("Prüfe jedes Merkmal am Satz: Gibt es einen Nebensatz? Gibt es „erfolgte“?");
  }
  return teile.join(" ");
}

export function unanswered(_props: Props, _lang: string): string {
  return "Wähle eine Stufe und mindestens ein Merkmal.";
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `„${task.satz}“ Wo liegt der Satz zwischen **Verbalstil** (1) und **Nominalstil** (5)? Merkmale: ${MERKMALE.join("; ")}.`,
    solution: `Stufe ${task.stufen.join(" oder ")}. ${task.merkmale.map((i) => MERKMALE[i]).join("; ")}.`,
  };
}

export const about = {
  task: "Ein Satz im Verbalstil, gemischt oder im Nominalstil. Das Kind setzt ihn auf eine Stufe und kreuzt die Merkmale an.",
  answer: "Eine Stufe von 1 bis 5 und die Merkmale.",
  correct: "Richtig, wenn die Stufe zum Stil passt und genau die vorhandenen Merkmale angekreuzt sind.",
  mistakes: ["Die Stufe passt nicht zum Stil.", "Ein Merkmal ist falsch."],
};
