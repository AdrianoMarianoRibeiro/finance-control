import type { Finance } from "@/domain/finance/finance.types";
import type { Locale } from "@/presentation/i18n/translations";

/** YYYY-MM from due_date (YYYY-MM-DD). */
export function getMonthKey(dueDate: string): string {
  return dueDate.slice(0, 7);
}

export function currentMonthKey(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${now.getFullYear()}-${month}`;
}

export function shiftMonthKey(monthKey: string, delta: number): string {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year, month - 1 + delta, 1);
  const nextMonth = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${nextMonth}`;
}

export function filterFinancesByMonth(
  items: Finance[],
  monthKey: string,
): Finance[] {
  return items
    .filter((item) => getMonthKey(item.due_date) === monthKey)
    .sort((a, b) => a.due_date.localeCompare(b.due_date));
}

export function formatMonthLabel(monthKey: string, locale: Locale): string {
  const [year, month] = monthKey.split("-").map(Number);
  const intlLocale = locale === "pt-BR" ? "pt-BR" : "en-US";
  return new Intl.DateTimeFormat(intlLocale, {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
}
