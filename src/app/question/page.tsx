"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "@/hooks/useProfile";
import { useInterviewSession } from "@/hooks/useInterviewSession";
import { QuestionCard } from "@/components/question/QuestionCard";
import { TextAnswerMode } from "@/components/question/TextAnswerMode";
import { MultipleChoiceMode } from "@/components/question/MultipleChoiceMode";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { PageShell } from "@/components/layout/PageShell";
import type { AnswerMode, FeedbackResult } from "@/lib/types";

export default function QuestionPage() {
  const router = useRouter();
  const { profile } = useProfile();
  const { question, session, saveAnswer, saveFeedback, loaded } = useInterviewSession();

  const [answerMode, setAnswerMode] = useState<AnswerMode>("text");
  const [textAnswer, setTextAnswer] = useState("");
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (loaded && !question) {
      router.replace("/setup");
    }
  }, [loaded, question, router]);

  if (!loaded || !question) {
    return (
      <PageShell maxWidth="md">
        <div className="h-64 flex items-center justify-center">
          <Spinner />
        </div>
      </PageShell>
    );
  }

  const wordCount = textAnswer.trim() ? textAnswer.trim().split(/\s+/).length : 0;
  const canSubmit =
    answerMode === "text"
      ? wordCount >= 30
      : selectedChoice !== null;

  const currentAnswer =
    answerMode === "text"
      ? textAnswer
      : selectedChoice !== null
      ? `${["A", "B", "C", "D"][selectedChoice]}: ${question.choices[selectedChoice]}`
      : "";

  async function handleSubmit() {
    if (!canSubmit || !profile || !question || !session) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile,
          question: question.question,
          questionType: question.questionType,
          difficulty: question.difficulty,
          answer: currentAnswer,
          answerMode,
          jobDescription: session.jobDescription,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? `Request failed (${res.status})`);
      }

      const feedback: FeedbackResult = {
        score: data.score,
        strengths: data.strengths,
        improvements: data.improvements,
        starBreakdown: data.starBreakdown,
        idealAnswer: data.idealAnswer,
      };

      saveAnswer(currentAnswer, answerMode);
      saveFeedback(feedback);
      router.push("/feedback");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <PageShell maxWidth="md">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-100">Your Question</h1>
          <p className="text-sm text-zinc-400 mt-0.5">Answer below, then get AI feedback.</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => router.push("/setup")}>
          ← New Setup
        </Button>
      </div>

      <div className="space-y-6">
        <QuestionCard
          question={question.question}
          questionType={question.questionType}
          difficulty={question.difficulty}
        />

        {/* Answer mode toggle */}
        <div className="flex gap-1 bg-zinc-900 border border-zinc-800 rounded-xl p-1 w-fit">
          {(["text", "multiple-choice"] as AnswerMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setAnswerMode(mode);
                setError(null);
              }}
              className={[
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150",
                answerMode === mode
                  ? "bg-zinc-700 text-zinc-100"
                  : "text-zinc-400 hover:text-zinc-200",
              ].join(" ")}
            >
              {mode === "text" ? "Text Answer" : "Multiple Choice"}
            </button>
          ))}
        </div>

        {answerMode === "text" ? (
          <TextAnswerMode value={textAnswer} onChange={setTextAnswer} />
        ) : (
          <MultipleChoiceMode
            choices={question.choices}
            selected={selectedChoice}
            onSelect={setSelectedChoice}
          />
        )}

        {error && (
          <div className="bg-red-950/40 border border-red-800 rounded-lg px-4 py-3">
            <p className="text-sm text-red-300">{error}</p>
          </div>
        )}

        <div className="flex justify-end">
          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={!canSubmit || isLoading}
          >
            {isLoading ? (
              <>
                <Spinner size="sm" />
                Analyzing…
              </>
            ) : (
              "Get Feedback →"
            )}
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
