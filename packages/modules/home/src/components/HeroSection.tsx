"use client";

import React from "react";
import { useTranslation } from "@jobandu/i18n";
import { Button } from "@jobandu/ui";

/**
 * Hero Section — Full-width hero with animated background, badge,
 * headline, description, CTAs, trust stats, and quick apply card.
 * Pixel-perfect match with the original HTML hero.
 */
export function HeroSection() {
  const { t } = useTranslation("home");

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Glow orbs */}
        <div className="absolute w-[600px] h-[600px] -top-[200px] -left-[100px] opacity-50 rounded-full blur-[80px] bg-[radial-gradient(circle,rgba(34,197,94,0.4),transparent_70%)] animate-glow-pulse" />
        <div className="absolute w-[400px] h-[400px] -bottom-[100px] right-[10%] opacity-40 rounded-full blur-[80px] bg-[radial-gradient(circle,rgba(59,130,246,0.3),transparent_70%)] animate-glow-pulse [animation-delay:3s]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 md:px-6 py-12 pt-[calc(72px+3rem)] grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16">
        {/* Left — Text */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/[0.12] border border-primary/30 rounded-full text-xs font-semibold text-primary tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-blink" />
            {t("heroLabel")}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-display text-white leading-[1.1] mb-6 tracking-tight">
            <span>{t("heroTitle")}</span>
            <br />
            <span className="text-primary relative">
              {t("heroHighlight")}
              <span className="absolute bottom-[-4px] left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-primary-dark rounded-full origin-left animate-line-grow" />
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-[500px]">
            {t("heroDesc")}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              {t("heroCta1")}
            </Button>
            <Button variant="secondary" size="lg" href="/jobs">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
              </svg>
              {t("heroCta2")}
            </Button>
          </div>

          {/* Trust stats */}
          <div className="flex items-center gap-4 mt-8 pt-8 border-t border-white/10">
            <TrustStat value={t("heroTrust1")} label={t("heroTrust1Label")} />
            <div className="w-px h-10 bg-white/15" />
            <TrustStat value={t("heroTrust2")} label={t("heroTrust2Label")} />
            <div className="w-px h-10 bg-white/15" />
            <TrustStat value={t("heroTrust3")} label={t("heroTrust3Label")} />
          </div>
        </div>

        {/* Right — Quick Apply Card (hidden on mobile) */}
        <div className="hidden lg:flex relative overflow-hidden rounded-[20px] items-center justify-center">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-65 rounded-[inherit]"
            style={{ backgroundImage: "url('/images/hero_warehouse.png')" }}
          />
          <div className="relative z-10 bg-black/50 backdrop-blur-lg w-full">
            <QuickApplyCard />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-50 animate-float">
        <span className="text-xs text-white tracking-[0.1em] uppercase">Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="white" strokeWidth="1.5">
          <rect x="1" y="1" width="14" height="22" rx="7" />
          <circle cx="8" cy="8" r="2" fill="white" className="animate-float" />
        </svg>
      </div>
    </section>
  );
}

function TrustStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-xl font-bold text-primary">{value}</div>
      <div className="text-xs text-white/50">{label}</div>
    </div>
  );
}

// Import within same module
import { QuickApplyCard } from "./QuickApplyCard";
