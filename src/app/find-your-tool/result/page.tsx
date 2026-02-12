import { Suspense } from "react";
import { QuizResultClient } from "./quiz-result-client";

export const metadata = {
  title: "Your AI Tool Recommendations",
  description:
    "Personalized AI tool recommendations based on your profession, budget, and workflow.",
};

export default function ResultPage() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Suspense
          fallback={
            <div className="py-20 text-center text-slate-500">
              Calculating your recommendations...
            </div>
          }
        >
          <QuizResultClient />
        </Suspense>
      </div>
    </div>
  );
}
