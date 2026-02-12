import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getToolBySlug, getToolSlugs } from "@/lib/tools";
import { getAffiliateLink } from "@/lib/affiliates";
import { ReviewScore } from "@/components/tools/review-score";
import { PricingTable } from "@/components/tools/pricing-table";
import { ProsConsBox } from "@/components/affiliate/pros-cons-box";
import { AffiliateButton } from "@/components/affiliate/affiliate-button";
import { Badge } from "@/components/ui/badge";
import { SchemaMarkup } from "@/components/seo/schema-markup";
import { generateToolReviewSchema, generateBreadcrumbSchema } from "@/lib/schema";

interface ToolPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getToolSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: ToolPageProps): Metadata {
  const tool = getToolBySlug(params.slug);
  if (!tool) return { title: "Tool Not Found" };
  const ogParams = new URLSearchParams({
    title: `${tool.name} Review`,
    subtitle: tool.tagline,
    type: "tool",
    rating: String(tool.rating),
  });
  return {
    title: `${tool.name} Review - Honest Rating & Pricing (2026)`,
    description: `${tool.name} review: ${tool.tagline}. Rating: ${tool.rating}/5. Real pricing, features, pros & cons from actual testing.`,
    openGraph: {
      images: [{ url: `/api/og?${ogParams.toString()}`, width: 1200, height: 630 }],
    },
  };
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  const affiliateHref = getAffiliateLink(tool.affiliateId);
  const hasFreePlan = tool.pricing.some((p) => p.price === 0);

  const schemas = [
    generateToolReviewSchema(tool),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Tools", url: "/tools" },
      { name: tool.name, url: `/tools/${tool.slug}` },
    ]),
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <SchemaMarkup schema={schemas} />
      {/* Breadcrumb */}
      <Link
        href="/tools"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft size={14} />
        All Tools
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{tool.name}</h1>
            <Badge variant="blue">{tool.category}</Badge>
          </div>
          <p className="mt-2 text-lg text-slate-500">{tool.tagline}</p>
          <div className="mt-3">
            <ReviewScore rating={tool.rating} size="lg" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <AffiliateButton
            href={affiliateHref}
            toolSlug={tool.slug}
            affiliateId={tool.affiliateId}
            label={hasFreePlan ? "Try Free" : "Try it"}
            variant="primary"
            size="lg"
          />
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-sm text-slate-500 hover:text-slate-700"
          >
            Visit website <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {/* Description */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold">What is {tool.name}?</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          {tool.description}
        </p>
      </section>

      {/* Pros & Cons */}
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">Pros & Cons</h2>
        <ProsConsBox pros={tool.pros} cons={tool.cons} />
      </section>

      {/* Features */}
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">Key Features</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {tool.features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-2 rounded-lg border p-3 text-sm"
            >
              <span className="mt-0.5 text-green-500">&#10003;</span>
              {feature}
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">Best For</h2>
        <div className="flex flex-wrap gap-2">
          {tool.useCases.map((useCase) => (
            <Badge key={useCase} variant="default">
              {useCase}
            </Badge>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">{tool.name} Pricing</h2>
        <PricingTable
          tool={tool}
          affiliateHref={affiliateHref}
        />
      </section>

      {/* Bottom CTA */}
      <section className="mt-12 rounded-xl bg-slate-50 p-8 text-center dark:bg-slate-900">
        <h3 className="text-lg font-semibold">Ready to try {tool.name}?</h3>
        <p className="mt-2 text-sm text-slate-500">
          {hasFreePlan
            ? "Start with the free plan and upgrade when you're ready."
            : "Most plans come with a free trial. See what works for you."}
        </p>
        <div className="mt-4">
          <AffiliateButton
            href={affiliateHref}
            toolSlug={tool.slug}
            affiliateId={tool.affiliateId}
            label={hasFreePlan ? "Start Free" : "Try it Now"}
            variant="primary"
            size="lg"
          />
        </div>
      </section>

      {/* Last updated */}
      <p className="mt-8 text-center text-xs text-slate-400">
        Last updated: {tool.lastUpdated}. Affiliate links may earn us a
        commission.
      </p>
    </div>
  );
}
