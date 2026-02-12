import type { Metadata } from "next";
import Link from "next/link";
import { Zap, Shield, Target, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "We test AI tools so you don't waste money. Learn about our review process, editorial policy, and why we started AI Tools Hub.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">About AI Tools Hub</h1>

      <div className="mt-8 space-y-6 text-slate-600 dark:text-slate-400">
        <p className="text-lg">
          Hey, I&apos;m the person behind AI Tools Hub. I got tired of reading
          &quot;best AI tools&quot; articles that were clearly just ranking
          whoever paid the most. So I started testing tools myself and sharing
          what I found.
        </p>

        <p>
          Here&apos;s the deal: I test every tool on this site personally. I pay
          for plans, use them for real work, and write about what I actually
          experience. No sponsored reviews, no pay-for-placement, no
          &quot;top 10&quot; lists assembled from press releases.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-slate-900 dark:text-white">
          How We Make Money
        </h2>
        <p>
          Full transparency: this site uses affiliate links. When you click a
          link and sign up for a tool, we may earn a commission at no extra cost
          to you. This is how we keep the site free and keep testing tools.
        </p>
        <p>
          But here&apos;s what we don&apos;t do: we never let affiliate
          commissions influence our ratings or recommendations. If a tool sucks,
          we&apos;ll say so, even if they have the best affiliate program out
          there.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-slate-900 dark:text-white">
          Our Review Process
        </h2>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border p-5">
            <div className="inline-flex rounded-lg bg-primary-50 p-3 text-primary-600">
              <Target size={24} />
            </div>
            <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">
              Real Usage
            </h3>
            <p className="mt-2 text-sm">
              We sign up, pay for plans, and use every tool for actual work
              before reviewing it.
            </p>
          </div>
          <div className="rounded-xl border p-5">
            <div className="inline-flex rounded-lg bg-green-50 p-3 text-green-600">
              <Shield size={24} />
            </div>
            <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">
              No Pay-to-Play
            </h3>
            <p className="mt-2 text-sm">
              Ratings are based on quality, not who pays us the most. Period.
            </p>
          </div>
          <div className="rounded-xl border p-5">
            <div className="inline-flex rounded-lg bg-orange-50 p-3 text-orange-600">
              <Zap size={24} />
            </div>
            <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">
              Regular Updates
            </h3>
            <p className="mt-2 text-sm">
              AI tools change fast. We re-test and update our reviews when tools
              ship major updates.
            </p>
          </div>
          <div className="rounded-xl border p-5">
            <div className="inline-flex rounded-lg bg-purple-50 p-3 text-purple-600">
              <Heart size={24} />
            </div>
            <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">
              Honest Verdicts
            </h3>
            <p className="mt-2 text-sm">
              Every review includes clear pros, cons, and who the tool is
              actually for (and who should skip it).
            </p>
          </div>
        </div>

        <h2 className="mt-10 text-2xl font-bold text-slate-900 dark:text-white">
          Get in Touch
        </h2>
        <p>
          Got a question? Think we got something wrong? Want to suggest a tool
          for review? Shoot us a message. We read everything.
        </p>
        <p>
          You can also{" "}
          <Link
            href="/newsletter"
            className="font-medium text-primary-600 hover:underline"
          >
            subscribe to our newsletter
          </Link>{" "}
          for weekly AI tool roundups, deals, and comparisons delivered to your
          inbox.
        </p>
      </div>
    </div>
  );
}
