import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";

interface ProsConsBoxProps {
  pros: string[];
  cons: string[];
  className?: string;
}

export function ProsConsBox({ pros, cons, className }: ProsConsBoxProps) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      <div className="rounded-lg border border-green-200 bg-green-50/50 p-4 dark:border-green-900 dark:bg-green-950/20">
        <h4 className="mb-3 font-semibold text-green-800 dark:text-green-400">
          Pros
        </h4>
        <ul className="space-y-2">
          {pros.map((pro, i) => (
            <li key={i} className="flex gap-2 text-sm">
              <Check
                size={16}
                className="mt-0.5 shrink-0 text-green-600 dark:text-green-400"
              />
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg border border-red-200 bg-red-50/50 p-4 dark:border-red-900 dark:bg-red-950/20">
        <h4 className="mb-3 font-semibold text-red-800 dark:text-red-400">
          Cons
        </h4>
        <ul className="space-y-2">
          {cons.map((con, i) => (
            <li key={i} className="flex gap-2 text-sm">
              <X
                size={16}
                className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
              />
              <span>{con}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
