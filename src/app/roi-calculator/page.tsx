"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { AffiliateButton } from "@/components/affiliate/affiliate-button";
import { ShareButton } from "@/components/interactive/share-button";
import { formatCurrency } from "@/lib/utils";
import { affiliatePrograms } from "@/data/affiliates";
import type { Tool } from "@/types/tool";

import jasper from "@/data/tools/jasper.json";
import writesonic from "@/data/tools/writesonic.json";
import copyAi from "@/data/tools/copy-ai.json";
import cursor from "@/data/tools/cursor.json";
import surferSeo from "@/data/tools/surfer-seo.json";

const roiTools = [
  { ...jasper, hoursPerWeek: 8 },
  { ...writesonic, hoursPerWeek: 6 },
  { ...copyAi, hoursPerWeek: 5 },
  { ...cursor, hoursPerWeek: 10 },
  { ...surferSeo, hoursPerWeek: 4 },
] as (Tool & { hoursPerWeek: number })[];

function getHref(affiliateId: string): string {
  const program = affiliatePrograms[affiliateId];
  if (!program) return "#";
  const url = new URL(program.baseUrl);
  if (program.trackingParam && program.trackingId) {
    url.searchParams.set(program.trackingParam, program.trackingId);
  }
  return url.toString();
}

export default function ROICalculatorPage() {
  const [selectedTool, setSelectedTool] = useState(roiTools[0].slug);
  const [hourlyRate, setHourlyRate] = useState(50);
  const [hoursOnTask, setHoursOnTask] = useState(10);

  const tool = roiTools.find((t) => t.slug === selectedTool) || roiTools[0];
  const cheapestPlan = tool.pricing
    .filter((p) => p.price > 0)
    .sort((a, b) => a.price - b.price)[0];
  const toolCost = cheapestPlan?.annual || cheapestPlan?.price || 0;

  const roi = useMemo(() => {
    const hoursSaved = Math.min(hoursOnTask * 0.6, tool.hoursPerWeek);
    const monthlySaved = hoursSaved * 4.3 * hourlyRate;
    const netROI = monthlySaved - toolCost;
    const roiPercent = toolCost > 0 ? ((netROI / toolCost) * 100) : 0;
    return { hoursSaved, monthlySaved, netROI, roiPercent, toolCost };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hourlyRate, hoursOnTask, toolCost, tool.hoursPerWeek]);

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">AI Tool ROI Calculator</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            See how much an AI tool would save you per month
          </p>
        </div>

        <Card className="mb-6">
          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Select a tool
              </label>
              <div className="flex flex-wrap gap-2">
                {roiTools.map((t) => (
                  <button
                    key={t.slug}
                    onClick={() => setSelectedTool(t.slug)}
                    className={`rounded-lg border-2 px-3 py-1.5 text-sm font-medium transition-all ${
                      selectedTool === t.slug
                        ? "border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-950/20"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Your hourly rate: <strong>{formatCurrency(hourlyRate)}</strong>
              </label>
              <input
                type="range"
                min={10}
                max={200}
                step={5}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full accent-primary-600"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>$10/hr</span>
                <span>$200/hr</span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Hours/week on this task:{" "}
                <strong>{hoursOnTask} hours</strong>
              </label>
              <input
                type="range"
                min={1}
                max={40}
                step={1}
                value={hoursOnTask}
                onChange={(e) => setHoursOnTask(Number(e.target.value))}
                className="w-full accent-primary-600"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>1 hr/week</span>
                <span>40 hrs/week</span>
              </div>
            </div>
          </div>
        </Card>

        <Card
          className={
            roi.netROI > 0
              ? "border-green-200 bg-green-50/50 dark:border-green-900 dark:bg-green-950/20"
              : ""
          }
        >
          <h2 className="mb-4 text-xl font-bold">
            {tool.name} ROI Breakdown
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="text-center">
              <div className="text-sm text-slate-500">Tool cost</div>
              <div className="text-2xl font-bold">
                {formatCurrency(roi.toolCost)}/mo
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-slate-500">Time saved</div>
              <div className="text-2xl font-bold">
                {roi.hoursSaved.toFixed(1)} hrs/week
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-slate-500">Value of time saved</div>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(roi.monthlySaved)}/mo
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-lg bg-white p-4 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-500">Net monthly ROI</div>
                <div
                  className={`text-3xl font-bold ${roi.netROI > 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {roi.netROI > 0 ? "+" : ""}
                  {formatCurrency(roi.netROI)}/mo
                </div>
                {roi.roiPercent > 0 && (
                  <div className="text-sm text-green-600">
                    {roi.roiPercent.toFixed(0)}% return on investment
                  </div>
                )}
              </div>
              <AffiliateButton
                href={getHref(tool.affiliateId)}
                toolSlug={tool.slug}
                affiliateId={tool.affiliateId}
                label={`Try ${tool.name}`}
                size="lg"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            <ShareButton
              url="/roi-calculator"
              title={`${tool.name} would save me ${formatCurrency(roi.netROI)}/month`}
              text={`${tool.name} would save me ${formatCurrency(roi.netROI)}/month (${roi.roiPercent.toFixed(0)}% ROI). Calculate yours:`}
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
