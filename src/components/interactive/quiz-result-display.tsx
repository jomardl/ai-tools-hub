"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ReviewScore } from "@/components/tools/review-score";
import { AffiliateButton } from "@/components/affiliate/affiliate-button";
import { ShareButton } from "@/components/interactive/share-button";
import { formatCurrency } from "@/lib/utils";
import type { QuizResult } from "@/types/quiz";

interface QuizResultDisplayProps {
  result: QuizResult;
  affiliateLinks: Record<string, string>;
}

export function QuizResultDisplay({
  result,
  affiliateLinks,
}: QuizResultDisplayProps) {
  return (
    <div>
      <div className="mb-8 text-center">
        <Badge variant="green" className="mb-3">
          Personalized Results
        </Badge>
        <h2 className="text-3xl font-bold">Your AI Tool Stack</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Based on your answers, here are your top {result.recommendations.length}{" "}
          recommendations. Estimated savings:{" "}
          <strong>{result.estimatedTimeSaved}</strong>
        </p>
      </div>

      <div className="space-y-4">
        {result.recommendations.map((rec, index) => (
          <Card key={rec.tool.slug} hover className="relative">
            {index === 0 && (
              <div className="absolute -top-3 left-4">
                <Badge variant="blue">Best Match</Badge>
              </div>
            )}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold">{rec.tool.name}</h3>
                  <ReviewScore rating={rec.tool.rating} size="sm" />
                </div>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {rec.tool.tagline}
                </p>
                <p className="mt-2 text-sm">{rec.reason}</p>
                <div className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  From{" "}
                  <strong>
                    {rec.tool.pricing.some((p) => p.price === 0)
                      ? "Free"
                      : formatCurrency(
                          Math.min(
                            ...rec.tool.pricing
                              .filter((p) => p.price > 0)
                              .map((p) => p.annual || p.price)
                          )
                        ) + "/mo"}
                  </strong>
                </div>
              </div>
              <AffiliateButton
                href={affiliateLinks[rec.tool.slug] || "#"}
                toolSlug={rec.tool.slug}
                affiliateId={rec.tool.affiliateId}
                label={
                  rec.tool.pricing.some((p) => p.price === 0)
                    ? "Start Free"
                    : "Try it Free"
                }
                variant="primary"
                size="lg"
              />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 rounded-xl border bg-slate-50 p-6 dark:bg-slate-800/50">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <div className="text-sm font-medium text-slate-500">
              Estimated total stack cost
            </div>
            <div className="text-2xl font-bold">
              {formatCurrency(result.monthlyCost)}/month
            </div>
          </div>
          <ShareButton
            url={`/find-your-tool/result/${result.id}`}
            title={`My AI tool stack: ${result.recommendations.map((r) => r.tool.name).join(", ")}`}
            text={`Just found my perfect AI tool stack! My top pick: ${result.recommendations[0]?.tool.name}. Take the quiz:`}
          />
        </div>
      </div>
    </div>
  );
}
