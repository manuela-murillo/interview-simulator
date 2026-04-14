import type { Difficulty } from "@/lib/types";

const OPTIONS: { value: Difficulty; label: string; color: string; activeColor: string }[] = [
  {
    value: "easy",
    label: "Easy",
    color: "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100",
    activeColor: "border-emerald-500 bg-emerald-950/60 text-emerald-100",
  },
  {
    value: "medium",
    label: "Medium",
    color: "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100",
    activeColor: "border-amber-500 bg-amber-950/60 text-amber-100",
  },
  {
    value: "hard",
    label: "Hard",
    color: "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100",
    activeColor: "border-red-500 bg-red-950/60 text-red-100",
  },
];

interface Props {
  value: Difficulty;
  onChange: (v: Difficulty) => void;
}

export function DifficultySelector({ value, onChange }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-zinc-300">Difficulty</label>
      <div className="flex gap-3">
        {OPTIONS.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              className={[
                "flex-1 py-2.5 rounded-xl border text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                active ? opt.activeColor : opt.color,
              ].join(" ")}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
