"use client";

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { ComparisonTable } from "@/components/tools/comparison-table";
import { ShareButton } from "@/components/interactive/share-button";
import { affiliatePrograms } from "@/data/affiliates";
import type { Tool } from "@/types/tool";

// Static imports for client-side
import jasper from "@/data/tools/jasper.json";
import writesonic from "@/data/tools/writesonic.json";
import copyAi from "@/data/tools/copy-ai.json";
import cursor from "@/data/tools/cursor.json";
import convertkit from "@/data/tools/convertkit.json";
import surferSeo from "@/data/tools/surfer-seo.json";
import midjourney from "@/data/tools/midjourney.json";
import seRanking from "@/data/tools/se-ranking.json";
import systemeIo from "@/data/tools/systeme-io.json";
import webflow from "@/data/tools/webflow.json";

const allTools: Tool[] = [
  jasper, writesonic, copyAi, cursor, convertkit,
  surferSeo, midjourney, seRanking, systemeIo, webflow,
] as Tool[];

function getAffiliateHref(affiliateId: string): string {
  const program = affiliatePrograms[affiliateId];
  if (!program) return "#";
  const url = new URL(program.baseUrl);
  if (program.trackingParam && program.trackingId) {
    url.searchParams.set(program.trackingParam, program.trackingId);
  }
  return url.toString();
}

export default function ComparePage() {
  const [selected, setSelected] = useState<string[]>([]);

  const selectedTools = useMemo(
    () => allTools.filter((t) => selected.includes(t.slug)),
    [selected]
  );

  const affiliateHrefs = useMemo(() => {
    const hrefs: Record<string, string> = {};
    for (const tool of selectedTools) {
      hrefs[tool.slug] = getAffiliateHref(tool.affiliateId);
    }
    return hrefs;
  }, [selectedTools]);

  function toggleTool(slug: string) {
    setSelected((prev) =>
      prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : prev.length < 4
          ? [...prev, slug]
          : prev
    );
  }

  const compareSlug = selected.sort().join("-vs-");

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Compare AI Tools</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Select 2-4 tools to compare them side by side
          </p>
        </div>

        {/* Tool selector */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {allTools.map((tool) => (
            <button
              key={tool.slug}
              onClick={() => toggleTool(tool.slug)}
              className={cn(
                "rounded-lg border-2 px-4 py-2 text-sm font-medium transition-all",
                selected.includes(tool.slug)
                  ? "border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-950/20 dark:text-primary-400"
                  : "border-slate-200 hover:border-slate-300 dark:border-slate-700"
              )}
            >
              {tool.name}
              {selected.includes(tool.slug) && " ✓"}
            </button>
          ))}
        </div>

        {selected.length < 2 && (
          <div className="rounded-xl border-2 border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
            <p className="text-slate-500 dark:text-slate-400">
              Select at least 2 tools above to see a comparison
            </p>
          </div>
        )}

        {selected.length >= 2 && (
          <>
            <ComparisonTable
              tools={selectedTools}
              affiliateHrefs={affiliateHrefs}
            />
            <div className="mt-6 flex justify-center">
              <ShareButton
                url={`/compare/${compareSlug}`}
                title={`Comparing ${selectedTools.map((t) => t.name).join(" vs ")}`}
                text={`Just compared ${selectedTools.map((t) => t.name).join(" vs ")} - check out the results:`}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
