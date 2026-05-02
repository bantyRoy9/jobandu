"use client";

import React from "react";
import { useTranslation } from "@jobandu/i18n";
import { Logo } from "@jobandu/ui";

/**
 * Footer — 4-column grid with brand, quick links, company, contact.
 * Matches the original footer CSS exactly.
 */
export function Footer() {
  const { t } = useTranslation("footer");
  const { t: tc } = useTranslation("common");

  return (
    <footer className="bg-secondary text-white/70 pt-20 pb-8">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-6 lg:gap-12 pb-16 border-b border-white/[0.08] mb-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="/" className="w-fit">
              <Logo />
            </a>
            <p className="text-sm leading-relaxed text-white/55 max-w-[280px]">
              {t("desc")}
            </p>
            <div className="flex gap-3 mt-2">
              <a
                href="#"
                className="w-[38px] h-[38px] rounded-lg border border-white/[0.12] flex items-center justify-center text-white/60 transition-all hover:bg-primary hover:border-primary hover:text-white hover:-translate-y-0.5"
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-[38px] h-[38px] rounded-lg border border-white/[0.12] flex items-center justify-center text-white/60 transition-all hover:bg-primary hover:border-primary hover:text-white hover:-translate-y-0.5"
                aria-label="LinkedIn"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-[0.1em] mb-5">
              {t("quickLinks")}
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: tc("nav.home"), href: "/" },
                { label: tc("nav.services"), href: "/services" },
                { label: tc("nav.about"), href: "/about" },
                { label: tc("nav.applicants"), href: "/for-applicants" },
                { label: tc("nav.jobs"), href: "/jobs" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-[0.1em] mb-5">
              {t("company")}
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="/about" className="text-sm text-white/55 transition-colors hover:text-primary">
                  {tc("nav.about")}
                </a>
              </li>
              <li>
                <a href="/contact" className="text-sm text-white/55 transition-colors hover:text-primary">
                  {tc("nav.contact")}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-[0.1em] mb-5">
              {t("contact")}
            </h4>
            <div className="flex flex-col gap-3">
              <ContactItem icon="location">{tc("company.address")}</ContactItem>
              <ContactItem icon="phone">
                <a href="tel:+494212102000">{tc("company.phone")}</a>
              </ContactItem>
              <ContactItem icon="email">
                <a href="mailto:info@jobandu.de">{tc("company.email")}</a>
              </ContactItem>
              <ContactItem icon="clock">{tc("company.hours")}</ContactItem>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-white/40">{t("copyright")}</p>
          <div className="flex gap-5">
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-white/70">
              {t("privacy")}
            </a>
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-white/70">
              {t("imprint")}
            </a>
            <a href="#" className="text-xs text-white/40 transition-colors hover:text-white/70">
              {t("terms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactItem({
  icon,
  children,
}: {
  icon: string;
  children: React.ReactNode;
}) {
  const icons: Record<string, React.ReactNode> = {
    location: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    phone: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013 6.96a19.79 19.79 0 01-3.07-8.63A2 2 0 011.92 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    email: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,12 2,6" />
      </svg>
    ),
    clock: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12,6 12,12 16,14" />
      </svg>
    ),
  };

  return (
    <div className="flex items-start gap-3 text-sm text-white/55">
      <span className="w-4 h-4 text-primary flex-shrink-0 mt-0.5">
        {icons[icon]}
      </span>
      <span>{children}</span>
    </div>
  );
}
