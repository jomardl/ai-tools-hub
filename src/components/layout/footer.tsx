import Link from "next/link";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-slate-50 dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold">
              <Zap size={20} className="text-primary-600" />
              <span>AI Tools Hub</span>
            </Link>
            <p className="mt-3 text-sm text-slate-500">
              Honest AI tool reviews and comparisons. We test every tool so you
              don&apos;t waste money.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Tools</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <Link href="/find-your-tool" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Tool Finder Quiz
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Compare Tools
                </Link>
              </li>
              <li>
                <Link href="/pricing-calculator" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Pricing Calculator
                </Link>
              </li>
              <li>
                <Link href="/roi-calculator" className="hover:text-slate-900 dark:hover:text-slate-100">
                  ROI Calculator
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">By Profession</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <Link href="/writers" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Writers & Copywriters
                </Link>
              </li>
              <li>
                <Link href="/real-estate" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Real Estate Agents
                </Link>
              </li>
              <li>
                <Link href="/agencies" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Marketing Agencies
                </Link>
              </li>
              <li>
                <Link href="/developers" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Developers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold">Site</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <Link href="/about" className="hover:text-slate-900 dark:hover:text-slate-100">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/deals" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Deals
                </Link>
              </li>
              <li>
                <Link href="/newsletter" className="hover:text-slate-900 dark:hover:text-slate-100">
                  Newsletter
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-xs text-slate-400">
          <p>
            We may earn affiliate commissions from products we recommend.
            This doesn&apos;t affect our reviews - we only recommend tools we&apos;ve
            actually tested. See our{" "}
            <Link href="/about" className="underline">
              editorial policy
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
