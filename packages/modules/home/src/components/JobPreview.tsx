"use client";

import React from "react";
import { useTranslation } from "@jobandu/i18n";
import { Button } from "@jobandu/ui";

/**
 * Job Preview — Shows latest 3 job cards on the homepage.
 * Matches the original job-card CSS component design.
 */
export function JobPreview() {
  const { t } = useTranslation("home");
  const { t: tc } = useTranslation("common");

  // Static job data (shared across locales via translation system in future)
  const jobs = [
    {
      id: "forklift-driver",
      category: "Warehouse",
      title: "Forklift Driver",
      location: "Bremen, Germany",
      type: "Full-time",
      urgent: true,
      description:
        "We are looking for experienced forklift drivers for our logistics partner in Bremen.",
    },
    {
      id: "warehouse-worker",
      category: "Warehouse",
      title: "Warehouse Worker",
      location: "Hamburg, Germany",
      type: "Full-time",
      urgent: false,
      description:
        "General warehouse work including picking, packing, and inventory management.",
    },
    {
      id: "production-worker",
      category: "Production",
      title: "Production Worker",
      location: "Bremen, Germany",
      type: "Full-time",
      urgent: true,
      description:
        "Assemble and inspect products on the production line for a leading manufacturer.",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-surface-2">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6">
        {/* Header with CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-4">
              <span className="block w-5 h-0.5 bg-primary rounded-full" />
              {t("jobsLabel")}
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold font-display leading-tight mb-2 text-text-primary">
              {t("jobsTitle")}
            </h2>
            <p className="text-base text-text-secondary">
              {t("jobsSubtitle")}
            </p>
          </div>
          <Button variant="outline-dark" href="/jobs">
            {tc("common.viewAll")}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Button>
        </div>

        {/* Job Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-xl border border-border p-6 flex flex-col gap-4 transition-all duration-250 ease-out cursor-pointer hover:-translate-y-[3px] hover:shadow-xl hover:border-primary"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.1em] text-primary">
                    {job.category}
                  </div>
                  <h3 className="text-lg font-bold font-display mt-1">
                    {job.title}
                  </h3>
                </div>
                {job.urgent && (
                  <span className="px-2.5 py-0.5 bg-error/10 text-error rounded-full text-xs font-semibold">
                    {tc("common.urgent")}
                  </span>
                )}
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-3 text-sm text-text-secondary">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {job.location}
                </span>
                <span className="px-2.5 py-0.5 bg-surface-3 rounded-full text-xs font-medium text-text-secondary">
                  {job.type}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-text-secondary leading-relaxed flex-1">
                {job.description}
              </p>

              {/* Apply button */}
              <Button variant="primary" fullWidth>
                {tc("common.applyNow")}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
