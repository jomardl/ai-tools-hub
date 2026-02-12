import { quizQuestions } from "@/data/quiz-questions";
import { affiliatePrograms } from "@/data/affiliates";
import type { QuizAnswers, QuizResult } from "@/types/quiz";
import type { NicheSlug, Tool, ToolRecommendation } from "@/types/tool";

// Client-safe tool data (imported statically, no fs)
import jasper from "@/data/tools/jasper.json";
import writesonic from "@/data/tools/writesonic.json";
import copyAi from "@/data/tools/copy-ai.json";
import cursor from "@/data/tools/cursor.json";
import convertkit from "@/data/tools/convertkit.json";
import surferSeo from "@/data/tools/surfer-seo.json";
import midjourney from "@/data/tools/midjourney.json";
import seRanking from "@/data/tools/se-ranking.json";
import systemeIo from "@/data/tools/systeme-io.json";
import webflow from "@/data/tools/webflow.json";

const allTools: Tool[] = [
  jasper,
  writesonic,
  copyAi,
  cursor,
  convertkit,
  surferSeo,
  midjourney,
  seRanking,
  systemeIo,
  webflow,
] as Tool[];

export function calculateResultsClient(answers: QuizAnswers): QuizResult {
  const scores: Record<string, number> = {};

  for (const question of quizQuestions) {
    const answerValue = answers[question.id as keyof QuizAnswers];
    const selected = question.options.find((o) => o.value === answerValue);
    if (selected) {
      for (const [toolSlug, score] of Object.entries(selected.toolScores)) {
        scores[toolSlug] = (scores[toolSlug] || 0) + score;
      }
    }
  }

  const ranked = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  const recommendations: ToolRecommendation[] = ranked
    .map(([slug, score]) => {
      const tool = allTools.find((t) => t.slug === slug);
      if (!tool) return null;
      return {
        tool,
        score,
        reason: getRecommendationReason(tool.slug, answers),
      };
    })
    .filter((r): r is ToolRecommendation => r !== null);

  const monthlyCost = recommendations.reduce((sum, r) => {
    const cheapest = r.tool.pricing
      .filter((p) => p.price > 0)
      .sort((a, b) => a.price - b.price)[0];
    return sum + (cheapest?.annual || cheapest?.price || 0);
  }, 0);

  const id = `${answers.profession}-${answers.task}-${answers.budget}-${answers.teamSize}-${answers.mustHave}`;

  return {
    id,
    profession: answers.profession as NicheSlug,
    recommendations,
    monthlyCost,
    estimatedTimeSaved: estimateTimeSaved(answers),
    answers,
  };
}

function getRecommendationReason(slug: string, answers: QuizAnswers): string {
  const reasons: Record<string, Record<string, string>> = {
    jasper: {
      content: "Excellent for long-form content with brand voice training",
      seo: "Built-in SEO mode optimizes your content for search",
      design: "Includes AI image generation for visual content",
      code: "Great for technical documentation and developer content",
    },
    writesonic: {
      content: "Best value AI writer with SEO optimization built in",
      seo: "Real-time data ensures factual, up-to-date content",
      design: "Includes Photosonic for AI image generation",
      code: "Generates technical content with API access",
    },
    cursor: {
      code: "The most advanced AI coding assistant available",
      content: "AI-powered code documentation generation",
      seo: "Build SEO tools and automations with AI assistance",
      design: "Rapid prototyping with AI code generation",
    },
    midjourney: {
      design: "Produces the highest quality AI images in the market",
      content: "Create stunning blog and social media visuals",
      seo: "Generate unique images that boost engagement",
      code: "Create UI mockups and design concepts",
    },
    "copy-ai": {
      content: "Powerful short-form copy with workflow automation",
      seo: "Generate optimized meta descriptions and titles at scale",
      design: "Create compelling visual content descriptions",
      code: "Automate developer documentation and changelogs",
    },
    convertkit: {
      content: "Best email platform for building an engaged audience",
      seo: "Newsletter growth drives consistent return traffic",
      design: "Clean landing pages that convert",
      code: "Simple API for custom integrations",
    },
    "surfer-seo": {
      content: "Data-driven content optimization for better rankings",
      seo: "The gold standard for on-page SEO optimization",
      design: "Content briefs guide visual content strategy",
      code: "API access for building custom SEO workflows",
    },
    "se-ranking": {
      content: "Track how your content ranks and improve it",
      seo: "Comprehensive SEO suite at a fraction of competitor pricing",
      design: "White-label reports for client presentations",
      code: "API for building custom SEO dashboards",
    },
    "systeme-io": {
      content: "All-in-one platform for content monetization",
      seo: "Built-in blog and landing page builder with SEO tools",
      design: "Drag-and-drop funnel and page builder",
      code: "No-code platform that replaces multiple tools",
    },
    webflow: {
      content: "Visual CMS for beautiful content sites",
      seo: "Clean code output and built-in SEO controls",
      design: "Industry-leading visual web design tool",
      code: "Clean HTML/CSS output you can extend with custom code",
    },
  };

  return (
    reasons[slug]?.[answers.task] ||
    "A strong match based on your requirements"
  );
}

function estimateTimeSaved(answers: QuizAnswers): string {
  const baseHours: Record<string, number> = {
    content: 10,
    design: 8,
    seo: 6,
    code: 12,
  };
  const teamMultiplier: Record<string, number> = {
    solo: 1,
    small: 2,
    medium: 3,
    large: 5,
  };
  const hours =
    (baseHours[answers.task] || 8) * (teamMultiplier[answers.teamSize] || 1);
  return `${hours}+ hours/week`;
}

export function getResultAffiliateLinksClient(
  result: QuizResult
): Record<string, string> {
  const links: Record<string, string> = {};
  for (const rec of result.recommendations) {
    const program = affiliatePrograms[rec.tool.affiliateId];
    if (program) {
      const url = new URL(program.baseUrl);
      if (program.trackingParam && program.trackingId) {
        url.searchParams.set(program.trackingParam, program.trackingId);
      }
      links[rec.tool.slug] = url.toString();
    }
  }
  return links;
}
