import type { Locale } from "./translations";

export function intlLocale(locale: Locale): string {
  return locale === "pt-BR" ? "pt-BR" : "en-US";
}

/** API amount "1234.56" → display by locale. */
export function formatMoneyFromApi(value: string, locale: Locale): string {
  const amount = Number.parseFloat(value);
  if (Number.isNaN(amount)) return locale === "pt-BR" ? "R$ 0,00" : "0.00";

  if (locale === "pt-BR") {
    return amount.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Mask money while typing (pt-BR: cent-based BRL mask). */
export function maskMoneyInput(raw: string, locale: Locale): string {
  if (locale !== "pt-BR") return raw;

  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";

  const cents = Number.parseInt(digits, 10);
  const amount = cents / 100;

  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Display/masked money → API amount "1234.56". */
export function parseMoneyToApi(display: string, locale: Locale): string {
  if (locale === "pt-BR") {
    const digits = display.replace(/\D/g, "");
    if (!digits) return "0.00";
    const cents = Number.parseInt(digits, 10);
    return (cents / 100).toFixed(2);
  }

  const normalized = display.replace(/,/g, "").trim();
  const amount = Number.parseFloat(normalized);
  if (Number.isNaN(amount)) return "0.00";
  return amount.toFixed(2);
}

/** ISO date YYYY-MM-DD → display by locale. */
export function formatDateFromApi(iso: string, locale: Locale): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return iso;

  const date = new Date(parsed.year, parsed.month - 1, parsed.day);
  return new Intl.DateTimeFormat(intlLocale(locale), {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function parseIsoDate(iso: string): {
  year: number;
  month: number;
  day: number;
} | null {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;

  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

export function toIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function isValidIsoDate(iso: string): boolean {
  return parseIsoDate(iso) !== null;
}

export function getWeekStart(locale: Locale): 0 | 1 {
  return locale === "pt-BR" ? 1 : 0;
}

export function getWeekdayLabels(locale: Locale, weekStart: 0 | 1): string[] {
  const labels: string[] = [];
  const formatter = new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: "short",
  });

  for (let i = 0; i < 7; i++) {
    const day = (weekStart + i) % 7;
    const date = new Date(2024, 0, day === 0 ? 7 : day);
    labels.push(formatter.format(date));
  }

  return labels;
}

export function getCalendarDays(
  year: number,
  month: number,
  weekStart: 0 | 1,
): Date[] {
  const first = new Date(year, month - 1, 1);
  let offset = first.getDay() - weekStart;
  if (offset < 0) offset += 7;

  const start = new Date(year, month - 1, 1 - offset);
  const days: Date[] = [];

  for (let i = 0; i < 42; i++) {
    days.push(
      new Date(start.getFullYear(), start.getMonth(), start.getDate() + i),
    );
  }

  return days;
}

/** Mask date while typing (pt-BR: dd/MM/yyyy). */
export function maskDateInput(raw: string, locale: Locale): string {
  if (locale !== "pt-BR") return raw;

  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

/** Display date → ISO YYYY-MM-DD or null if invalid. */
export function parseDateToApi(display: string, locale: Locale): string | null {
  if (locale === "pt-BR") {
    const match = display.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!match) return null;

    const [, dd, mm, yyyy] = match;
    const day = Number.parseInt(dd, 10);
    const month = Number.parseInt(mm, 10);
    const year = Number.parseInt(yyyy, 10);

    const date = new Date(year, month - 1, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return `${yyyy}-${mm}-${dd}`;
  }

  return /^\d{4}-\d{2}-\d{2}$/.test(display) ? display : null;
}

export function isValidMoneyDisplay(display: string, locale: Locale): boolean {
  if (locale === "pt-BR") {
    const digits = display.replace(/\D/g, "");
    return digits.length > 0 && Number.parseInt(digits, 10) > 0;
  }

  return /^\d+(\.\d{1,2})?$/.test(display);
}
