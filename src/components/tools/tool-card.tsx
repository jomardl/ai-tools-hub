import Link from "next/link";
import { cn } from "@/lib/utils";
import { ReviewScore } from "./review-score";
import { Badge } from "@/components/ui/badge";
import { AffiliateButton } from "@/components/affiliate/affiliate-button";
import { formatCurrency } from "@/lib/utils";
import type { Tool } from "@/types/tool";

interface ToolCardProps {
  tool: Tool;
  affiliateHref: string;
  variant?: "default" | "compact";
  className?: string;
}

const categoryColors: Record<string, "blue" | "green" | "purple" | "orange" | "red"> = {
  writing: "blue",
  design: "purple",
  coding: "orange",
  marketing: "green",
  seo: "blue",
  email: "green",
  video: "purple",
  analytics: "orange",
  productivity: "blue",
};

export function ToolCard({
  tool,
  affiliateHref,
  variant = "default",
  className,
}: ToolCardProps) {
  const lowestPrice = tool.pricing.reduce(
    (min, p) => (p.price > 0 && p.price < min ? p.price : min),
    Infinity
  );
  const hasFreePlan = tool.pricing.some((p) => p.price === 0);

  return (
    <div
      className={cn(
        "rounded-xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-900",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Link
              href={`/tools/${tool.slug}`}
              className="text-lg font-semibold hover:text-primary-600"
            >
              {tool.name}
            </Link>
            <Badge variant={categoryColors[tool.category] || "default"}>
              {tool.category}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {tool.tagline}
          </p>
        </div>
        <ReviewScore rating={tool.rating} size="sm" />
      </div>

      {variant === "default" && (
        <>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tool.features.slice(0, 4).map((feature) => (
              <span
                key={feature}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400"
              >
                {feature}
              </span>
            ))}
            {tool.features.length > 4 && (
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800">
                +{tool.features.length - 4} more
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-slate-600 dark:text-slate-400">
              {hasFreePlan ? (
                <span>
                  Free plan available &middot; From{" "}
                  <strong>{formatCurrency(lowestPrice)}</strong>/mo
                </span>
              ) : (
                <span>
                  From <strong>{formatCurrency(lowestPrice)}</strong>/mo
                </span>
              )}
            </div>
            <AffiliateButton
              href={affiliateHref}
              toolSlug={tool.slug}
              affiliateId={tool.affiliateId}
              label={hasFreePlan ? "Try Free" : "Try it"}
              variant="primary"
              size="sm"
            />
          </div>
        </>
      )}
    </div>
  );
}
