export interface ExperienceSpan {
  years: number;
  months: number;
  /** e.g. "4 years 1 month" */
  long: string;
  /** e.g. "4 yrs 1 mo" */
  short: string;
  /** e.g. "10 Oct 2022" */
  sinceFull: string;
  /** e.g. "Oct 2022" */
  sinceMonth: string;
}

const unit = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Full years and months between a YYYY-MM-DD start date and today. */
export function experienceSince(start: string, now: Date = new Date()): ExperienceSpan {
  const [y, m, d] = start.split("-").map(Number);
  let total = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
  if (now.getDate() < d) total--; // the current month isn't complete yet
  total = Math.max(0, total);
  const years = Math.floor(total / 12);
  const months = total % 12;

  const long = [years && unit(years, "year", "years"), months && unit(months, "month", "months")]
    .filter(Boolean).join(" ") || "Just started";
  const short = [years && `${years} yr${years === 1 ? "" : "s"}`, months && `${months} mo`]
    .filter(Boolean).join(" ") || "New";
  const start0 = new Date(y, m - 1, d);
  const fmt = (o: Intl.DateTimeFormatOptions) => start0.toLocaleDateString("en-GB", o);
  return {
    years, months, long, short,
    sinceFull: fmt({ day: "numeric", month: "short", year: "numeric" }),
    sinceMonth: fmt({ month: "short", year: "numeric" }),
  };
}
