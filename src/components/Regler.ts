// Die Logik des Reglers (K-13): Äußerungen liegen auf fünf Stufen zwischen zwei Polen. Drei Modi:
// einordnen (Stufe wählen und Merkmale ankreuzen), fassung (die Fassung zur verlangten Stufe wählen) und
// reihe (Fassungen von links nach rechts ordnen). Reine Funktionen; die Aufgabe folgt aus der Nummer.
import { gleicheMenge, mischen, reihum, stellen, zufall } from "./Zufall.ts";

export interface Merkmal {
  text: string;
  /** Ob die Äußerung dieses Merkmal hat. */
  da: boolean;
  /** Rückmeldung, wenn es falsch angekreuzt oder übersehen wurde. */
  warum: string;
}

export interface Fassung {
  text: string;
  stufe: number;
}

export interface Aufgabe {
  /** einordnen: die Äußerung; fassung und reihe: die Botschaft, um die es geht. */
  aeusserung: string;
  /** einordnen: die richtigen Stufen. */
  stufen?: number[];
  merkmale?: Merkmal[];
  /** fassung: die verlangte Stufe. */
  ziel?: number;
  fassungen?: Fassung[];
  /** Warum es so ist, für die Lösung. */
  erklaerung: string;
}

export interface Props {
  modus: "einordnen" | "fassung" | "reihe";
  links: string;
  rechts: string;
  mitte?: string | undefined;
  tasks: Aufgabe[];
}

export interface Task extends Aufgabe {
  modus: Props["modus"];
  links: string;
  rechts: string;
  mitte?: string | undefined;
  /** Die Reihenfolge, in der Merkmale oder Fassungen erscheinen (Stellen der Liste). */
  ordnung: number[];
}

export interface Antwort {
  stufe?: number | undefined;
  merkmale?: number[] | undefined;
  wahl?: number | undefined;
  /** reihe: die Stellen der Fassungen, die erste liegt am linken Pol. */
  reihe?: number[] | undefined;
}

export function generate(seed: number, props: Props): Task {
  const aufgabe = reihum(props.tasks, seed);
  const n = (props.modus === "einordnen" ? aufgabe.merkmale?.length : aufgabe.fassungen?.length) ?? 0;
  let ordnung = mischen(stellen(n), zufall(seed));
  // die Reihe darf nicht schon richtig dastehen
  if (props.modus === "reihe" && gleicheReihe(ordnung, rang(aufgabe))) ordnung = [...ordnung].reverse();
  return {
    ...aufgabe,
    modus: props.modus,
    links: props.links,
    rechts: props.rechts,
    mitte: props.mitte,
    ordnung,
  };
}

/** Die Stellen der Fassungen von der kleinsten Stufe zur größten. */
function rang(aufgabe: Aufgabe): number[] {
  const fassungen = aufgabe.fassungen ?? [];
  return stellen(fassungen.length).sort((a, b) => (fassungen[a]?.stufe ?? 0) - (fassungen[b]?.stufe ?? 0));
}

const gleicheReihe = (a: readonly number[], b: readonly number[]) =>
  a.length === b.length && a.every((x, i) => x === b[i]);

const richtigeMerkmale = (task: Task) => stellen(task.merkmale?.length ?? 0).filter((i) => task.merkmale?.[i]?.da);

export function check(task: Task, answer: Antwort): boolean {
  if (task.modus === "einordnen") {
    return (
      (task.stufen ?? []).includes(answer.stufe ?? 0) && gleicheMenge(answer.merkmale ?? [], richtigeMerkmale(task))
    );
  }
  if (task.modus === "fassung") return task.fassungen?.[answer.wahl ?? -1]?.stufe === task.ziel;
  return gleicheReihe(answer.reihe ?? [], rang(task));
}

export function solution(task: Task): Antwort {
  if (task.modus === "einordnen") {
    const stufen = task.stufen ?? [3];
    return { stufe: stufen[Math.floor(stufen.length / 2)], merkmale: richtigeMerkmale(task) };
  }
  if (task.modus === "fassung") {
    return { wahl: task.fassungen?.findIndex((f) => f.stufe === task.ziel) };
  }
  return { reihe: rang(task) };
}

export function wrong(task: Task): Antwort {
  if (task.modus === "einordnen") {
    const stufe = [1, 2, 3, 4, 5].find((s) => !(task.stufen ?? []).includes(s)) ?? 1;
    return { stufe, merkmale: richtigeMerkmale(task) };
  }
  if (task.modus === "fassung") {
    return { wahl: task.fassungen?.findIndex((f) => f.stufe !== task.ziel) };
  }
  return { reihe: [...rang(task)].reverse() };
}

export function reason(task: Task, answer: Antwort, _props?: Props, _lang?: string): string | undefined {
  if (task.modus === "fassung") {
    const gewaehlt = task.fassungen?.[answer.wahl ?? -1];
    if (!gewaehlt) return undefined;
    const richtung = gewaehlt.stufe < (task.ziel ?? 0) ? task.rechts : task.links;
    return `Diese Fassung liegt woanders auf dem Regler. Gesucht ist eine, die näher bei „${richtung}“ ist.`;
  }
  if (task.modus === "reihe") {
    return `Vergleiche je zwei Fassungen: Welche liegt näher bei „${task.links}“, welche näher bei „${task.rechts}“?`;
  }
  const gewaehlt = answer.merkmale ?? [];
  const richtig = richtigeMerkmale(task);
  const falsch = gewaehlt.find((i) => !richtig.includes(i)) ?? richtig.find((i) => !gewaehlt.includes(i));
  const teile: string[] = [];
  const stufen = task.stufen ?? [];
  if (answer.stufe !== undefined && !stufen.includes(answer.stufe)) {
    const richtung = answer.stufe < Math.min(...stufen) ? task.rechts : task.links;
    teile.push(`Auf dem Regler liegt die Äußerung näher bei „${richtung}“.`);
  }
  const warum = falsch === undefined ? undefined : task.merkmale?.[falsch]?.warum;
  if (warum) teile.push(warum);
  return teile.length ? teile.join(" ") : undefined;
}

export function unanswered(_props: Props, _lang: string): string {
  return "Wähle zuerst eine Antwort aus. Beim Einordnen brauchst du eine Stufe und mindestens ein Merkmal.";
}

const zitat = (text: string) => `„${text}“`;

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const liste = task.ordnung;
  if (task.modus === "einordnen") {
    return {
      task: `Wo liegt ${zitat(task.aeusserung)} zwischen **${task.links}** (Stufe 1) und **${task.rechts}** (Stufe 5)? Nenne die Merkmale: ${liste.map((i) => task.merkmale?.[i]?.text).join("; ")}.`,
      solution: `Stufe ${(task.stufen ?? []).join(" oder ")}. ${task.erklaerung}`,
    };
  }
  const texte = liste.map((i) => zitat(task.fassungen?.[i]?.text ?? "")).join(" / ");
  if (task.modus === "fassung") {
    const richtig = task.fassungen?.find((f) => f.stufe === task.ziel);
    return {
      task: `${task.aeusserung} Welche Fassung liegt auf Stufe ${task.ziel} zwischen **${task.links}** (1) und **${task.rechts}** (5)? ${texte}`,
      solution: `${zitat(richtig?.text ?? "")} ${task.erklaerung}`,
    };
  }
  return {
    task: `${task.aeusserung} Ordne von **${task.links}** nach **${task.rechts}**: ${texte}`,
    solution: `${rang(task)
      .map((i) => zitat(task.fassungen?.[i]?.text ?? ""))
      .join(" → ")} ${task.erklaerung}`,
  };
}

export const about = {
  task: "Ein Regler hat fünf Stufen zwischen zwei Polen. Das Kind ordnet eine Äußerung ein und kreuzt Merkmale an, wählt die Fassung zu einer Stufe oder ordnet Fassungen.",
  answer: "Eine Stufe von 1 bis 5 mit Merkmalen, eine Fassung oder eine Reihenfolge.",
  correct:
    "Richtig, wenn die Stufe passt und genau die vorhandenen Merkmale angekreuzt sind, oder wenn Fassung oder Reihenfolge stimmen.",
  mistakes: ["Die Äußerung liegt zu nah am falschen Pol.", "Ein Merkmal ist übersehen oder falsch angekreuzt."],
};
