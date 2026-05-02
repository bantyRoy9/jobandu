"use client";

import React from "react";
import { useScrollPosition } from "@jobandu/hooks";
import { useTranslation } from "@jobandu/i18n";

/**
 * Floating action buttons (FABs) and back-to-top button.
 */
export function FloatingButtons() {
  const { t } = useTranslation("common");
  const { scrollY } = useScrollPosition(400);

  return (
    <>
      {/* FABs */}
      <div className="fixed right-5 bottom-8 z-[900] flex flex-col gap-3 items-end">
        <a
          href="/jobs"
          className="flex items-center gap-3 px-4 py-3 bg-secondary text-white rounded-full shadow-xl border border-white/10 text-sm font-semibold whitespace-nowrap transition-all duration-250 ease-spring hover:-translate-x-1 hover:bg-primary hover:shadow-green"
        >
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
            </svg>
          </div>
          <span className="hidden sm:block">{t("nav.jobs")}</span>
        </a>
        <a
          href="/contact"
          className="flex items-center gap-3 px-4 py-3 bg-secondary text-white rounded-full shadow-xl border border-white/10 text-sm font-semibold whitespace-nowrap transition-all duration-250 ease-spring hover:-translate-x-1 hover:bg-primary hover:shadow-green"
        >
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013 6.96 19.79 19.79 0 01-3.07-8.63 2 2 0 011.92 2h3a2 2 0 012 1.72 2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
          </div>
          <span className="hidden sm:block">{t("nav.contact")}</span>
        </a>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-5 bottom-32 z-[899] w-11 h-11 bg-white border border-border rounded-full flex items-center justify-center shadow-lg transition-all duration-250 ease-out hover:bg-primary hover:text-white hover:border-primary hover:-translate-y-[3px] hover:shadow-green-sm ${
          scrollY > 400
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-2.5 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}
