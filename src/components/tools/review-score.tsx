import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface ReviewScoreProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function ReviewScore({
  rating,
  maxRating = 5,
  size = "md",
  showLabel = true,
  className,
}: ReviewScoreProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const emptyStars = maxRating - fullStars - (hasHalfStar ? 1 : 0);

  const starSize = { sm: 14, md: 18, lg: 22 }[size];

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star
            key={`full-${i}`}
            size={starSize}
            className="fill-amber-400 text-amber-400"
          />
        ))}
        {hasHalfStar && (
          <div className="relative">
            <Star size={starSize} className="text-slate-300 dark:text-slate-600" />
            <div className="absolute inset-0 overflow-hidden" style={{ width: "50%" }}>
              <Star
                size={starSize}
                className="fill-amber-400 text-amber-400"
              />
            </div>
          </div>
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star
            key={`empty-${i}`}
            size={starSize}
            className="text-slate-300 dark:text-slate-600"
          />
        ))}
      </div>
      {showLabel && (
        <span
          className={cn("font-semibold", {
            "text-xs": size === "sm",
            "text-sm": size === "md",
            "text-base": size === "lg",
          })}
        >
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
