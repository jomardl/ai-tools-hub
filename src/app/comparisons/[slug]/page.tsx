import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import { getArticleSource, getArticlesByDirectory } from "@/lib/mdx";
import { MDXContent } from "@/components/content/mdx-content";
import { SchemaMarkup } from "@/components/seo/schema-markup";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { calculateReadingTime } from "@/lib/utils";

interface ArticleProps {
  params: { slug: string };
}

export function generateStaticParams() {
  const articles = getArticlesByDirectory("comparisons");
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: ArticleProps): Metadata {
  const article = getArticleSource("comparisons", params.slug);
  if (!article) return { title: "Not Found" };
  const ogParams = new URLSearchParams({
    title: article.frontmatter.title,
    subtitle: article.frontmatter.description,
    type: "compare",
  });
  return {
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    openGraph: {
      type: "article",
      publishedTime: article.frontmatter.date,
      images: [{ url: `/api/og?${ogParams.toString()}`, width: 1200, height: 630 }],
    },
  };
}

export default function ComparisonArticle({ params }: ArticleProps) {
  const article = getArticleSource("comparisons", params.slug);
  if (!article) notFound();

  const readingTime = calculateReadingTime(article.content);

  const schemas = [
    generateArticleSchema({
      title: article.frontmatter.title,
      description: article.frontmatter.description,
      datePublished: article.frontmatter.date,
      dateModified: article.frontmatter.updated,
      url: `/comparisons/${params.slug}`,
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Comparisons", url: "/compare" },
      { name: article.frontmatter.title, url: `/comparisons/${params.slug}` },
    ]),
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <SchemaMarkup schema={schemas} />

      <Link
        href="/compare"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft size={14} />
        Compare Tools
      </Link>

      <header className="mb-8">
        <h1 className="text-3xl font-bold sm:text-4xl">
          {article.frontmatter.title}
        </h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} />
            {new Date(article.frontmatter.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <span>{readingTime} min read</span>
        </div>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
          {article.frontmatter.description}
        </p>
      </header>

      <MDXContent source={article.content} />
    </article>
  );
}
