import { useCallback, useMemo } from "react";
import { useLocale } from "./I18nContext";
import { loadTranslations, getTranslation } from "./loader";
import type { TranslationMap } from "./types";

type Feature = "common" | "home" | "footer";

/**
 * Hook to access translations for a specific feature.
 *
 * @param feature - The feature namespace (e.g., "home", "common", "footer")
 * @returns An object with `t(key)` function and current `locale`
 *
 * @example
 * ```tsx
 * const { t } = useTranslation("home");
 * return <h1>{t("heroTitle")}</h1>;
 * ```
 */
export function useTranslation(feature: Feature) {
  const locale = useLocale();

  const featureTranslations = useMemo(
    () => loadTranslations(locale, feature),
    [locale, feature]
  );

  const commonTranslations = useMemo(
    () => (feature !== "common" ? loadTranslations(locale, "common") : null),
    [locale, feature]
  );

  const t = useCallback(
    (key: string): string => {
      // First try the feature-specific translations
      const featureResult = getTranslation(featureTranslations, key);
      if (featureResult !== key) return featureResult;

      // Fallback to common translations
      if (commonTranslations) {
        const commonResult = getTranslation(commonTranslations, key);
        if (commonResult !== key) return commonResult;
      }

      return key;
    },
    [featureTranslations, commonTranslations]
  );

  return { t, locale } as const;
}
