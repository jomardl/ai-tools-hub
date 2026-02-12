import type { NicheSlug } from "@/types/tool";

export interface Niche {
  slug: NicheSlug;
  name: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const niches: Niche[] = [
  {
    slug: "writers",
    name: "Writers & Copywriters",
    title: "AI Tools for Writers & Copywriters",
    description:
      "Find the best AI writing assistants, content generators, and editing tools to supercharge your writing workflow.",
    icon: "pen-tool",
    color: "blue",
  },
  {
    slug: "real-estate",
    name: "Real Estate Agents",
    title: "AI Tools for Real Estate Agents",
    description:
      "Discover AI tools for property descriptions, lead generation, virtual staging, and marketing automation.",
    icon: "home",
    color: "green",
  },
  {
    slug: "agencies",
    name: "Marketing Agencies",
    title: "AI Tools for Marketing Agencies",
    description:
      "Scale your agency with AI tools for content, design, analytics, SEO, and client management.",
    icon: "megaphone",
    color: "purple",
  },
  {
    slug: "developers",
    name: "Solo Developers",
    title: "AI Tools for Developers",
    description:
      "Level up your dev workflow with AI coding assistants, testing tools, DevOps automation, and documentation generators.",
    icon: "code",
    color: "orange",
  },
];

export function getNicheBySlug(slug: string): Niche | undefined {
  return niches.find((n) => n.slug === slug);
}
