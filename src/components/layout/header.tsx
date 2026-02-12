import Link from "next/link";
import { Zap } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-sm dark:bg-slate-900/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Zap size={24} className="text-primary-600" />
          <span className="text-lg">AI Tools Hub</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/find-your-tool"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            Tool Finder
          </Link>
          <Link
            href="/compare"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            Compare
          </Link>
          <Link
            href="/tools"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            All Tools
          </Link>
          <Link
            href="/pricing-calculator"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            Pricing
          </Link>
          <Link
            href="/find-your-tool"
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700"
          >
            Find Your Tools →
          </Link>
        </nav>
      </div>
    </header>
  );
}
