// Die Logik des Wortnetzes (K-14): ein Kernwort, um es herum Wörter mit benannten Verbindungen. Zwei Modi:
// verbinden (jede Verbindung benennen, mit Probe) und steckbrief (Ursache eines Wandels oder Wertung bestimmen).
import { mischen, reihum, stellen, zufall } from "./Zufall.ts";

export const VERBINDUNGEN = ["Synonym", "Gegenwort", "Oberbegriff", "Unterbegriff", "Wortfamilie", "keine davon"];
export const URSACHEN = [
  "Sprachkontakt",
  "neue Sache oder Technik",
  "Sprachökonomie",
  "digitale Kommunikation",
  "Wandel der Norm",
];
export const WERTUNGEN = ["aufwertend", "neutral", "abwertend"];

export interface Kante {
  wort: string;
  /** Die richtigen Verbindungen; im Steckbrief steht die erste am Wort. */
  verbindung: string[];
}

export interface Station {
  wann: string;
  was: string;
}

export interface Aufgabe {
  kern: string;
  netz: Kante[];
  /** steckbrief: welches Feld gefragt ist. */
  feld?: "ursache" | "wertung";
  zeit?: Station[];
  /** steckbrief: die richtigen Werte. */
  loesung?: string[];
  /** steckbrief: die Rückmeldung bei falscher Antwort, bei der Wertung mit dem Synonym anderer Wertung. */
  hinweis?: string;
  erklaerung: string;
}

export interface Props {
  modus: "verbinden" | "steckbrief";
  tasks: Aufgabe[];
}

export interface Task extends Aufgabe {
  modus: Props["modus"];
  ordnung: number[];
}

export interface Antwort {
  verbindungen?: string[] | undefined;
  wahl?: string | undefined;
}

export function generate(seed: number, props: Props): Task {
  const aufgabe = reihum(props.tasks, seed);
  return { ...aufgabe, modus: props.modus, ordnung: mischen(stellen(aufgabe.netz.length), zufall(seed)) };
}

export const auswahl = (feld: "ursache" | "wertung" | undefined) => (feld === "wertung" ? WERTUNGEN : URSACHEN);

const passt = (kante: Kante, wahl: string | undefined) => wahl !== undefined && kante.verbindung.includes(wahl);

export function check(task: Task, answer: Antwort): boolean {
  if (task.modus === "verbinden") {
    return task.netz.every((kante, i) => passt(kante, answer.verbindungen?.[i]));
  }
  return (task.loesung ?? []).includes(answer.wahl ?? "");
}

export function solution(task: Task): Antwort {
  if (task.modus === "verbinden") return { verbindungen: task.netz.map((k) => k.verbindung[0] ?? "") };
  return { wahl: task.loesung?.[0] };
}

export function wrong(task: Task): Antwort {
  if (task.modus === "verbinden") {
    return {
      verbindungen: task.netz.map((k) => VERBINDUNGEN.find((v) => !k.verbindung.includes(v)) ?? "keine davon"),
    };
  }
  return { wahl: auswahl(task.feld).find((w) => !(task.loesung ?? []).includes(w)) };
}

/** Die Probe zu jeder Verbindung: die Frage, mit der man sie prüft. */
export function probe(verbindung: string, kern: string, wort: string): string {
  if (verbindung === "Synonym") {
    return `Kann „${wort}“ in einem Satz „${kern}“ ersetzen, ohne dass sich der Sinn ändert?`;
  }
  if (verbindung === "Gegenwort") return `Dreht „${wort}“ den Sinn von „${kern}“ um?`;
  if (verbindung === "Oberbegriff") return `Stimmt der Satz „${kern}: Das ist eine Art von ${wort}“?`;
  if (verbindung === "Unterbegriff") return `Stimmt der Satz „${wort}: Das ist eine Art von ${kern}“?`;
  if (verbindung === "Wortfamilie") return `Haben „${wort}“ und „${kern}“ denselben Wortstamm?`;
  return `Passt wirklich keine Verbindung zwischen „${wort}“ und „${kern}“?`;
}

export function reason(task: Task, answer: Antwort, _props?: Props, _lang?: string): string | undefined {
  if (task.modus === "steckbrief") return task.hinweis;
  const i = task.netz.findIndex((kante, n) => !passt(kante, answer.verbindungen?.[n]));
  const kante = task.netz[i];
  const wahl = answer.verbindungen?.[i];
  if (!kante || !wahl) return undefined;
  return `Prüfe „${kante.wort}“. ${probe(wahl, task.kern, kante.wort)}`;
}

export function unanswered(_props: Props, _lang: string): string {
  return "Wähle zuerst für jede Frage eine Antwort aus.";
}

const frage = (task: Task) =>
  task.feld === "wertung" ? `Wie wertet „${task.kern}“?` : `Was ist die Ursache für „${task.kern}“?`;

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const worte = task.ordnung.map((i) => task.netz[i]!);
  if (task.modus === "verbinden") {
    return {
      task: `Wortnetz um **${task.kern}**: Welche Verbindung hat jedes Wort (${VERBINDUNGEN.join(", ")})? ${worte.map((k) => k.wort).join("; ")}.`,
      solution: `${worte.map((k) => `${k.wort}: ${k.verbindung.join(" oder ")}`).join("; ")}. ${task.erklaerung}`,
    };
  }
  const netz = worte.map((k) => `${k.wort} (${k.verbindung[0]})`).join(", ");
  const zeit = (task.zeit ?? []).map((s) => `${s.wann}: ${s.was}`).join("; ");
  return {
    task: `Steckbrief **${task.kern}**. Netz: ${netz}. ${zeit} ${frage(task)}`,
    solution: `${(task.loesung ?? []).join(" oder ")}. ${task.erklaerung}`,
  };
}

export const about = {
  task: "Ein Wortnetz mit einem Kernwort. Das Kind benennt jede Verbindung oder liest den Steckbrief und bestimmt Ursache oder Wertung.",
  answer: "Je Wort eine Verbindung, oder eine Ursache oder Wertung.",
  correct: "Richtig, wenn jede Verbindung ihre Probe besteht oder die Ursache oder Wertung stimmt.",
  mistakes: ["Eine Verbindung besteht ihre Probe nicht.", "Die Ursache oder Wertung passt nicht."],
};
