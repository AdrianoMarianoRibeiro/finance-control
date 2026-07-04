import { en, type TranslationKey } from "./locales/en";
import { ptBR } from "./locales/pt-BR";

export type Locale = "en" | "pt-BR";

export const LOCALE_STORAGE_KEY = "finance-control-locale";

export const DEFAULT_LOCALE: Locale = "en";

export const SUPPORTED_LOCALES: Locale[] = ["en", "pt-BR"];

const catalogs: Record<Locale, Record<TranslationKey, string>> = {
  en,
  "pt-BR": ptBR,
};

export type TranslationValues = Record<string, string | number>;

export function translate(
  locale: Locale,
  key: TranslationKey,
  values?: TranslationValues,
): string {
  const template = catalogs[locale][key] ?? catalogs.en[key] ?? key;

  if (!values) return template;

  return template.replace(/\{\{(\w+)\}\}/g, (_, name: string) =>
    String(values[name] ?? ""),
  );
}

export function resolveInitialLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;

  const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
  if (stored === "en" || stored === "pt-BR") return stored;

  const browser = navigator.language;
  if (browser.startsWith("pt")) return "pt-BR";

  return DEFAULT_LOCALE;
}

export function localeToHtmlLang(locale: Locale): string {
  return locale === "pt-BR" ? "pt-BR" : "en";
}

export { type TranslationKey };
