"use client";

import React, { useState } from "react";
import { useTranslation } from "@jobandu/i18n";
import { Button } from "@jobandu/ui";

/**
 * Quick Apply Card — Inline application form shown inside the hero.
 * Glassmorphism design matching the original.
 */
export function QuickApplyCard() {
  const { t } = useTranslation("home");
  const { t: tc } = useTranslation("common");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: integrate form submission
    console.log("Quick apply:", formData);
  }

  return (
    <div className="bg-secondary/80 border border-primary/20 rounded-2xl p-8 backdrop-blur-xl shadow-[0_25px_50px_rgba(0,0,0,0.4),0_0_0_1px_rgba(34,197,94,0.1)] animate-float">
      <div className="text-lg font-bold text-white mb-2">
        {t("quickApplyTitle")}
      </div>
      <div className="text-xs text-white/50 mb-6">
        {t("quickApplySubtitle")}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <input
            type="text"
            name="name"
            required
            placeholder={tc("applyForm.namePlaceholder")}
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 text-sm text-white bg-white/[0.07] border border-white/15 rounded-lg outline-none placeholder:text-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div>
          <input
            type="email"
            name="email"
            required
            placeholder={tc("applyForm.emailPlaceholder")}
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 text-sm text-white bg-white/[0.07] border border-white/15 rounded-lg outline-none placeholder:text-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div>
          <input
            type="tel"
            name="phone"
            placeholder={tc("applyForm.phonePlaceholder")}
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 text-sm text-white bg-white/[0.07] border border-white/15 rounded-lg outline-none placeholder:text-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="border-2 border-dashed border-white/20 rounded-xl p-4 text-center cursor-pointer hover:border-primary transition-colors relative">
          <input
            type="file"
            name="cv"
            accept=".pdf"
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <span className="text-sm text-white/60">
            📎{" "}
            <strong className="text-primary">{tc("applyForm.cvDrag")}</strong>
          </span>
        </div>
        <Button type="submit" variant="primary" fullWidth>
          {tc("applyForm.submit")}
        </Button>
      </form>
    </div>
  );
}
