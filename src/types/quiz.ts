import type { ToolRecommendation, NicheSlug } from "./tool";

export interface QuizQuestion {
  id: string;
  question: string;
  description?: string;
  options: QuizOption[];
}

export interface QuizOption {
  label: string;
  value: string;
  icon?: string;
  toolScores: Record<string, number>;
}

export interface QuizAnswers {
  profession: string;
  task: string;
  budget: string;
  teamSize: string;
  mustHave: string;
}

export interface QuizResult {
  id: string;
  profession: NicheSlug;
  recommendations: ToolRecommendation[];
  monthlyCost: number;
  estimatedTimeSaved: string;
  answers: QuizAnswers;
}
