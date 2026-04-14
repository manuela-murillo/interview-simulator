"use client";

import { useState } from "react";

interface Props {
  idealAnswer: string;
}

export function IdealAnswerBlock({ idealAnswer }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-zinc-800 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-zinc-800/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-zinc-200">
            View Example Answer
          </span>
          <span className="text-xs text-zinc-500 font-normal">
            — how a strong candidate might respond
          </span>
        </div>
        <span className="text-zinc-500 text-sm">{expanded ? "▲" : "▼"}</span>
      </button>
      {expanded && (
        <div className="border-t border-zinc-800 bg-zinc-900/50 px-5 py-4">
          <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">{idealAnswer}</p>
        </div>
      )}
    </div>
  );
}
