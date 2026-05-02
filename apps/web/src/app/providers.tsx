"use client";

import React from "react";
import { I18nProvider } from "@jobandu/i18n";

/**
 * Client-side providers wrapper.
 * I18nProvider must be a client component since it uses React state.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <I18nProvider initialLocale="en">{children}</I18nProvider>;
}
