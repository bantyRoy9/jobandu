import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Jobandu brand logo — the green "J" mark + "jobandu" wordmark.
 * Used in Navbar and Footer.
 */
export function Logo({ className = "", size = "md" }: LogoProps) {
  const markSizes = {
    sm: "w-8 h-8 text-base",
    md: "w-10 h-10 text-xl",
    lg: "w-12 h-12 text-2xl",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className={`${markSizes[size]} bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center font-black text-white shadow-green-sm transition-transform duration-250 ease-spring hover:scale-[1.08] hover:rotate-[-3deg] hover:shadow-green`}
      >
        J
      </div>
      <span
        className={`font-display font-bold ${textSizes[size]} text-white tracking-tight`}
      >
        job<span className="text-primary">andu</span>
      </span>
    </div>
  );
}
