import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { getAllArticles } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Blog - AI Tool Insights & Guides",
  description:
    "Practical guides, tool comparisons, and insights on using AI tools effectively. Written from real experience, not press releases.",
};

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">Blog</h1>
      <p className="mt-4 text-lg text-slate-500">
        Practical guides, comparisons, and real-talk about AI tools. No fluff.
      </p>

      {articles.length === 0 ? (
        <div className="mt-12 rounded-xl border bg-slate-50 p-8 text-center dark:bg-slate-900">
          <p className="text-lg font-medium text-slate-600 dark:text-slate-400">
            First articles dropping soon.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-8">
          {articles.map((article) => {
            const articlePath =
              article.directory === "blog"
                ? `/blog/${article.slug}`
                : `/${article.directory}/${article.slug}`;

            return (
              <article
                key={`${article.directory}/${article.slug}`}
                className="group"
              >
                <Link href={articlePath}>
                  <div className="rounded-xl border p-6 transition-all hover:shadow-md hover:-translate-y-0.5">
                    <div className="flex items-center gap-3 text-sm text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {new Date(
                          article.frontmatter.date
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                      {article.frontmatter.niche && (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">
                          {article.frontmatter.niche}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 text-xl font-semibold group-hover:text-primary-600">
                      {article.frontmatter.title}
                    </h2>
                    <p className="mt-2 text-slate-500">
                      {article.frontmatter.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary-600">
                      Read more
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
