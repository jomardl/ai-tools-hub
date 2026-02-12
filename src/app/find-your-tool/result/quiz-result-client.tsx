"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { QuizResultDisplay } from "@/components/interactive/quiz-result-display";
import { calculateResultsClient, getResultAffiliateLinksClient } from "./quiz-utils";
import Link from "next/link";
import type { QuizAnswers } from "@/types/quiz";

export function QuizResultClient() {
  const searchParams = useSearchParams();

  const answers: QuizAnswers | null = useMemo(() => {
    const profession = searchParams.get("profession");
    const task = searchParams.get("task");
    const budget = searchParams.get("budget");
    const teamSize = searchParams.get("teamSize");
    const mustHave = searchParams.get("mustHave");

    if (!profession || !task || !budget || !teamSize || !mustHave) {
      return null;
    }

    return { profession, task, budget, teamSize, mustHave };
  }, [searchParams]);

  const result = useMemo(() => {
    if (!answers) return null;
    return calculateResultsClient(answers);
  }, [answers]);

  const affiliateLinks = useMemo(() => {
    if (!result) return {};
    return getResultAffiliateLinksClient(result);
  }, [result]);

  if (!result) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">No results found</h2>
        <p className="mt-2 text-slate-500">
          Please take the quiz to get your personalized recommendations.
        </p>
        <Link
          href="/find-your-tool"
          className="mt-4 inline-flex h-10 items-center rounded-lg bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-700"
        >
          Take the Quiz
        </Link>
      </div>
    );
  }

  return (
    <QuizResultDisplay result={result} affiliateLinks={affiliateLinks} />
  );
}
