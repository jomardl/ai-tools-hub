import { quizQuestions } from "@/data/quiz-questions";
import { getAllTools } from "@/lib/tools";
import { getAffiliateLink } from "@/lib/affiliates";
import type { QuizAnswers, QuizResult } from "@/types/quiz";
import type { NicheSlug, ToolRecommendation } from "@/types/tool";

export function calculateResults(answers: QuizAnswers): QuizResult {
  const tools = getAllTools();
  const scores: Record<string, number> = {};

  // Accumulate scores from each answer
  for (const question of quizQuestions) {
    const answerValue = answers[question.id as keyof QuizAnswers];
    const selected = question.options.find((o) => o.value === answerValue);
    if (selected) {
      for (const [toolSlug, score] of Object.entries(selected.toolScores)) {
        scores[toolSlug] = (scores[toolSlug] || 0) + score;
      }
    }
  }

  // Sort tools by score, take top 3
  const ranked = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  const recommendations: ToolRecommendation[] = ranked
    .map(([slug, score]) => {
      const tool = tools.find((t) => t.slug === slug);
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

  return {
    id: generateResultId(answers),
    profession: answers.profession as NicheSlug,
    recommendations,
    monthlyCost,
    estimatedTimeSaved: estimateTimeSaved(answers),
    answers,
  };
}

export function generateResultId(answers: QuizAnswers): string {
  return `${answers.profession}-${answers.task}-${answers.budget}-${answers.teamSize}-${answers.mustHave}`;
}

function getRecommendationReason(
  slug: string,
  answers: QuizAnswers
): string {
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
    (baseHours[answers.task] || 8) *
    (teamMultiplier[answers.teamSize] || 1);
  return `${hours}+ hours/week`;
}

export function getResultAffiliateLinks(
  result: QuizResult
): Record<string, string> {
  const links: Record<string, string> = {};
  for (const rec of result.recommendations) {
    links[rec.tool.slug] = getAffiliateLink(rec.tool.affiliateId);
  }
  return links;
}
