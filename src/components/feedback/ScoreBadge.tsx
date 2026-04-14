interface Props {
  score: number;
}

function getScoreColor(score: number): { ring: string; text: string; label: string; bg: string } {
  if (score <= 4)
    return { ring: "stroke-red-500", text: "text-red-400", bg: "bg-red-950/40 border-red-800", label: "Needs Work" };
  if (score <= 7)
    return { ring: "stroke-amber-400", text: "text-amber-300", bg: "bg-amber-950/40 border-amber-800", label: "Solid" };
  return { ring: "stroke-emerald-400", text: "text-emerald-300", bg: "bg-emerald-950/40 border-emerald-800", label: "Strong" };
}

export function ScoreBadge({ score }: Props) {
  const { ring, text, bg, label } = getScoreColor(score);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 10) * circumference;

  return (
    <div className={`inline-flex items-center gap-4 px-5 py-4 rounded-xl border ${bg}`}>
      <div className="relative flex items-center justify-center">
        <svg width="88" height="88" viewBox="0 0 88 88" className="-rotate-90">
          <circle cx="44" cy="44" r={radius} fill="none" stroke="currentColor" strokeWidth="6" className="text-zinc-800" />
          <circle
            cx="44"
            cy="44"
            r={radius}
            fill="none"
            strokeWidth="6"
            className={ring}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className={`text-2xl font-bold leading-none ${text}`}>{score}</span>
          <span className="text-[10px] text-zinc-500 font-medium">/10</span>
        </div>
      </div>
      <div>
        <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">Score</p>
        <p className={`text-lg font-semibold mt-0.5 ${text}`}>{label}</p>
      </div>
    </div>
  );
}
