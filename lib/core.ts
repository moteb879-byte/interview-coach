export type Answer = {
  text: string;
  audio: string;
  ratings: number[];
  left: number;
};
export const answered = (a: Answer) => !!(a.text.trim() || a.audio);
export function total(a: Answer) {
  return answered(a) &&
    a.ratings.length === 4 &&
    a.ratings.every((n) => Number.isInteger(n) && n >= 0 && n <= 4)
    ? a.ratings.reduce((s, n) => s + n, 0)
    : null;
}
export function score(values: (number | null)[]) {
  const rated = values.filter((v) => v !== null);
  return rated.length
    ? Math.round((100 * rated.reduce((s, n) => s + n, 0)) / (16 * rated.length))
    : null;
}
export function remaining(left: number, start: number, now: number) {
  return Math.max(0, left - Math.max(0, now - start));
}
