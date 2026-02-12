import type { Metadata } from "next";
import { getAllTools } from "@/lib/tools";
import { getAffiliateLink } from "@/lib/affiliates";
import { AffiliateButton } from "@/components/affiliate/affiliate-button";
import { ReviewScore } from "@/components/tools/review-score";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { Tag, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Tool Deals & Discounts",
  description:
    "Current deals, free trials, and discounts on the best AI tools. Updated regularly so you never miss a saving.",
};

export default function DealsPage() {
  const tools = getAllTools();
  const toolsWithFree = tools.filter((t) =>
    t.pricing.some((p) => p.price === 0)
  );
  const toolsWithAnnual = tools.filter((t) =>
    t.pricing.some((p) => p.annual && p.price > 0)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10">
        <div className="flex items-center gap-3">
          <div className="inline-flex rounded-lg bg-green-50 p-2.5 text-green-600">
            <Tag size={24} />
          </div>
          <h1 className="text-3xl font-bold sm:text-4xl">Deals & Discounts</h1>
        </div>
        <p className="mt-3 text-lg text-slate-500">
          Save money on AI tools. Free plans, discounted annual pricing, and
          exclusive deals.
        </p>
      </div>

      {/* Free Plans */}
      <section className="mb-12">
        <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold">
          <Zap size={20} className="text-green-600" />
          Tools with Free Plans
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {toolsWithFree.map((tool) => {
            const freePlan = tool.pricing.find((p) => p.price === 0);
            return (
              <div
                key={tool.slug}
                className="rounded-xl border bg-white p-5 shadow-sm dark:bg-slate-900"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{tool.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {tool.tagline}
                    </p>
                  </div>
                  <Badge variant="green">Free</Badge>
                </div>
                <div className="mt-3">
                  <ReviewScore rating={tool.rating} size="sm" />
                </div>
                {freePlan && (
                  <ul className="mt-3 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                    {freePlan.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-1.5">
                        <span className="mt-0.5 text-green-500">&#10003;</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-4">
                  <AffiliateButton
                    href={getAffiliateLink(tool.affiliateId)}
                    toolSlug={tool.slug}
                    affiliateId={tool.affiliateId}
                    label="Get Free Plan"
                    variant="primary"
                    size="sm"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Annual Savings */}
      <section className="mb-12">
        <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold">
          <Tag size={20} className="text-primary-600" />
          Save with Annual Plans
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="p-3 font-medium text-slate-500">Tool</th>
                <th className="p-3 font-medium text-slate-500">Monthly</th>
                <th className="p-3 font-medium text-slate-500">Annual</th>
                <th className="p-3 font-medium text-slate-500">You Save</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {toolsWithAnnual.map((tool) => {
                const paidPlans = tool.pricing.filter(
                  (p) => p.price > 0 && p.annual
                );
                if (paidPlans.length === 0) return null;
                const plan = paidPlans[0];
                const annualMonthly = plan.annual!;
                const savings = plan.price - annualMonthly;
                const pctOff = Math.round((savings / plan.price) * 100);
                return (
                  <tr key={tool.slug} className="border-b">
                    <td className="p-3">
                      <div className="font-semibold">{tool.name}</div>
                      <div className="text-xs text-slate-400">
                        {plan.plan} plan
                      </div>
                    </td>
                    <td className="p-3 text-slate-500">
                      {formatCurrency(plan.price)}/mo
                    </td>
                    <td className="p-3 font-medium text-green-600">
                      {formatCurrency(annualMonthly)}/mo
                    </td>
                    <td className="p-3">
                      <Badge variant="green">{pctOff}% off</Badge>
                    </td>
                    <td className="p-3 text-right">
                      <AffiliateButton
                        href={getAffiliateLink(tool.affiliateId)}
                        toolSlug={tool.slug}
                        affiliateId={tool.affiliateId}
                        label="Get Deal"
                        variant="primary"
                        size="sm"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Disclaimer */}
      <p className="text-center text-xs text-slate-400">
        Deals and pricing are accurate as of our last check. Prices may change.
        Links may be affiliate links - see our{" "}
        <a href="/about" className="underline">
          editorial policy
        </a>
        .
      </p>
    </div>
  );
}
