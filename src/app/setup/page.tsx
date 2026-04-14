"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useProfile } from "@/hooks/useProfile";
import { useInterviewSession } from "@/hooks/useInterviewSession";
import { QuestionTypeSelector } from "@/components/setup/QuestionTypeSelector";
import { DifficultySelector } from "@/components/setup/DifficultySelector";
import { JobDescriptionInput } from "@/components/setup/JobDescriptionInput";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { PageShell } from "@/components/layout/PageShell";
import type { QuestionType, Difficulty, GeneratedQuestion } from "@/lib/types";

export default function SetupPage() {
  const router = useRouter();
  const { profile, loaded: profileLoaded } = useProfile();
  const { saveSession, saveQuestion } = useInterviewSession();

  const [questionType, setQuestionType] = useState<QuestionType>("behavioral");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    if (!profile) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile,
          questionType,
          difficulty,
          jobDescription: jobDescription.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? `Request failed (${res.status})`);
      }

      const question: GeneratedQuestion = {
        question: data.question,
        questionType: data.questionType,
        difficulty: data.difficulty,
        choices: data.choices,
      };

      saveSession({
        questionType,
        difficulty,
        jobDescription: jobDescription.trim() || undefined,
        createdAt: new Date().toISOString(),
      });
      saveQuestion(question);
      router.push("/question");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  if (!profileLoaded) {
    return (
      <PageShell maxWidth="md">
        <div className="h-64 flex items-center justify-center">
          <Spinner />
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell maxWidth="md">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-100">Set Up Your Practice</h1>
        <p className="text-zinc-400 mt-1">Choose a question type, difficulty, and optionally paste a job description.</p>
      </div>

      {!profile && (
        <div className="mb-6 flex items-start gap-3 bg-amber-950/40 border border-amber-800 rounded-xl p-4">
          <span className="text-amber-400 text-lg mt-0.5">⚠</span>
          <div>
            <p className="text-sm font-medium text-amber-200">No profile set up</p>
            <p className="text-sm text-amber-400 mt-0.5">
              Questions will be generic.{" "}
              <Link href="/profile" className="underline hover:text-amber-200 transition-colors">
                Set up your profile
              </Link>{" "}
              to get personalized questions.
            </p>
          </div>
        </div>
      )}

      <Card className="space-y-6">
        <QuestionTypeSelector value={questionType} onChange={setQuestionType} />
        <DifficultySelector value={difficulty} onChange={setDifficulty} />
        <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />

        {error && (
          <div className="bg-red-950/40 border border-red-800 rounded-lg px-4 py-3">
            <p className="text-sm text-red-300">{error}</p>
          </div>
        )}

        <div className="flex justify-end pt-2">
          <Button
            size="lg"
            onClick={handleGenerate}
            disabled={isLoading || !profile}
          >
            {isLoading ? (
              <>
                <Spinner size="sm" />
                Generating question…
              </>
            ) : (
              "Generate Question →"
            )}
          </Button>
        </div>
      </Card>
    </PageShell>
  );
}
