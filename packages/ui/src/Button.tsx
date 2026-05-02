import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "outline-dark";
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
}

const variantClasses: Record<string, string> = {
  primary:
    "bg-gradient-to-br from-primary to-primary-dark text-white shadow-green-sm hover:shadow-green hover:-translate-y-0.5",
  secondary:
    "bg-transparent text-white border-white/25 hover:bg-white/[0.08] hover:border-white/50",
  ghost:
    "bg-transparent text-primary border-primary hover:bg-primary-glow",
  "outline-dark":
    "bg-transparent text-text-primary border-border hover:bg-surface-3 hover:border-text-secondary",
};

const sizeClasses: Record<string, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
  xl: "px-10 py-5 text-lg rounded-xl",
};

/**
 * Unified button component matching the original CSS design system.
 * Supports link mode via `href` prop.
 */
export function Button({
  children,
  onClick,
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  loading = false,
  className = "",
  type = "button",
}: ButtonProps) {
  const baseClasses = `
    inline-flex items-center justify-center gap-2
    font-semibold rounded-lg border-2 border-transparent
    transition-all duration-250 ease-out
    cursor-pointer whitespace-nowrap tracking-wide
    relative overflow-hidden
    active:scale-[0.97]
    ${variantClasses[variant] || variantClasses.primary}
    ${sizeClasses[size] || sizeClasses.md}
    ${fullWidth ? "w-full" : ""}
    ${disabled || loading ? "opacity-50 pointer-events-none" : ""}
    ${className}
  `.trim();

  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={baseClasses}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
