"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { QuizStep } from "@/components/interactive/quiz-step";
import { quizQuestions } from "@/data/quiz-questions";
import type { QuizAnswers } from "@/types/quiz";
import { Button } from "@/components/ui/button";

export default function FindYourToolPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});

  const currentQuestion = quizQuestions[currentStep];

  function handleSelect(value: string) {
    const key = currentQuestion.id as keyof QuizAnswers;
    const newAnswers = { ...answers, [key]: value };
    setAnswers(newAnswers);

    // Auto-advance after a short delay
    setTimeout(() => {
      if (currentStep < quizQuestions.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        // All questions answered - navigate to results
        // Store answers in URL search params for the result page
        const params = new URLSearchParams(newAnswers as Record<string, string>);
        router.push(`/find-your-tool/result?${params.toString()}`);
      }
    }, 300);
  }

  function handleBack() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold">Find Your Perfect AI Tools</h1>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Answer 5 quick questions. Get personalized recommendations.
          </p>
        </div>

        <AnimatePresence mode="wait">
          <QuizStep
            key={currentQuestion.id}
            question={currentQuestion}
            selectedValue={
              answers[currentQuestion.id as keyof QuizAnswers]
            }
            onSelect={handleSelect}
            stepNumber={currentStep + 1}
            totalSteps={quizQuestions.length}
          />
        </AnimatePresence>

        {currentStep > 0 && (
          <div className="mt-6">
            <Button variant="ghost" onClick={handleBack}>
              ← Back
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
