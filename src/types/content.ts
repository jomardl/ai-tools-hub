import type { NicheSlug } from "./tool";

export type IntentType =
  | "informational"
  | "commercial"
  | "transactional"
  | "navigational";

export type SchemaType =
  | "Product"
  | "Review"
  | "AggregateRating"
  | "Article"
  | "FAQPage"
  | "HowTo"
  | "SoftwareApplication"
  | "BreadcrumbList";

export interface ArticleFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  niche?: NicheSlug;
  intent: IntentType;
  tools?: string[];
  schema: SchemaType[];
  featuredImage?: string;
  draft?: boolean;
}

export interface ArticleMeta {
  slug: string;
  frontmatter: ArticleFrontmatter;
  directory: string;
}
