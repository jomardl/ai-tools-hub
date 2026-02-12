import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { AffiliateButton } from "@/components/affiliate/affiliate-button";
import { formatCurrency } from "@/lib/utils";
import type { Tool } from "@/types/tool";

interface PricingTableProps {
  tool: Tool;
  affiliateHref: string;
  className?: string;
}

export function PricingTable({ tool, affiliateHref, className }: PricingTableProps) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {tool.pricing.map((plan) => (
        <div
          key={plan.plan}
          className={cn(
            "relative rounded-xl border p-6",
            plan.recommended
              ? "border-primary-500 shadow-md"
              : "border-slate-200 dark:border-slate-800"
          )}
        >
          {plan.recommended && (
            <span className="absolute -top-3 left-4 rounded-full bg-primary-600 px-3 py-0.5 text-xs font-medium text-white">
              Recommended
            </span>
          )}
          <h4 className="text-lg font-semibold">{plan.plan}</h4>
          <div className="mt-2">
            {plan.price === 0 ? (
              <span className="text-3xl font-bold">Free</span>
            ) : (
              <div>
                <span className="text-3xl font-bold">
                  {formatCurrency(plan.annual || plan.price)}
                </span>
                <span className="text-sm text-slate-500">/mo</span>
                {plan.annual && plan.annual < plan.price && (
                  <span className="ml-2 text-sm text-slate-400 line-through">
                    {formatCurrency(plan.price)}
                  </span>
                )}
              </div>
            )}
          </div>
          <ul className="mt-4 space-y-2">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <Check size={16} className="mt-0.5 shrink-0 text-green-600" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <AffiliateButton
              href={affiliateHref}
              toolSlug={tool.slug}
              affiliateId={tool.affiliateId}
              label={plan.price === 0 ? "Start Free" : "Get Started"}
              variant={plan.recommended ? "primary" : "secondary"}
              size="md"
              className="w-full"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
