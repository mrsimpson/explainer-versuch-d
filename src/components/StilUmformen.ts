// Umformen zwischen Verbal- und Nominalstil, generiert aus den Bauplänen in Stil.ts. modus wahl: eine von vier
// Umformungen; modus karten: die Wortkarten der Umformung ordnen. Die Nummer bestimmt Bauplan und Richtung.
import { BAUPLAENE, nachNominal, nachVerbal, nominalsatz, verbalsatz, type Fehler } from "./Stil.ts";
import { mischen, reihum, stellen, zufall } from "./Zufall.ts";

export interface Props {
  modus: "wahl" | "karten";
}

export interface Task {
  modus: Props["modus"];
  richtung: "nominal" | "verbal";
  plan: number;
  gegeben: string;
  wandel: string;
  /** wahl: die vier Sätze in gemischter Reihenfolge und zu jedem die Art. */
  optionen: string[];
  arten: Fehler[];
  /** karten: die gemischten Karten und alle richtigen Folgen als Texte. */
  karten: string[];
  folgen: string[][];
}

export interface Antwort {
  wahl?: number | undefined;
  karten?: string[] | undefined;
}

export function generate(seed: number, props: Props): Task {
  const richtung = seed % 2 === 1 ? "nominal" : "verbal";
  const index = Math.floor((seed - 1) / 2) % BAUPLAENE.length;
  const plan = reihum(BAUPLAENE, index + 1);
  const next = zufall(seed);
  const umformungen = mischen(richtung === "nominal" ? nachNominal(plan) : nachVerbal(plan), next);
  const teile = richtung === "nominal" ? plan.nominalTeile : plan.verbalTeile;
  const folgen = (richtung === "nominal" ? plan.nominalFolgen : plan.verbalFolgen).map((f) => f.map((i) => teile[i]!));
  let karten = mischen(stellen(teile.length), next).map((i) => teile[i]!);
  if (folgen.some((f) => f.join(" ") === karten.join(" "))) karten = [...karten].reverse();
  return {
    modus: props.modus,
    richtung,
    plan: index,
    gegeben: richtung === "nominal" ? verbalsatz(plan) : nominalsatz(plan),
    wandel: plan.wandel,
    optionen: umformungen.map((u) => u.text),
    arten: umformungen.map((u) => u.art),
    karten,
    folgen,
  };
}

const gleich = (a: readonly string[], b: readonly string[]) => a.join(" ").toLowerCase() === b.join(" ").toLowerCase();

export function check(task: Task, answer: Antwort): boolean {
  if (task.modus === "wahl") return task.arten[answer.wahl ?? -1] === "richtig";
  return task.folgen.some((folge) => gleich(folge, answer.karten ?? []));
}

export function solution(task: Task): Antwort {
  return task.modus === "wahl" ? { wahl: task.arten.indexOf("richtig") } : { karten: task.folgen[0] };
}

export function wrong(task: Task): Antwort {
  if (task.modus === "wahl") return { wahl: task.arten.findIndex((a) => a !== "richtig") };
  return { karten: [...task.folgen[0]!].reverse() };
}

const MELDUNG: Record<Fehler, string> = {
  richtig: "",
  fall: "Prüfe den Fall: Nach „nach“ und „vor“ steht der Dativ, nach „während“ der Genitiv. Das Subjekt eines Nebensatzes steht im Nominativ.",
  genitiv: "Prüfe die Wörter hinter dem Nomen: Sie brauchen den Genitiv.",
  zeit: "Die Reihenfolge der Ereignisse hat sich geändert. Was geschah zuerst, was gleichzeitig?",
  rolle: "Hier tut jemand anderes etwas. Frag: Wer macht was?",
};

export function reason(task: Task, answer: Antwort, _props?: Props, _lang?: string): string | undefined {
  const art = task.modus === "wahl" ? task.arten[answer.wahl ?? -1] : undefined;
  const fehler = art ? MELDUNG[art] : "Prüfe, welche Karten zusammengehören und was zuerst geschieht.";
  return `${fehler} ${task.wandel}`;
}

export function unanswered(props: Props, _lang: string): string {
  return props.modus === "wahl" ? "Wähle zuerst einen Satz aus." : "Tippe zuerst alle Wortkarten an.";
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const ziel = task.richtung === "nominal" ? "Nominalstil" : "Verbalstil";
  const wahl = task.modus === "wahl" ? task.optionen.join(" / ") : task.karten.join(" | ");
  return {
    task: `„${task.gegeben}“ Forme in den **${ziel}** um: ${wahl}`,
    solution: `${task.optionen[task.arten.indexOf("richtig")]} ${task.wandel}`,
  };
}

export const about = {
  task: "Ein Satz steht in einem Stil (Verbal- oder Nominalstil). Das Kind wählt die passende Umformung oder ordnet ihre Wortkarten.",
  answer: "Eine von vier Umformungen oder die Wortkarten in Reihenfolge.",
  correct: "Richtig ist die Umformung mit gleichem Sinn und richtigem Fall.",
  mistakes: ["Falscher Fall nach der Präposition oder beim Genitiv.", "Zeitverhältnis oder Rollen vertauscht."],
};
