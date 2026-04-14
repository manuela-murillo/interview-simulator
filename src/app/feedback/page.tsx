"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useInterviewSession } from "@/hooks/useInterviewSession";
import { ScoreBadge } from "@/components/feedback/ScoreBadge";
import { StrengthsList } from "@/components/feedback/StrengthsList";
import { ImprovementsList } from "@/components/feedback/ImprovementsList";
import { STARBreakdown } from "@/components/feedback/STARBreakdown";
import { IdealAnswerBlock } from "@/components/feedback/IdealAnswerBlock";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { PageShell } from "@/components/layout/PageShell";

export default function FeedbackPage() {
  const router = useRouter();
  const { feedback, question, lastAnswer, loaded } = useInterviewSession();

  useEffect(() => {
    if (loaded && !feedback) {
      router.replace("/setup");
    }
  }, [loaded, feedback, router]);

  if (!loaded || !feedback || !question) {
    return (
      <PageShell maxWidth="md">
        <div className="h-64 flex items-center justify-center">
          <Spinner />
        </div>
      </PageShell>
    );
  }

  function handleNewQuestion() {
    router.push("/question");
  }

  function handleTryAgain() {
    router.push("/setup");
  }

  return (
    <PageShell maxWidth="md">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-100">Your Feedback</h1>
          <p className="text-zinc-400 mt-1 text-sm">Here&apos;s how you did on this question.</p>
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          <Button variant="outline" size="sm" onClick={handleNewQuestion}>
            New Question
          </Button>
          <Button variant="ghost" size="sm" onClick={handleTryAgain}>
            Change Setup
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Score */}
        <ScoreBadge score={feedback.score} />

        {/* Question recap */}
        <Card padding="sm" className="bg-zinc-900/50">
          <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider mb-2">Question</p>
          <p className="text-sm text-zinc-300 leading-relaxed">{question.question}</p>
          {lastAnswer && (
            <>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider mt-4 mb-2">
                Your Answer {lastAnswer.mode === "multiple-choice" ? "(Multiple Choice)" : "(Written)"}
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed italic">{lastAnswer.answer}</p>
            </>
          )}
        </Card>

        {/* Strengths */}
        <StrengthsList items={feedback.strengths} />

        {/* Areas to improve */}
        <ImprovementsList items={feedback.improvements} />

        {/* STAR breakdown — only for behavioral */}
        {feedback.starBreakdown && question.questionType === "behavioral" && (
          <STARBreakdown breakdown={feedback.starBreakdown} />
        )}

        {/* Ideal answer */}
        <IdealAnswerBlock idealAnswer={feedback.idealAnswer} />

        {/* Bottom actions */}
        <div className="flex gap-3 pt-2 justify-end">
          <Button variant="outline" onClick={handleNewQuestion}>
            New Question Same Setup
          </Button>
          <Button onClick={handleTryAgain}>
            Try Again →
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
