import type { Metadata } from "next";
import { getAllTools } from "@/lib/tools";
import { getAffiliateLink } from "@/lib/affiliates";
import { ToolCard } from "@/components/tools/tool-card";
import { Badge } from "@/components/ui/badge";
import type { ToolCategory } from "@/types/tool";

export const metadata: Metadata = {
  title: "All AI Tools - Reviews & Ratings",
  description:
    "Browse all AI tools we've tested. Honest reviews, real pricing, and ratings from actual use. Filter by category to find the right tool for your workflow.",
};

const categories: { slug: ToolCategory; label: string; color: "blue" | "green" | "purple" | "orange" }[] = [
  { slug: "writing", label: "Writing", color: "blue" },
  { slug: "coding", label: "Coding", color: "orange" },
  { slug: "design", label: "Design", color: "purple" },
  { slug: "marketing", label: "Marketing", color: "green" },
  { slug: "seo", label: "SEO", color: "blue" },
  { slug: "email", label: "Email", color: "green" },
];

export default function ToolsPage() {
  const tools = getAllTools();

  const toolsByCategory = categories
    .map((cat) => ({
      ...cat,
      tools: tools.filter((t) => t.category === cat.slug),
    }))
    .filter((cat) => cat.tools.length > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold sm:text-4xl">All AI Tools</h1>
        <p className="mt-3 text-lg text-slate-500">
          Every tool we&apos;ve tested, rated, and reviewed. No pay-to-play
          rankings.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {toolsByCategory.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="transition-opacity hover:opacity-80"
            >
              <Badge variant={cat.color}>
                {cat.label} ({cat.tools.length})
              </Badge>
            </a>
          ))}
        </div>
      </div>

      {toolsByCategory.map((cat) => (
        <section key={cat.slug} id={cat.slug} className="mb-12">
          <h2 className="mb-5 text-xl font-semibold">{cat.label} Tools</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cat.tools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                affiliateHref={getAffiliateLink(tool.affiliateId)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
