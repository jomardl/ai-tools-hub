"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import type { QuizQuestion } from "@/types/quiz";

interface QuizStepProps {
  question: QuizQuestion;
  selectedValue?: string;
  onSelect: (value: string) => void;
  stepNumber: number;
  totalSteps: number;
}

export function QuizStep({
  question,
  selectedValue,
  onSelect,
  stepNumber,
  totalSteps,
}: QuizStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-6">
        <div className="mb-2 text-sm font-medium text-slate-500">
          Step {stepNumber} of {totalSteps}
        </div>
        <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-2 rounded-full bg-primary-600 transition-all duration-300"
            style={{ width: `${(stepNumber / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-2xl font-bold">{question.question}</h2>
      {question.description && (
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          {question.description}
        </p>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {question.options.map((option) => (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={cn(
              "flex flex-col items-start rounded-xl border-2 p-4 text-left transition-all hover:border-primary-400 hover:shadow-sm",
              selectedValue === option.value
                ? "border-primary-600 bg-primary-50 dark:border-primary-500 dark:bg-primary-950/20"
                : "border-slate-200 dark:border-slate-800"
            )}
          >
            <span className="text-base font-medium">{option.label}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
