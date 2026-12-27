// Kleine Helfer mit festem Zufall: dieselbe Aufgabennummer gibt immer dieselbe Aufgabe (Muster: mulberry32).

export function zufall(seed: number): () => number {
  let state = Math.imul(seed >>> 0, 2654435761) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Eine gemischte Kopie der Liste. */
export function mischen<T>(liste: readonly T[], next: () => number): T[] {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j] as T, kopie[i] as T];
  }
  return kopie;
}

/** Der Eintrag zur Nummer: Nummer 1 ist der erste, danach geht es reihum. */
export function reihum<T>(liste: readonly T[], seed: number): T {
  return liste[(((seed - 1) % liste.length) + liste.length) % liste.length] as T;
}

/** Die Stellen 0 … n-1. */
export const stellen = (n: number): number[] => Array.from({ length: n }, (_, i) => i);

/** Ob zwei Zahlenlisten dieselben Zahlen enthalten, gleich in welcher Reihenfolge. */
export function gleicheMenge(a: readonly number[], b: readonly number[]): boolean {
  return a.length === b.length && a.every((x) => b.includes(x));
}
