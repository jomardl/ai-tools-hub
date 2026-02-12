import type { Metadata } from "next";
import { Mail, Zap, Gift, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Newsletter - Weekly AI Tool Roundups",
  description:
    "Get weekly AI tool reviews, deals, and comparisons delivered to your inbox. Free, no spam, unsubscribe anytime.",
};

export default function NewsletterPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="text-center">
        <div className="mx-auto mb-6 inline-flex rounded-full bg-primary-50 p-4 text-primary-600">
          <Mail size={32} />
        </div>
        <h1 className="text-3xl font-bold sm:text-4xl">
          Stay Ahead of the AI Tool Curve
        </h1>
        <p className="mt-4 text-lg text-slate-500">
          Get weekly roundups of new AI tools, honest reviews, exclusive deals,
          and comparison guides. No spam, no fluff.
        </p>
      </div>

      {/* Signup form placeholder - will integrate ConvertKit in Phase 8 */}
      <div className="mx-auto mt-10 max-w-md">
        <div className="rounded-xl border bg-white p-6 shadow-sm dark:bg-slate-900">
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="h-11 flex-1 rounded-lg border border-slate-300 px-4 text-sm transition-colors focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-slate-700 dark:bg-slate-800"
              disabled
            />
            <button
              className="h-11 rounded-lg bg-primary-600 px-5 text-sm font-medium text-white transition-colors hover:bg-primary-700 disabled:opacity-50"
              disabled
            >
              Subscribe
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">
            Newsletter coming soon. Free forever, unsubscribe anytime.
          </p>
        </div>
      </div>

      {/* What you get */}
      <div className="mt-16">
        <h2 className="text-center text-xl font-semibold">
          What You&apos;ll Get
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-3 inline-flex rounded-lg bg-blue-50 p-3 text-blue-600">
              <Zap size={24} />
            </div>
            <h3 className="font-semibold">Tool Reviews</h3>
            <p className="mt-2 text-sm text-slate-500">
              First-look reviews of new AI tools, with real usage insights and
              honest ratings.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-3 inline-flex rounded-lg bg-green-50 p-3 text-green-600">
              <Gift size={24} />
            </div>
            <h3 className="font-semibold">Exclusive Deals</h3>
            <p className="mt-2 text-sm text-slate-500">
              Subscriber-only discounts and early access to limited-time AI tool
              offers.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-3 inline-flex rounded-lg bg-purple-50 p-3 text-purple-600">
              <BarChart3 size={24} />
            </div>
            <h3 className="font-semibold">Comparisons</h3>
            <p className="mt-2 text-sm text-slate-500">
              Side-by-side breakdowns so you can pick the right tool without
              spending hours researching.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
