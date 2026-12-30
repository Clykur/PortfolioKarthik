/**
 * Calendar-accurate tenure formatter.
 * Example: 2025-09-15 to 2026-12-30 => "1 year, 3 months"
 */
export function formatTenure(startIso: string, endDate: Date = new Date()): string {
  const [yearStr, monthStr, dayStr] = startIso.split("-");
  const startYear = Number(yearStr);
  const startMonth = Number(monthStr) - 1;
  const startDay = Number(dayStr || "1");

  let years = endDate.getFullYear() - startYear;
  let months = endDate.getMonth() - startMonth;

  if (endDate.getDate() < startDay) {
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (years < 0 || (years === 0 && months <= 0)) {
    return "Less than 1 month";
  }

  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  }

  return parts.join(", ");
}

