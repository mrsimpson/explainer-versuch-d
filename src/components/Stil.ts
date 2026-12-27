// Verbal- und Nominalstil (stil.ts): Wortliste mit Paaren aus Verb und Nomen (mit Genus und Genitiv) und Baupläne für
// Satzpaare mit Zeitverhältnis. Aus einem Bauplan entstehen Sätze in beiden Stilen und falsche Umformungen.

export interface Nomen {
  verb: string;
  nomen: string;
  genus: "m" | "f" | "n";
  genitiv: string;
}

export const WOERTER: Record<string, Nomen> = {
  landen: { verb: "landen", nomen: "Landung", genus: "f", genitiv: "Landung" },
  ankommen: { verb: "ankommen", nomen: "Ankunft", genus: "f", genitiv: "Ankunft" },
  entscheiden: { verb: "entscheiden", nomen: "Entscheidung", genus: "f", genitiv: "Entscheidung" },
  beginnen: { verb: "beginnen", nomen: "Beginn", genus: "m", genitiv: "Beginns" },
  erklaeren: { verb: "erklären", nomen: "Erklärung", genus: "f", genitiv: "Erklärung" },
  abbrechen: { verb: "abbrechen", nomen: "Abbruch", genus: "m", genitiv: "Abbruchs" },
};

export type Zeit = "nachdem" | "bevor" | "während";

export interface Bauplan {
  zeit: Zeit;
  wort: string;
  /** Verbalsatz: Nebensatz und Hauptsatz (Verb zuerst). */
  neben: string;
  haupt: string;
  /** Genitivattribut mit Ergänzung im Nominalstil, richtig und mit falschem Fall. */
  attribut: string;
  attributFalsch: string;
  /** Hauptsatz im Nominalstil, falls es ihn gibt. */
  hauptNominal?: string;
  /** Nebensatz mit falschem Fall und Satz mit vertauschten Rollen. */
  nebenFalsch: string;
  verdreht: string;
  /** Welches Verb zu welchem Nomen wurde und wohin das Subjekt gewandert ist. */
  wandel: string;
  /** Wortkarten beider Stile mit allen richtigen Reihenfolgen. */
  nominalTeile: string[];
  nominalFolgen: number[][];
  verbalTeile: string[];
  verbalFolgen: number[][];
}

export const BAUPLAENE: Bauplan[] = [
  {
    zeit: "nachdem",
    wort: "landen",
    neben: "Nachdem der Kühlschrank auf dem Dach gelandet war",
    haupt: "begrüßten ihn die Möwen",
    attribut: "des Kühlschranks auf dem Dach",
    attributFalsch: "der Kühlschrank auf dem Dach",
    hauptNominal: "erfolgte die Begrüßung durch die Möwen",
    nebenFalsch: "Nachdem den Kühlschrank auf dem Dach gelandet war",
    verdreht: "Nachdem die Möwen auf dem Dach gelandet waren, begrüßte sie der Kühlschrank.",
    wandel: "Aus „der Kühlschrank landet“ wird „die Landung des Kühlschranks“: Das Subjekt steht jetzt im Genitiv.",
    nominalTeile: [
      "nach der Landung",
      "des Kühlschranks",
      "auf dem Dach",
      "erfolgte",
      "die Begrüßung",
      "durch die Möwen",
    ],
    nominalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [4, 5, 3, 0, 1, 2],
      [4, 3, 0, 1, 2, 5],
      [0, 1, 2, 3, 5, 4],
    ],
    verbalTeile: ["nachdem", "der Kühlschrank", "auf dem Dach", "gelandet war", "begrüßten ihn", "die Möwen"],
    verbalFolgen: [[0, 1, 2, 3, 4, 5]],
  },
  {
    zeit: "nachdem",
    wort: "ankommen",
    neben: "Nachdem der Zug angekommen war",
    haupt: "stiegen die Fahrgäste ein",
    attribut: "des Zuges",
    attributFalsch: "dem Zug",
    hauptNominal: "erfolgte der Einstieg der Fahrgäste",
    nebenFalsch: "Nachdem den Zug angekommen war",
    verdreht: "Nachdem die Fahrgäste angekommen waren, stieg der Zug ein.",
    wandel: "Aus „der Zug kommt an“ wird „die Ankunft des Zuges“: Das Subjekt steht jetzt im Genitiv.",
    nominalTeile: ["nach der Ankunft", "des Zuges", "erfolgte", "der Einstieg", "der Fahrgäste"],
    nominalFolgen: [
      [0, 1, 2, 3, 4],
      [3, 4, 2, 0, 1],
    ],
    verbalTeile: ["nachdem", "der Zug", "angekommen war", "stiegen", "die Fahrgäste", "ein"],
    verbalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [4, 3, 5, 0, 1, 2],
    ],
  },
  {
    zeit: "bevor",
    wort: "beginnen",
    neben: "Bevor das Konzert begann",
    haupt: "prüfte die Band die Mikrofone",
    attribut: "des Konzerts",
    attributFalsch: "dem Konzert",
    hauptNominal: "erfolgte die Prüfung der Mikrofone durch die Band",
    nebenFalsch: "Bevor dem Konzert begann",
    verdreht: "Bevor die Band begann, prüfte das Konzert die Mikrofone.",
    wandel: "Aus „das Konzert beginnt“ wird „der Beginn des Konzerts“: Das Subjekt steht jetzt im Genitiv.",
    nominalTeile: ["vor dem Beginn", "des Konzerts", "erfolgte", "die Prüfung", "der Mikrofone", "durch die Band"],
    nominalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [3, 4, 5, 2, 0, 1],
      [3, 4, 2, 0, 1, 5],
      [0, 1, 2, 5, 3, 4],
    ],
    verbalTeile: ["bevor", "das Konzert", "begann", "prüfte", "die Band", "die Mikrofone"],
    verbalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [4, 3, 5, 0, 1, 2],
    ],
  },
  {
    zeit: "während",
    wort: "erklaeren",
    neben: "Während der Lehrer den Versuch erklärte",
    haupt: "machte die Klasse Notizen",
    attribut: "des Versuchs durch den Lehrer",
    attributFalsch: "den Versuch durch den Lehrer",
    nebenFalsch: "Während den Lehrer den Versuch erklärte",
    verdreht: "Während die Klasse den Versuch erklärte, machte der Lehrer Notizen.",
    wandel:
      "Aus „der Lehrer erklärt den Versuch“ wird „die Erklärung des Versuchs durch den Lehrer“: Das Objekt steht jetzt im Genitiv, das Subjekt hinter „durch“.",
    nominalTeile: ["während der Erklärung", "des Versuchs", "durch den Lehrer", "machte", "die Klasse", "Notizen"],
    nominalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [4, 3, 0, 1, 2, 5],
      [4, 3, 5, 0, 1, 2],
    ],
    verbalTeile: ["während", "der Lehrer", "den Versuch erklärte", "machte", "die Klasse", "Notizen"],
    verbalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [4, 3, 5, 0, 1, 2],
    ],
  },
  {
    zeit: "nachdem",
    wort: "entscheiden",
    neben: "Nachdem die Jury entschieden hatte",
    haupt: "jubelte das Publikum",
    attribut: "der Jury",
    attributFalsch: "die Jury",
    nebenFalsch: "Nachdem der Jury entschieden hatte",
    verdreht: "Nachdem das Publikum entschieden hatte, jubelte die Jury.",
    wandel: "Aus „die Jury entscheidet“ wird „die Entscheidung der Jury“: Das Subjekt steht jetzt im Genitiv.",
    nominalTeile: ["nach der Entscheidung", "der Jury", "jubelte", "das Publikum"],
    nominalFolgen: [
      [0, 1, 2, 3],
      [3, 2, 0, 1],
    ],
    verbalTeile: ["nachdem", "die Jury", "entschieden hatte", "jubelte", "das Publikum"],
    verbalFolgen: [
      [0, 1, 2, 3, 4],
      [4, 3, 0, 1, 2],
    ],
  },
  {
    zeit: "bevor",
    wort: "ankommen",
    neben: "Bevor die Gäste ankamen",
    haupt: "deckte Ali den Tisch",
    attribut: "der Gäste",
    attributFalsch: "die Gäste",
    nebenFalsch: "Bevor den Gästen ankamen",
    verdreht: "Bevor Ali ankam, deckten die Gäste den Tisch.",
    wandel: "Aus „die Gäste kommen an“ wird „die Ankunft der Gäste“: Das Subjekt steht jetzt im Genitiv.",
    nominalTeile: ["vor der Ankunft", "der Gäste", "deckte", "Ali", "den Tisch"],
    nominalFolgen: [
      [0, 1, 2, 3, 4],
      [3, 2, 4, 0, 1],
      [3, 2, 0, 1, 4],
    ],
    verbalTeile: ["bevor", "die Gäste", "ankamen", "deckte", "Ali", "den Tisch"],
    verbalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [4, 3, 5, 0, 1, 2],
    ],
  },
  {
    zeit: "nachdem",
    wort: "abbrechen",
    neben: "Nachdem der Schiedsrichter das Spiel abgebrochen hatte",
    haupt: "verließen die Fans das Stadion",
    attribut: "des Spiels durch den Schiedsrichter",
    attributFalsch: "das Spiel durch den Schiedsrichter",
    nebenFalsch: "Nachdem den Schiedsrichter das Spiel abgebrochen hatte",
    verdreht: "Nachdem die Fans das Spiel abgebrochen hatten, verließ der Schiedsrichter das Stadion.",
    wandel:
      "Aus „der Schiedsrichter bricht das Spiel ab“ wird „der Abbruch des Spiels durch den Schiedsrichter“: Das Objekt steht jetzt im Genitiv, das Subjekt hinter „durch“.",
    nominalTeile: [
      "nach dem Abbruch",
      "des Spiels",
      "durch den Schiedsrichter",
      "verließen",
      "die Fans",
      "das Stadion",
    ],
    nominalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [4, 3, 5, 0, 1, 2],
      [4, 3, 0, 1, 2, 5],
    ],
    verbalTeile: [
      "nachdem",
      "der Schiedsrichter",
      "das Spiel abgebrochen hatte",
      "verließen",
      "die Fans",
      "das Stadion",
    ],
    verbalFolgen: [
      [0, 1, 2, 3, 4, 5],
      [4, 3, 5, 0, 1, 2],
    ],
  },
];

const PRAEPOSITION: Record<Zeit, string> = { nachdem: "nach", bevor: "vor", während: "während" };
const ANDERE_ZEIT: Record<Zeit, Zeit> = { nachdem: "bevor", bevor: "nachdem", während: "nachdem" };

/** Der Artikel nach der Präposition: Dativ nach „nach“ und „vor“, Genitiv nach „während“. */
function artikel(zeit: Zeit, genus: Nomen["genus"]): string {
  if (genus === "f") return "der";
  return zeit === "während" ? "des" : "dem";
}

function nominalphrase(plan: Bauplan, zeit: Zeit = plan.zeit): string {
  const wort = WOERTER[plan.wort]!;
  const form = zeit === "während" ? wort.genitiv : wort.nomen;
  return `${PRAEPOSITION[zeit]} ${artikel(zeit, wort.genus)} ${form}`;
}

const gross = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export const verbalsatz = (plan: Bauplan) => `${plan.neben}, ${plan.haupt}.`;

/** Der Satz im Nominalstil; `voll` auch mit nominalem Hauptsatz, wo es ihn gibt. */
export function nominalsatz(plan: Bauplan, voll = true): string {
  const haupt = voll && plan.hauptNominal ? plan.hauptNominal : plan.haupt;
  return `${gross(nominalphrase(plan))} ${plan.attribut} ${haupt}.`;
}

export type Fehler = "richtig" | "fall" | "genitiv" | "zeit" | "rolle";

export interface Umformung {
  text: string;
  art: Fehler;
}

/** Die richtige Umformung in den Nominalstil und drei falsche. */
export function nachNominal(plan: Bauplan): Umformung[] {
  const haupt = plan.hauptNominal ?? plan.haupt;
  const wort = WOERTER[plan.wort]!;
  const akkusativ = { m: "den", f: "die", n: "das" }[wort.genus];
  return [
    { text: nominalsatz(plan), art: "richtig" },
    { text: `${gross(PRAEPOSITION[plan.zeit])} ${akkusativ} ${wort.nomen} ${plan.attribut} ${haupt}.`, art: "fall" },
    { text: `${gross(nominalphrase(plan))} ${plan.attributFalsch} ${haupt}.`, art: "genitiv" },
    { text: `${gross(nominalphrase(plan, ANDERE_ZEIT[plan.zeit]))} ${plan.attribut} ${haupt}.`, art: "zeit" },
  ];
}

/** Die richtige Umformung in den Verbalstil und drei falsche. */
export function nachVerbal(plan: Bauplan): Umformung[] {
  const anderes = plan.neben.replace(/^\S+/, gross(ANDERE_ZEIT[plan.zeit]));
  return [
    { text: verbalsatz(plan), art: "richtig" },
    { text: `${plan.nebenFalsch}, ${plan.haupt}.`, art: "fall" },
    { text: `${anderes}, ${plan.haupt}.`, art: "zeit" },
    { text: plan.verdreht, art: "rolle" },
  ];
}
