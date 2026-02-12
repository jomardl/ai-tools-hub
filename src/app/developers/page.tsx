import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code } from "lucide-react";
import { getToolsByNiche } from "@/lib/tools";
import { getAffiliateLink } from "@/lib/affiliates";
import { ToolCard } from "@/components/tools/tool-card";

export const metadata: Metadata = {
  title: "Best AI Tools for Developers (2026)",
  description:
    "AI coding assistants, testing tools, and DevOps automation tested by real devs. Cursor, GitHub Copilot, and more compared head-to-head.",
};

export default function DevelopersPage() {
  const tools = getToolsByNiche("developers");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-lg bg-orange-50 p-2.5 text-orange-600">
            <Code size={24} />
          </div>
          <h1 className="text-3xl font-bold sm:text-4xl">
            AI Tools for Developers
          </h1>
        </div>
        <p className="mt-4 text-lg text-slate-500">
          Level up your dev workflow with AI. Coding assistants, automated
          testing, documentation generators - tested in real codebases.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/find-your-tool"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-700"
          >
            Take the Quiz <ArrowRight size={14} />
          </Link>
          <Link
            href="/compare"
            className="inline-flex h-10 items-center rounded-lg border px-4 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Compare Dev Tools
          </Link>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard
            key={tool.slug}
            tool={tool}
            affiliateHref={getAffiliateLink(tool.affiliateId)}
          />
        ))}
      </div>

      {tools.length === 0 && (
        <p className="py-12 text-center text-slate-400">
          Tool reviews for developers coming soon. Check back shortly.
        </p>
      )}
    </div>
  );
}
