"use client";

import React from "react";
import { useTranslation } from "@jobandu/i18n";
import { Button } from "@jobandu/ui";
import { LangSwitcher } from "./LangSwitcher";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: Array<{ key: string; href: string }>;
}

const icons: Record<string, string> = {
  home: "🏠",
  services: "💼",
  about: "ℹ️",
  applicants: "👷",
  jobs: "📋",
  contact: "📞",
};

/**
 * Slide-in mobile navigation drawer.
 */
export function MobileDrawer({ isOpen, onClose, navLinks }: MobileDrawerProps) {
  const { t } = useTranslation("common");

  return (
    <nav
      className={`fixed top-0 right-0 bottom-0 w-[min(320px,85vw)] bg-secondary/[0.98] backdrop-blur-[24px] border-l border-white/[0.08] z-[999] pt-[calc(72px+2rem)] px-6 pb-8 flex flex-col gap-2 overflow-y-auto transition-transform duration-500 ease-out ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Nav Links */}
      <div className="flex flex-col gap-2">
        {navLinks.map((link) => (
          <a
            key={link.key}
            href={link.href}
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-4 text-base font-medium text-white/75 rounded-xl border border-transparent transition-all hover:text-white hover:bg-primary/10 hover:border-primary/20"
          >
            <span className="text-lg text-primary">
              {icons[link.key] || "•"}
            </span>
            {t(`nav.${link.key}`)}
          </a>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-white/[0.08] my-2" />

      {/* Apply CTA */}
      <Button variant="primary" fullWidth className="mt-4">
        {t("common.applyNow")}
      </Button>

      {/* Lang Switcher */}
      <div className="mt-4">
        <LangSwitcher variant="mobile" />
      </div>
    </nav>
  );
}
