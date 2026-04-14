import type { STARBreakdown as STARBreakdownType } from "@/lib/types";

interface Props {
  breakdown: STARBreakdownType;
}

const COMPONENTS: { key: keyof STARBreakdownType; label: string; description: string }[] = [
  { key: "situation", label: "Situation", description: "Did you set the scene?" },
  { key: "task", label: "Task", description: "Was your responsibility clear?" },
  { key: "action", label: "Action", description: "Did you explain what you did?" },
  { key: "result", label: "Result", description: "Did you share the outcome?" },
];

export function STARBreakdown({ breakdown }: Props) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">
        STAR Framework Analysis
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {COMPONENTS.map(({ key, label, description }) => {
          const { present, note } = breakdown[key];
          return (
            <div
              key={key}
              className={[
                "rounded-xl border px-4 py-3 space-y-1.5",
                present
                  ? "border-emerald-900 bg-emerald-950/20"
                  : "border-zinc-700 bg-zinc-900",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={[
                      "text-xs font-bold px-1.5 py-0.5 rounded",
                      present
                        ? "bg-emerald-900 text-emerald-300"
                        : "bg-zinc-700 text-zinc-400",
                    ].join(" ")}
                  >
                    {label[0]}
                  </span>
                  <span className="text-sm font-medium text-zinc-200">{label}</span>
                </div>
                <span className={`text-xs font-medium ${present ? "text-emerald-400" : "text-zinc-500"}`}>
                  {present ? "Present" : "Missing"}
                </span>
              </div>
              <p className="text-xs text-zinc-500">{description}</p>
              {note && <p className="text-xs text-zinc-400 leading-relaxed">{note}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
