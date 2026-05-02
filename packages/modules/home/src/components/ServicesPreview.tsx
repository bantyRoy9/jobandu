"use client";

import React from "react";
import { useTranslation } from "@jobandu/i18n";
import { SectionHeader, Button } from "@jobandu/ui";

/**
 * Services Preview — 3-card grid showing key service areas.
 * Cards have hover animations matching the original CSS.
 */
export function ServicesPreview() {
  const { t } = useTranslation("home");
  const { t: tc } = useTranslation("common");

  // const services = [
  //   { icon: t("service1Icon"), title: t("service1Title"), desc: t("service1Desc") },
  //   { icon: t("service2Icon"), title: t("service2Title"), desc: t("service2Desc") },
  //   { icon: t("service3Icon"), title: t("service3Title"), desc: t("service3Desc") },
  // ];
  const services = [
    {
      title: "Warehouse & Logistics",
      desc: "Experienced workers for warehouses and distribution centers.",
      icon: "🏭",
    },
    {
      title: "Production & Manufacturing",
      desc: "Skilled workers for assembly and production lines.",
      icon: "⚙️",
    },
    {
      title: "Transport & Driving",
      desc: "Licensed drivers ready for immediate deployment.",
      icon: "🚛",
    },
  ];
  return (
    <section className="bg-surface-2 py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="text-primary text-xs uppercase tracking-widest mb-3">
          What We Do
        </p>

        <h2 className="text-3xl font-display font-bold">
          Staffing Solutions for Every Need
        </h2>

        <p className="text-gray-500 mt-3 max-w-xl mx-auto">
          We specialize in connecting the right talent with the right employers.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {services.map((s) => (
            <div
              key={s.title}
              className="bg-white p-8 rounded-2xl border hover:shadow-xl transition"
            >
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="font-bold text-lg">{s.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{s.desc}</p>

              <button className="mt-4 border border-primary text-primary px-4 py-2 rounded-lg text-sm">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
