import type { Locale, TranslationMap } from "./types";

// Static imports for all locale/feature JSON files
// Using static imports ensures tree-shaking and bundler compatibility
import enCommon from "../locales/en/common.json";
import enHome from "../locales/en/home.json";
import enFooter from "../locales/en/footer.json";
import deCommon from "../locales/de/common.json";
import deHome from "../locales/de/home.json";
import deFooter from "../locales/de/footer.json";
import dkCommon from "../locales/dk/common.json";
import dkHome from "../locales/dk/home.json";
import dkFooter from "../locales/dk/footer.json";

type Feature = "common" | "home" | "footer";

const translationRegistry: Record<Locale, Record<Feature, TranslationMap>> = {
  en: { common: enCommon, home: enHome, footer: enFooter },
  de: { common: deCommon, home: deHome, footer: deFooter },
  dk: { common: dkCommon, home: dkHome, footer: dkFooter },
};

/**
 * Load translations for a specific locale and feature.
 * Returns a flat translation map.
 */
export function loadTranslations(
  locale: Locale,
  feature: Feature
): TranslationMap {
  return translationRegistry[locale]?.[feature] ?? translationRegistry.en[feature];
}

/**
 * Deep get a value from a nested translation object using dot notation.
 * Example: getTranslation(map, "nav.home") → "Home"
 */
export function getTranslation(
  translations: TranslationMap,
  key: string
): string {
  const parts = key.split(".");
  let current: unknown = translations;

  for (const part of parts) {
    if (current == null || typeof current !== "object") return key;
    current = (current as Record<string, unknown>)[part];
  }

  return typeof current === "string" ? current : key;
}
