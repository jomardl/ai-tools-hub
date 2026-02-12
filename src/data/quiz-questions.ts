import type { QuizQuestion } from "@/types/quiz";

export const quizQuestions: QuizQuestion[] = [
  {
    id: "profession",
    question: "What best describes your role?",
    description: "We'll recommend tools tailored to your profession",
    options: [
      {
        label: "Writer or Copywriter",
        value: "writers",
        icon: "pen-tool",
        toolScores: {
          jasper: 5,
          writesonic: 5,
          "copy-ai": 4,
          "surfer-seo": 3,
          convertkit: 2,
        },
      },
      {
        label: "Real Estate Agent",
        value: "real-estate",
        icon: "home",
        toolScores: {
          jasper: 3,
          "copy-ai": 3,
          midjourney: 4,
          webflow: 3,
          "systeme-io": 4,
          convertkit: 3,
        },
      },
      {
        label: "Marketing Agency",
        value: "agencies",
        icon: "megaphone",
        toolScores: {
          jasper: 5,
          "copy-ai": 4,
          "surfer-seo": 5,
          "se-ranking": 4,
          midjourney: 3,
          "systeme-io": 3,
          convertkit: 3,
        },
      },
      {
        label: "Developer",
        value: "developers",
        icon: "code",
        toolScores: {
          cursor: 5,
          webflow: 3,
          "se-ranking": 2,
          convertkit: 2,
        },
      },
    ],
  },
  {
    id: "task",
    question: "What's your primary task to automate?",
    description: "Pick the area where you'd save the most time",
    options: [
      {
        label: "Content Writing",
        value: "content",
        icon: "file-text",
        toolScores: {
          jasper: 5,
          writesonic: 5,
          "copy-ai": 4,
          "surfer-seo": 3,
        },
      },
      {
        label: "Design & Visuals",
        value: "design",
        icon: "image",
        toolScores: {
          midjourney: 5,
          webflow: 3,
        },
      },
      {
        label: "SEO & Marketing",
        value: "seo",
        icon: "search",
        toolScores: {
          "surfer-seo": 5,
          "se-ranking": 5,
          jasper: 2,
          writesonic: 3,
        },
      },
      {
        label: "Code & Development",
        value: "code",
        icon: "terminal",
        toolScores: {
          cursor: 5,
          webflow: 2,
        },
      },
    ],
  },
  {
    id: "budget",
    question: "What's your monthly budget for AI tools?",
    description: "We'll find the best value within your range",
    options: [
      {
        label: "Free only",
        value: "free",
        icon: "wallet",
        toolScores: {
          "copy-ai": 4,
          writesonic: 4,
          convertkit: 4,
          cursor: 3,
          "systeme-io": 5,
          webflow: 3,
        },
      },
      {
        label: "Under $30/month",
        value: "budget",
        icon: "coins",
        toolScores: {
          writesonic: 5,
          cursor: 5,
          convertkit: 4,
          "systeme-io": 4,
          midjourney: 3,
          webflow: 3,
        },
      },
      {
        label: "$30 - $100/month",
        value: "mid",
        icon: "credit-card",
        toolScores: {
          jasper: 4,
          "copy-ai": 4,
          "surfer-seo": 4,
          "se-ranking": 4,
          midjourney: 4,
          webflow: 3,
          cursor: 3,
        },
      },
      {
        label: "$100+/month",
        value: "premium",
        icon: "gem",
        toolScores: {
          jasper: 5,
          "surfer-seo": 5,
          "se-ranking": 4,
          "copy-ai": 3,
        },
      },
    ],
  },
  {
    id: "teamSize",
    question: "How big is your team?",
    description: "Some tools work better for teams, others for solo users",
    options: [
      {
        label: "Just me",
        value: "solo",
        icon: "user",
        toolScores: {
          writesonic: 4,
          cursor: 4,
          convertkit: 3,
          "systeme-io": 4,
          midjourney: 3,
        },
      },
      {
        label: "2-5 people",
        value: "small",
        icon: "users",
        toolScores: {
          jasper: 4,
          "copy-ai": 4,
          "se-ranking": 3,
          webflow: 3,
          cursor: 3,
        },
      },
      {
        label: "6-20 people",
        value: "medium",
        icon: "building",
        toolScores: {
          jasper: 5,
          "copy-ai": 5,
          "se-ranking": 4,
          "surfer-seo": 4,
        },
      },
      {
        label: "20+ people",
        value: "large",
        icon: "building-2",
        toolScores: {
          jasper: 5,
          "copy-ai": 5,
          "se-ranking": 5,
          "surfer-seo": 4,
        },
      },
    ],
  },
  {
    id: "mustHave",
    question: "What's your must-have feature?",
    description: "The one thing you can't live without",
    options: [
      {
        label: "Free tier available",
        value: "free-tier",
        icon: "gift",
        toolScores: {
          "copy-ai": 5,
          writesonic: 5,
          convertkit: 5,
          cursor: 4,
          "systeme-io": 5,
          webflow: 4,
        },
      },
      {
        label: "Best output quality",
        value: "quality",
        icon: "sparkles",
        toolScores: {
          jasper: 5,
          midjourney: 5,
          cursor: 5,
          "surfer-seo": 4,
        },
      },
      {
        label: "Team collaboration",
        value: "collaboration",
        icon: "message-circle",
        toolScores: {
          jasper: 5,
          "copy-ai": 5,
          "se-ranking": 3,
          cursor: 3,
        },
      },
      {
        label: "Integrations & API",
        value: "integrations",
        icon: "plug",
        toolScores: {
          "se-ranking": 4,
          "surfer-seo": 4,
          jasper: 3,
          writesonic: 4,
          convertkit: 4,
          cursor: 3,
        },
      },
    ],
  },
];
