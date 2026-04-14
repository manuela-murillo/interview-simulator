import type { QuestionType } from "@/lib/types";

const OPTIONS: { value: QuestionType; label: string; description: string }[] = [
  {
    value: "behavioral",
    label: "Behavioral",
    description: "STAR method — past experiences",
  },
  {
    value: "case",
    label: "Case",
    description: "Open-ended problem solving",
  },
  {
    value: "situational",
    label: "Situational",
    description: "Hypothetical judgment calls",
  },
];

interface Props {
  value: QuestionType;
  onChange: (v: QuestionType) => void;
}

export function QuestionTypeSelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-zinc-300">Question Type</label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {OPTIONS.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={[
                "flex flex-col gap-0.5 px-4 py-3 rounded-xl border text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                active
                  ? "border-indigo-500 bg-indigo-950/60 text-indigo-100"
                  : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100",
              ].join(" ")}
            >
              <span className="text-sm font-medium">{opt.label}</span>
              <span className={`text-xs ${active ? "text-indigo-300" : "text-zinc-500"}`}>
                {opt.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
