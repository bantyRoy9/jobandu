"use client";

import React from "react";
import { useTranslation } from "@jobandu/i18n";
import { SectionHeader } from "@jobandu/ui";

/**
 * Why Jobandu — 4-column trust badges grid.
 */
export function WhyJobandu() {
  const { t } = useTranslation("home");
  const { t: tc } = useTranslation("common");

  const badges = [
    { icon: "📋", titleKey: "trust.t1Title", descKey: "trust.t1Desc" },
    { icon: "🛡️", titleKey: "trust.t2Title", descKey: "trust.t2Desc" },
    { icon: "🕐", titleKey: "trust.t3Title", descKey: "trust.t3Desc" },
    { icon: "💚", titleKey: "trust.t4Title", descKey: "trust.t4Desc" },
  ];

  return (
    <section className="py-16 md:py-20">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6">
        <SectionHeader
          label={t("whyLabel")}
          title={t("whyTitle")}
          subtitle={t("whySubtitle")}
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-3 p-6 rounded-xl text-center"
            >
              <div className="w-14 h-14 bg-primary-glow rounded-xl flex items-center justify-center text-[26px]">
                {badge.icon}
              </div>
              <h3 className="text-base font-bold font-display text-text-primary">
                {tc(badge.titleKey)}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {tc(badge.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
