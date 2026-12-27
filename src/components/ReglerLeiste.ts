/** Der vorgelesene Name einer der fünf Stufen: mit dem Pol oder der Mitte, wo sie einen Namen hat. */
export function stufenName(stufe: number, links: string, rechts: string, mitte?: string): string {
  const ort = stufe === 1 ? links : stufe === 5 ? rechts : stufe === 3 ? mitte : undefined;
  return `Stufe ${stufe} von 5${ort ? `: ${ort}` : ""}`;
}
