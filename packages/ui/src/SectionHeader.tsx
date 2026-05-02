import React from "react";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
  className?: string;
}

/**
 * Reusable section header pattern used throughout the site.
 * Includes a labeled divider, title, and optional subtitle.
 */
export function SectionHeader({
  label,
  title,
  subtitle,
  centered = false,
  dark = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-12 ${centered ? "text-center" : ""} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-4 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="block w-5 h-0.5 bg-primary rounded-full" />
        {label}
      </div>
      <h2
        className={`text-2xl md:text-3xl lg:text-4xl font-extrabold font-display leading-tight mb-4 ${
          dark ? "text-white" : "text-text-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base lg:text-lg leading-relaxed max-w-[600px] ${
            centered ? "mx-auto" : ""
          } ${dark ? "text-white/75" : "text-text-secondary"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
