import Link from "next/link";
import {
  Zap,
  Search,
  BarChart3,
  Calculator,
  TrendingUp,
  PenTool,
  Home as HomeIcon,
  Megaphone,
  Code,
  ArrowRight,
} from "lucide-react";
import { getAllTools } from "@/lib/tools";
import { getAffiliateLink } from "@/lib/affiliates";
import { ToolCard } from "@/components/tools/tool-card";
import { niches } from "@/data/niches";
import { SchemaMarkup } from "@/components/seo/schema-markup";
import { generateWebsiteSchema } from "@/lib/schema";

const nicheIcons: Record<string, React.ReactNode> = {
  writers: <PenTool size={24} />,
  "real-estate": <HomeIcon size={24} />,
  agencies: <Megaphone size={24} />,
  developers: <Code size={24} />,
};

const nicheColors: Record<string, string> = {
  writers: "bg-blue-50 text-blue-600 border-blue-200 hover:border-blue-400",
  "real-estate":
    "bg-green-50 text-green-600 border-green-200 hover:border-green-400",
  agencies:
    "bg-purple-50 text-purple-600 border-purple-200 hover:border-purple-400",
  developers:
    "bg-orange-50 text-orange-600 border-orange-200 hover:border-orange-400",
};

const interactiveTools = [
  {
    title: "AI Tool Finder Quiz",
    description:
      "Answer 5 quick questions and get personalized AI tool recommendations for your workflow.",
    href: "/find-your-tool",
    icon: <Search size={24} />,
    color: "bg-primary-50 text-primary-600",
    cta: "Take the Quiz",
  },
  {
    title: "Compare Tools",
    description:
      "Side-by-side comparison of any AI tools. Features, pricing, and our honest verdict.",
    href: "/compare",
    icon: <BarChart3 size={24} />,
    color: "bg-purple-50 text-purple-600",
    cta: "Compare Now",
  },
  {
    title: "Pricing Calculator",
    description:
      "Figure out what an AI tool stack actually costs for your team and workflow.",
    href: "/pricing-calculator",
    icon: <Calculator size={24} />,
    color: "bg-green-50 text-green-600",
    cta: "Calculate Costs",
  },
  {
    title: "ROI Calculator",
    description:
      "Is that AI tool actually worth it? Plug in your numbers and find out in seconds.",
    href: "/roi-calculator",
    icon: <TrendingUp size={24} />,
    color: "bg-orange-50 text-orange-600",
    cta: "Check ROI",
  },
];

export default function Home() {
  const allTools = getAllTools();
  const featuredTools = allTools.slice(0, 6);

  return (
    <div>
      <SchemaMarkup schema={generateWebsiteSchema()} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-primary-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-800 dark:bg-primary-950 dark:text-primary-300">
              <Zap size={14} />
              We test every tool so you don&apos;t waste money
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
              Find the{" "}
              <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                perfect AI tools
              </span>
              <br />
              for your profession
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
              Stop wasting money on the wrong AI tools. Take our 60-second quiz
              and get personalized recommendations based on your role, budget,
              and workflow. No fluff, no sponsored picks.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/find-your-tool"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary-600 px-6 text-base font-medium text-white shadow-sm transition-colors hover:bg-primary-700"
              >
                Find Your AI Tools
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/compare"
                className="inline-flex h-12 items-center rounded-lg border border-slate-300 px-6 text-base font-medium transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                Compare Tools
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              Free forever. No signup required. 10+ tools reviewed.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Tools Grid */}
      <section className="border-t bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Free Tools to Help You Decide
            </h2>
            <p className="mt-3 text-slate-500">
              No signups. No paywalls. Just useful stuff that saves you time and
              money.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {interactiveTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 dark:bg-slate-800"
              >
                <div
                  className={`inline-flex rounded-lg p-3 ${tool.color}`}
                >
                  {tool.icon}
                </div>
                <h3 className="mt-4 font-semibold group-hover:text-primary-600">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  {tool.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600">
                  {tool.cta}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Profession */}
      <section className="border-t py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              AI Tools by Profession
            </h2>
            <p className="mt-3 text-slate-500">
              Curated recommendations based on what actually works for your
              role.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {niches.map((niche) => (
              <Link
                key={niche.slug}
                href={`/${niche.slug}`}
                className={`group rounded-xl border p-6 transition-all hover:-translate-y-0.5 ${nicheColors[niche.slug]}`}
              >
                <div className="mb-4">{nicheIcons[niche.slug]}</div>
                <h3 className="font-semibold">{niche.name}</h3>
                <p className="mt-2 text-sm opacity-80">
                  {niche.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                  Browse tools
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="border-t bg-slate-50 py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Top-Rated AI Tools
              </h2>
              <p className="mt-3 text-slate-500">
                Tested and ranked by our team. Updated regularly.
              </p>
            </div>
            <Link
              href="/tools"
              className="hidden items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 sm:inline-flex"
            >
              View all tools
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                affiliateHref={getAffiliateLink(tool.affiliateId)}
              />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary-600"
            >
              View all tools
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t bg-gradient-to-br from-primary-600 to-primary-800 py-16 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Not sure where to start?
          </h2>
          <p className="mt-4 text-primary-100">
            Our AI Tool Finder quiz matches you with the right tools in 60
            seconds. Answer 5 questions, get personalized picks.
          </p>
          <Link
            href="/find-your-tool"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 text-base font-semibold text-primary-700 shadow-sm transition-colors hover:bg-primary-50"
          >
            Find Your AI Tools
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
