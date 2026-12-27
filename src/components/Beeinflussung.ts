// Informieren – beeinflussen, generiert: eine neutrale Aussage und null bis drei Mittel der Beeinflussung. Jedes Mittel
// hat ein Gewicht; die Stufe ist 1 plus die Gewichte, höchstens 5.
import { gleicheMenge, mischen, zufall } from "./Zufall.ts";

export type Mittel = "schlagwort" | "beschoenigend" | "verallgemeinerung" | "suggestiv" | "rhetorisch";

export const MITTEL: { id: Mittel; name: string; gewicht: number; frage: string }[] = [
  {
    id: "schlagwort",
    name: "Schlagwort",
    gewicht: 1,
    frage: "Wird ein Grund genannt, oder klingt es nur gut oder schlecht?",
  },
  { id: "beschoenigend", name: "beschönigendes Wort", gewicht: 1, frage: "Welches Wort wäre nüchtern?" },
  { id: "verallgemeinerung", name: "Verallgemeinerung", gewicht: 1, frage: "Wurden wirklich alle gefragt?" },
  {
    id: "suggestiv",
    name: "suggestive Frage",
    gewicht: 2,
    frage: "Kannst du hier ohne schlechtes Gefühl anders antworten?",
  },
  { id: "rhetorisch", name: "rhetorische Frage", gewicht: 2, frage: "Erwartet die Frage überhaupt eine Antwort?" },
];

export interface Thema {
  neutral: string;
  beschoenigend?: string;
  schlagwort: string;
  verallgemeinerung: string;
  suggestiv: string;
  rhetorisch: string;
}

export const THEMEN: Thema[] = [
  {
    neutral: "Der Eintritt ins Freibad kostet ab Mai einen Euro mehr.",
    beschoenigend: "Der Eintritt ins Freibad wird ab Mai um einen Euro angepasst.",
    schlagwort: "Abzocke!",
    verallgemeinerung: "Jeder weiß:",
    suggestiv: "Wollen Sie sich das wirklich gefallen lassen?",
    rhetorisch: "Wer soll das noch bezahlen?",
  },
  {
    neutral: "In der Mensa gibt es ab Montag freitags kein Fleisch.",
    beschoenigend: "Die Mensa optimiert ab Montag den Speiseplan am Freitag.",
    schlagwort: "Bevormundung!",
    verallgemeinerung: "Alle Eltern sind sich einig:",
    suggestiv: "Oder finden Sie es etwa gut, dass man Kindern das Essen vorschreibt?",
    rhetorisch: "Wo bleibt da die Freiheit?",
  },
  {
    neutral: "Ab Februar bleiben Handys in den Pausen ausgeschaltet.",
    beschoenigend: "Ab Februar gibt es in den Pausen eine digitale Auszeit.",
    schlagwort: "Zukunft sichern!",
    verallgemeinerung: "Jeder weiß:",
    suggestiv: "Sie wollen doch auch, dass Kinder wieder miteinander reden, oder?",
    rhetorisch: "Wer kann da noch Nein sagen?",
  },
  {
    neutral: "Die Stadt baut in der Schulstraße einen Radweg und streicht dafür zwölf Parkplätze.",
    beschoenigend: "Die Stadt baut in der Schulstraße einen Radweg und ordnet den Parkraum neu.",
    schlagwort: "Chaos!",
    verallgemeinerung: "Niemand will das:",
    suggestiv: "Wollen Sie wirklich, dass Ihre Straße im Stau versinkt?",
    rhetorisch: "Wo sollen wir denn noch parken?",
  },
  {
    neutral: "Für Goldfische gibt es jetzt Sonnenbrillen zu kaufen.",
    schlagwort: "Tierwohl!",
    verallgemeinerung: "Alle Fischfreunde wissen:",
    suggestiv: "Wollen Sie wirklich, dass Ihre Goldfische weiter ohne Sonnenbrille leben?",
    rhetorisch: "Wer denkt an die armen Fischaugen?",
  },
];

/** Alle Zusammenstellungen: höchstens drei Mittel, höchstens eine Frage, nicht zugleich Schlagwort und Beschönigung. */
export function kombinationen(thema: Thema): Mittel[][] {
  const moeglich = MITTEL.map((m) => m.id).filter((id) => id !== "beschoenigend" || thema.beschoenigend);
  let alle: Mittel[][] = [[]];
  for (const id of moeglich) alle = [...alle, ...alle.map((k) => [...k, id])];
  return alle.filter(
    (k) =>
      k.length <= 3 &&
      !(k.includes("suggestiv") && k.includes("rhetorisch")) &&
      !(k.includes("schlagwort") && k.includes("beschoenigend")),
  );
}

export const stufeVon = (mittel: readonly Mittel[]) =>
  Math.min(5, 1 + mittel.reduce((summe, id) => summe + (MITTEL.find((m) => m.id === id)?.gewicht ?? 0), 0));

export function aeusserung(thema: Thema, mittel: readonly Mittel[]): string {
  const hat = (id: Mittel) => mittel.includes(id);
  return [
    hat("schlagwort") ? thema.schlagwort : "",
    hat("verallgemeinerung") ? thema.verallgemeinerung : "",
    hat("beschoenigend") ? (thema.beschoenigend ?? thema.neutral) : thema.neutral,
    hat("suggestiv") ? thema.suggestiv : "",
    hat("rhetorisch") ? thema.rhetorisch : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export interface Task {
  satz: string;
  mittel: Mittel[];
  stufe: number;
}

export interface Antwort {
  stufe?: number | undefined;
  mittel?: string[] | undefined;
}

export interface Props {
  /** @verbatim */
  art?: string;
}

export function generate(seed: number, _props?: Props): Task {
  const next = zufall(seed);
  const thema = THEMEN[(seed - 1) % THEMEN.length]!;
  // erst die Zahl der Mittel ziehen, damit null bis drei Mittel gleich oft vorkommen
  const anzahl = Math.floor(next() * 4);
  const passend = kombinationen(thema).filter((k) => k.length === anzahl);
  const mittel = mischen(passend, next)[0] ?? [];
  return { satz: aeusserung(thema, mittel), mittel, stufe: stufeVon(mittel) };
}

/** „keines“ ist das Kreuz für eine Äußerung ohne Mittel. */
const erwartet = (task: Task): string[] => (task.mittel.length ? task.mittel : ["keines"]);

const alsZahl = (ids: readonly string[]) => ids.map((id) => ["keines", ...MITTEL.map((m) => m.id)].indexOf(id));

export function check(task: Task, answer: Antwort): boolean {
  return answer.stufe === task.stufe && gleicheMenge(alsZahl(answer.mittel ?? []), alsZahl(erwartet(task)));
}

export function solution(task: Task): Antwort {
  return { stufe: task.stufe, mittel: erwartet(task) };
}

export function wrong(task: Task): Antwort {
  return { stufe: (task.stufe % 5) + 1, mittel: erwartet(task) };
}

export function reason(task: Task, answer: Antwort, _props?: Props, _lang?: string): string | undefined {
  const gewaehlt = answer.mittel ?? [];
  const falsch = MITTEL.filter((m) => gewaehlt.includes(m.id) !== task.mittel.includes(m.id));
  const teile = falsch.slice(0, 2).map((m) => `${m.name}? Frag dich: ${m.frage}`);
  if (answer.stufe !== task.stufe) {
    teile.push("Rechne die Stufe nach: Stufe 1, je Mittel eine Stufe weiter, bei einer lenkenden Frage zwei.");
  }
  return teile.join(" ");
}

export function unanswered(_props: Props, _lang: string): string {
  return "Wähle eine Stufe und kreuze mindestens ein Feld an.";
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  return {
    task: `„${task.satz}“ Wo liegt das zwischen **informieren** (1) und **beeinflussen** (5)? Welche Mittel stecken darin (${MITTEL.map((m) => m.name).join(", ")} oder keines)?`,
    solution: `Stufe ${task.stufe}. ${task.mittel.length ? task.mittel.map((id) => MITTEL.find((m) => m.id === id)?.name).join(", ") : "Keines der Mittel"}.`,
  };
}

export const about = {
  task: "Eine Äußerung mit null bis drei Mitteln der Beeinflussung. Das Kind setzt sie auf eine Stufe und kreuzt die Mittel an.",
  answer: "Eine Stufe von 1 bis 5 und die Mittel.",
  correct:
    "Stufe 1 ohne Mittel; jedes Mittel schiebt um eine Stufe, eine suggestive oder rhetorische Frage um zwei, höchstens bis 5.",
  mistakes: ["Die Stufe ist falsch berechnet.", "Ein Mittel ist übersehen oder zu viel angekreuzt."],
};
