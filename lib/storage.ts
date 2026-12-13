import { bank } from "./questions";
export type Summary = {
  date: number;
  ids: string[];
  totals: (number | null)[];
  skipped: number;
};
export type Data = {
  version: 1;
  en: boolean;
  dark: boolean;
  timer: number;
  favorites: string[];
  history: Summary[];
};
export const initial: Data = {
  version: 1,
  en: false,
  dark: false,
  timer: 120,
  favorites: [],
  history: [],
};
export const key = "coach.v1";
const ids = (a: string[]) =>
  Array.isArray(a) &&
  new Set(a).size === a.length &&
  a.every((id) => bank.some((q) => q.id === id));
export function parse(raw: string | null): Data {
  if (raw === null) return initial;
  try {
    const d = JSON.parse(raw);
    if (
      d.version === 1 &&
      typeof d.en === "boolean" &&
      typeof d.dark === "boolean" &&
      [0, 60, 120, 180].includes(d.timer) &&
      ids(d.favorites) &&
      Array.isArray(d.history) &&
      d.history.every(
        (s: Summary) =>
          Number.isSafeInteger(s.date) &&
          s.date > 0 &&
          s.date < 8640000000000000 &&
          ids(s.ids) &&
          s.ids.length &&
          Array.isArray(s.totals) &&
          s.totals.length === s.ids.length &&
          s.totals.every(
            (n) => n === null || (Number.isInteger(n) && n >= 0 && n <= 16),
          ) &&
          Number.isInteger(s.skipped) &&
          s.skipped >= 0 &&
          s.skipped <= s.totals.filter((n) => n === null).length,
      )
    )
      return {
        version: 1,
        en: d.en,
        dark: d.dark,
        timer: d.timer,
        favorites: d.favorites,
        history: d.history.map(({ date, ids, totals, skipped }: Summary) => ({
          date,
          ids,
          totals,
          skipped,
        })),
      };
  } catch {}
  return initial;
}
