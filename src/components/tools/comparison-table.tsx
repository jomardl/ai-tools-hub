import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import { ReviewScore } from "./review-score";
import { AffiliateButton } from "@/components/affiliate/affiliate-button";
import { formatCurrency } from "@/lib/utils";
import type { Tool } from "@/types/tool";

interface ComparisonTableProps {
  tools: Tool[];
  affiliateHrefs: Record<string, string>;
  highlightFeatures?: string[];
  className?: string;
}

export function ComparisonTable({
  tools,
  affiliateHrefs,
  className,
}: ComparisonTableProps) {
  const allFeatures = Array.from(
    new Set(tools.flatMap((t) => t.features))
  ).sort();

  const lowestPrice = (tool: Tool) => {
    const paid = tool.pricing.filter((p) => p.price > 0);
    if (paid.length === 0) return 0;
    return Math.min(...paid.map((p) => p.annual || p.price));
  };

  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b">
            <th className="p-3 text-left font-medium text-slate-500">
              Feature
            </th>
            {tools.map((tool) => (
              <th key={tool.slug} className="p-3 text-center">
                <div className="font-semibold">{tool.name}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Rating row */}
          <tr className="border-b bg-slate-50/50 dark:bg-slate-800/20">
            <td className="p-3 font-medium">Rating</td>
            {tools.map((tool) => (
              <td key={tool.slug} className="p-3 text-center">
                <div className="flex justify-center">
                  <ReviewScore rating={tool.rating} size="sm" />
                </div>
              </td>
            ))}
          </tr>

          {/* Pricing row */}
          <tr className="border-b">
            <td className="p-3 font-medium">Starting Price</td>
            {tools.map((tool) => {
              const price = lowestPrice(tool);
              const hasFree = tool.pricing.some((p) => p.price === 0);
              return (
                <td key={tool.slug} className="p-3 text-center">
                  {hasFree ? (
                    <span className="font-semibold text-green-600">Free</span>
                  ) : (
                    <span>{formatCurrency(price)}/mo</span>
                  )}
                </td>
              );
            })}
          </tr>

          {/* Feature rows */}
          {allFeatures.map((feature, i) => (
            <tr
              key={feature}
              className={cn(
                "border-b",
                i % 2 === 0 && "bg-slate-50/50 dark:bg-slate-800/20"
              )}
            >
              <td className="p-3">{feature}</td>
              {tools.map((tool) => {
                const hasFeature = tool.features.includes(feature);
                return (
                  <td key={tool.slug} className="p-3 text-center">
                    {hasFeature ? (
                      <Check
                        size={18}
                        className="mx-auto text-green-600"
                      />
                    ) : (
                      <X
                        size={18}
                        className="mx-auto text-slate-300 dark:text-slate-600"
                      />
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>

        {/* CTA row */}
        <tfoot>
          <tr>
            <td className="p-3" />
            {tools.map((tool) => (
              <td key={tool.slug} className="p-3 text-center">
                <AffiliateButton
                  href={affiliateHrefs[tool.slug] || "#"}
                  toolSlug={tool.slug}
                  affiliateId={tool.affiliateId}
                  label="Try it"
                  variant="primary"
                  size="sm"
                />
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
