export type ToolCategory =
  | "writing"
  | "design"
  | "coding"
  | "marketing"
  | "seo"
  | "email"
  | "video"
  | "analytics"
  | "productivity";

export type NicheSlug = "writers" | "real-estate" | "agencies" | "developers";

export interface ToolPricing {
  plan: string;
  price: number;
  annual?: number;
  features: string[];
  recommended?: boolean;
}

export interface Tool {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  url: string;
  affiliateId: string;
  category: ToolCategory;
  pricing: ToolPricing[];
  features: string[];
  bestFor: NicheSlug[];
  useCases: string[];
  rating: number;
  pros: string[];
  cons: string[];
  lastUpdated: string;
}

export interface ToolRecommendation {
  tool: Tool;
  score: number;
  reason: string;
}
