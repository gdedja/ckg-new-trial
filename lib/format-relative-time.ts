/** Formats an ISO timestamp relative to `now` for queue “Opened” column. */
export function formatRelativeTime(iso: string, now = Date.now()): string {
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const diffMs = new Date(iso).getTime() - now;
  const diffSec = Math.round(diffMs / 1000);

  if (Math.abs(diffSec) < 60) {
    return rtf.format(diffSec, "second");
  }

  const diffMin = Math.round(diffSec / 60);
  if (Math.abs(diffMin) < 60) {
    return rtf.format(diffMin, "minute");
  }

  const diffHr = Math.round(diffSec / 3600);
  if (Math.abs(diffHr) < 24) {
    return rtf.format(diffHr, "hour");
  }

  const diffDay = Math.round(diffSec / 86400);
  if (Math.abs(diffDay) < 7) {
    return rtf.format(diffDay, "day");
  }

  const diffWeek = Math.round(diffSec / 604800);
  if (Math.abs(diffWeek) < 5) {
    return rtf.format(diffWeek, "week");
  }

  const diffMonth = Math.round(diffSec / 2_629_800);
  if (Math.abs(diffMonth) < 12) {
    return rtf.format(diffMonth, "month");
  }

  const diffYear = Math.round(diffSec / 31_557_600);
  return rtf.format(diffYear, "year");
}
