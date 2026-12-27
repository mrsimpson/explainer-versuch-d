// Sach- und Beziehungsebene: eine Äußerung in einer Situation, je Ebene drei Deutungen. In den Aufgaben steht die
// richtige Deutung zuerst; angezeigt wird gemischt. Die Antwort ist je Ebene die Stelle in der Aufgabenliste.
import { mischen, reihum, stellen, zufall } from "./Zufall.ts";

export interface Aufgabe {
  situation: string;
  aeusserung: string;
  sach: string[];
  beziehung: string[];
  /** Das Signal, das die Beziehungsebene trägt. */
  signal: string;
}

export interface Props {
  tasks: Aufgabe[];
}

export interface Task extends Aufgabe {
  sachOrdnung: number[];
  beziehungOrdnung: number[];
}

export interface Antwort {
  sach?: number | undefined;
  beziehung?: number | undefined;
}

export function generate(seed: number, props: Props): Task {
  const aufgabe = reihum(props.tasks, seed);
  const next = zufall(seed);
  return {
    ...aufgabe,
    sachOrdnung: mischen(stellen(aufgabe.sach.length), next),
    beziehungOrdnung: mischen(stellen(aufgabe.beziehung.length), next),
  };
}

export const check = (_task: Task, answer: Antwort): boolean => answer.sach === 0 && answer.beziehung === 0;

export const solution = (_task: Task): Antwort => ({ sach: 0, beziehung: 0 });

export const wrong = (_task: Task): Antwort => ({ sach: 0, beziehung: 1 });

export function reason(task: Task, answer: Antwort, _props?: Props, _lang?: string): string | undefined {
  const teile: string[] = [];
  if (answer.sach !== 0) teile.push("Was sagt der Satz über die Sache? Nenne nur, was man nachprüfen kann.");
  if (answer.beziehung !== 0) {
    teile.push(`Was sagt der Satz darüber, wie die beiden zueinander stehen? Achte auf dieses Signal: ${task.signal}`);
  }
  return teile.join(" ");
}

export function unanswered(_props: Props, _lang: string): string {
  return "Wähle auf beiden Ebenen eine Deutung.";
}

/** Der Text mit genau einem Satzzeichen am Ende. */
const satz = (text = "") => (/[.!?]“?$/.test(text) ? text : `${text}.`);

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const liste = (texte: string[], ordnung: number[]) => ordnung.map((i) => texte[i]).join(" / ");
  return {
    task: `${task.situation} „${task.aeusserung}“ **Sachebene:** ${liste(task.sach, task.sachOrdnung)}. **Beziehungsebene:** ${liste(task.beziehung, task.beziehungOrdnung)}.`,
    solution: `Sachebene: ${satz(task.sach[0])} Beziehungsebene: ${satz(task.beziehung[0])} Signal: ${satz(task.signal)}`,
  };
}

export const about = {
  task: "Eine Äußerung in einer kurzen Situation. Das Kind wählt für die Sachebene und die Beziehungsebene je eine von drei Deutungen.",
  answer: "Je Ebene eine Deutung.",
  correct: "Richtig, wenn beide Deutungen zur Situation passen.",
  mistakes: ["Die Beziehungsbotschaft wird als Sache gelesen oder das Signal übersehen."],
};
