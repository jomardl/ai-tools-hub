"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AffiliateButton } from "@/components/affiliate/affiliate-button";
import { ShareButton } from "@/components/interactive/share-button";
import { formatCurrency } from "@/lib/utils";
import { affiliatePrograms } from "@/data/affiliates";
import type { Tool } from "@/types/tool";

import jasper from "@/data/tools/jasper.json";
import writesonic from "@/data/tools/writesonic.json";
import copyAi from "@/data/tools/copy-ai.json";
import cursor from "@/data/tools/cursor.json";
import convertkit from "@/data/tools/convertkit.json";
import surferSeo from "@/data/tools/surfer-seo.json";
import seRanking from "@/data/tools/se-ranking.json";
import systemeIo from "@/data/tools/systeme-io.json";

const toolsByTask: Record<string, { tool: Tool; label: string }[]> = {
  "Content Writing": [
    { tool: jasper as Tool, label: "AI Writer" },
    { tool: writesonic as Tool, label: "AI Writer (Budget)" },
    { tool: copyAi as Tool, label: "AI Copywriter" },
  ],
  "SEO & Rankings": [
    { tool: surferSeo as Tool, label: "Content Optimizer" },
    { tool: seRanking as Tool, label: "SEO Suite" },
  ],
  "Email Marketing": [
    { tool: convertkit as Tool, label: "Email Platform" },
    { tool: systemeIo as Tool, label: "All-in-One" },
  ],
  Coding: [{ tool: cursor as Tool, label: "AI Code Editor" }],
};

function getHref(affiliateId: string): string {
  const program = affiliatePrograms[affiliateId];
  if (!program) return "#";
  const url = new URL(program.baseUrl);
  if (program.trackingParam && program.trackingId) {
    url.searchParams.set(program.trackingParam, program.trackingId);
  }
  return url.toString();
}

export default function PricingCalculatorPage() {
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);

  function toggleTask(task: string) {
    setSelectedTasks((prev) =>
      prev.includes(task) ? prev.filter((t) => t !== task) : [...prev, task]
    );
  }

  const recommendedStack = useMemo(() => {
    const seen = new Set<string>();
    const stack: { tool: Tool; label: string }[] = [];
    for (const task of selectedTasks) {
      const options = toolsByTask[task];
      if (options && options[0] && !seen.has(options[0].tool.slug)) {
        seen.add(options[0].tool.slug);
        stack.push(options[0]);
      }
    }
    return stack;
  }, [selectedTasks]);

  const totalMonthly = recommendedStack.reduce((sum, { tool }) => {
    const cheapest = tool.pricing
      .filter((p) => p.price > 0)
      .sort((a, b) => a.price - b.price)[0];
    return sum + (cheapest?.annual || cheapest?.price || 0);
  }, 0);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">AI Tool Pricing Calculator</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Select the tasks you want to automate and see what it&apos;ll cost
          </p>
        </div>

        <div className="mb-8">
          <h2 className="mb-4 text-lg font-semibold">
            What do you want to automate?
          </h2>
          <div className="flex flex-wrap gap-2">
            {Object.keys(toolsByTask).map((task) => (
              <button
                key={task}
                onClick={() => toggleTask(task)}
                className={`rounded-lg border-2 px-4 py-2 text-sm font-medium transition-all ${
                  selectedTasks.includes(task)
                    ? "border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-950/20 dark:text-primary-400"
                    : "border-slate-200 hover:border-slate-300 dark:border-slate-700"
                }`}
              >
                {task}
                {selectedTasks.includes(task) && " ✓"}
              </button>
            ))}
          </div>
        </div>

        {recommendedStack.length > 0 && (
          <>
            <h2 className="mb-4 text-lg font-semibold">
              Your Recommended Stack
            </h2>
            <div className="space-y-3">
              {recommendedStack.map(({ tool, label }) => {
                const cheapest = tool.pricing
                  .filter((p) => p.price > 0)
                  .sort((a, b) => a.price - b.price)[0];
                return (
                  <Card key={tool.slug}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{tool.name}</span>
                          <Badge variant="blue">{label}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-slate-500">
                          {tool.tagline}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-bold">
                          {cheapest
                            ? `${formatCurrency(cheapest.annual || cheapest.price)}/mo`
                            : "Free"}
                        </span>
                        <AffiliateButton
                          href={getHref(tool.affiliateId)}
                          toolSlug={tool.slug}
                          affiliateId={tool.affiliateId}
                          label="Get it"
                          size="sm"
                        />
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl border bg-slate-50 p-6 dark:bg-slate-800/50">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-500">Total monthly</div>
                  <div className="text-3xl font-bold">
                    {formatCurrency(totalMonthly)}/mo
                  </div>
                </div>
                <ShareButton
                  url="/pricing-calculator"
                  title={`My AI tool stack costs ${formatCurrency(totalMonthly)}/month`}
                  text={`My AI tool stack: ${recommendedStack.map((s) => s.tool.name).join(", ")} for just ${formatCurrency(totalMonthly)}/mo`}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
