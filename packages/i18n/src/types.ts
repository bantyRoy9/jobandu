export type Locale = "en" | "de" | "dk";

export type TranslationMap = Record<string, string | Record<string, string>>;

export const SUPPORTED_LOCALES: Locale[] = ["en", "de", "dk"];
export const DEFAULT_LOCALE: Locale = "en";
