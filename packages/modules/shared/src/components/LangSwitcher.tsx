"use client";

import React from "react";
import { useLocale, useSetLocale } from "@jobandu/i18n";
import type { Locale } from "@jobandu/i18n";

interface LangSwitcherProps {
  variant?: "desktop" | "mobile";
}

const locales: Locale[] = ["en", "de", "dk"];

/**
 * Language switcher — EN/DE/DK toggle buttons.
 * Desktop: compact pill style. Mobile: full-width buttons.
 */
export function LangSwitcher({ variant = "desktop" }: LangSwitcherProps) {
  const locale = useLocale();
  const setLocale = useSetLocale();

  if (variant === "mobile") {
    return (
      <div className="flex gap-2">
        {locales.map((lang) => (
          <button
            key={lang}
            onClick={() => setLocale(lang)}
            className={`flex-1 py-3 text-center text-sm font-semibold rounded-lg border transition-all uppercase tracking-wider ${
              locale === lang
                ? "bg-primary text-secondary border-primary"
                : "text-white/60 border-white/10 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            {lang.toUpperCase()}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 p-1 bg-white/[0.06] rounded-lg border border-white/10">
      {locales.map((lang) => (
        <button
          key={lang}
          onClick={() => setLocale(lang)}
          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all uppercase tracking-wide cursor-pointer ${
            locale === lang
              ? "bg-primary text-secondary"
              : "text-white/60 hover:text-white hover:bg-white/[0.08]"
          }`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
