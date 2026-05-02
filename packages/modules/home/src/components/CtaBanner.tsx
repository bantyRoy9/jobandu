"use client";

import React from "react";
import { useTranslation } from "@jobandu/i18n";

/**
 * CTA Banner — "Need Staff Urgently?" section with green gradient
 * and action buttons.
 */
export function CtaBanner() {
  const { t } = useTranslation("home");
  const { t: tc } = useTranslation("common");

  return (
    <section className="py-8 md:py-12 bg-surface-2">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="bg-gradient-to-br from-primary to-primary-dark p-8 md:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          {/* Decorative circle */}
          <div className="absolute -top-1/2 -right-[10%] w-[400px] h-[400px] bg-white/10 rounded-full" />

          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-black font-display text-white mb-2">
              {t("ctaTitle")}
            </h2>
            <p className="text-lg text-white/85">
              {t("ctaDesc")}
            </p>
            <div className="text-3xl md:text-4xl font-black text-white tracking-tight mt-1">
              {tc("company.phone")}
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-3 items-center md:items-end w-full md:w-auto">
            <a
              href="tel:+494212102000"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-lg bg-white/15 border-2 border-white/40 text-white transition-all hover:bg-white/25 w-full md:w-auto"
            >
              📞 {t("ctaBtn")}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-lg bg-black/20 border-2 border-white/20 text-white transition-all hover:bg-black/30 w-full md:w-auto"
            >
              ✉️ {t("ctaBtn2")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
