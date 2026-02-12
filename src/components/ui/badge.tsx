import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "blue" | "green" | "purple" | "orange" | "red";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200":
            variant === "default",
          "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400":
            variant === "blue",
          "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400":
            variant === "green",
          "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400":
            variant === "purple",
          "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400":
            variant === "orange",
          "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400":
            variant === "red",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
