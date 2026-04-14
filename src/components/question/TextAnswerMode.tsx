"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/Textarea";

const MIN_WORDS = 30;

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export function TextAnswerMode({ value, onChange }: Props) {
  const [touched, setTouched] = useState(false);
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const tooShort = wordCount < MIN_WORDS;

  return (
    <div className="space-y-2">
      <Textarea
        id="text-answer"
        label="Your Answer"
        placeholder="Write your answer here. Be specific and use concrete examples where possible."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        rows={8}
        error={touched && tooShort ? `Write at least ${MIN_WORDS} words (${wordCount}/${MIN_WORDS})` : undefined}
      />
      <div className="flex justify-between items-center text-xs">
        <span className={tooShort ? "text-amber-500" : "text-emerald-500"}>
          {wordCount} {wordCount === 1 ? "word" : "words"}
          {tooShort && ` — aim for at least ${MIN_WORDS}`}
        </span>
        {!tooShort && <span className="text-zinc-500">Looking good — submit when ready.</span>}
      </div>
    </div>
  );
}
