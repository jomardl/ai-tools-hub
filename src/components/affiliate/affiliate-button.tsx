"use client";

import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import { usePathname } from "next/navigation";

interface AffiliateButtonProps {
  href: string;
  toolSlug: string;
  affiliateId: string;
  label?: string;
  variant?: "primary" | "secondary" | "subtle";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AffiliateButton({
  href,
  toolSlug,
  affiliateId,
  label = "Try it Free",
  variant = "primary",
  size = "md",
  className,
}: AffiliateButtonProps) {
  const pathname = usePathname();

  function handleClick() {
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/track",
        JSON.stringify({
          toolSlug,
          affiliateId,
          page: pathname,
          timestamp: Date.now(),
        })
      );
    }
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener"
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors",
        {
          "bg-primary-600 text-white hover:bg-primary-700 shadow-sm":
            variant === "primary",
          "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700":
            variant === "secondary",
          "text-primary-600 hover:text-primary-700 underline-offset-4 hover:underline dark:text-primary-400":
            variant === "subtle",
        },
        {
          "h-8 px-3 text-sm": size === "sm",
          "h-10 px-4 text-sm": size === "md",
          "h-12 px-6 text-base": size === "lg",
        },
        className
      )}
    >
      {label}
      <ExternalLink size={size === "sm" ? 14 : 16} />
    </a>
  );
}
