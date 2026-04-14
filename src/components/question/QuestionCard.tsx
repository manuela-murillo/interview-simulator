import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import type { QuestionType, Difficulty } from "@/lib/types";

const typeColor: Record<QuestionType, "indigo" | "sky" | "amber"> = {
  behavioral: "indigo",
  case: "sky",
  situational: "amber",
};

const typeLabel: Record<QuestionType, string> = {
  behavioral: "Behavioral · STAR",
  case: "Case",
  situational: "Situational",
};

const difficultyColor: Record<Difficulty, "green" | "amber" | "red"> = {
  easy: "green",
  medium: "amber",
  hard: "red",
};

interface Props {
  question: string;
  questionType: QuestionType;
  difficulty: Difficulty;
}

export function QuestionCard({ question, questionType, difficulty }: Props) {
  return (
    <Card padding="lg" className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Badge color={typeColor[questionType]}>{typeLabel[questionType]}</Badge>
        <Badge color={difficultyColor[difficulty]}>
          {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
        </Badge>
      </div>
      <blockquote className="text-lg font-medium text-zinc-100 leading-relaxed border-l-2 border-indigo-500 pl-4">
        {question}
      </blockquote>
      {questionType === "behavioral" && (
        <p className="text-xs text-zinc-500 border-t border-zinc-800 pt-3">
          Tip: Structure your answer using the <span className="text-zinc-400 font-medium">STAR</span> method — Situation, Task, Action, Result.
        </p>
      )}
    </Card>
  );
}
