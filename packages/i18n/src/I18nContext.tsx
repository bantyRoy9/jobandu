"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { Locale } from "./types";
import { DEFAULT_LOCALE } from "./types";

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
});

interface I18nProviderProps {
  initialLocale?: Locale;
  children: React.ReactNode;
}

/**
 * Provides locale context to the entire app.
 * Works in both Next.js (client component) and React Native.
 */
export function I18nProvider({
  initialLocale = DEFAULT_LOCALE,
  children,
}: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    // Persist to localStorage for web
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem("jobandu_lang", newLocale);
    }
  }, []);

  return (
    <I18nContext.Provider value={{ locale, setLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

/** Get the current locale */
export function useLocale(): Locale {
  return useContext(I18nContext).locale;
}

/** Get the setLocale function */
export function useSetLocale(): (locale: Locale) => void {
  return useContext(I18nContext).setLocale;
}
