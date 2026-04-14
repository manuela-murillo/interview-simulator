interface Props {
  choices: [string, string, string, string];
  selected: number | null;
  onSelect: (index: number) => void;
}

const LETTERS = ["A", "B", "C", "D"];

export function MultipleChoiceMode({ choices, selected, onSelect }: Props) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-zinc-300">Select the best response:</p>
      {choices.map((choice, i) => {
        const isSelected = selected === i;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            className={[
              "w-full flex items-start gap-4 px-4 py-4 rounded-xl border text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
              isSelected
                ? "border-indigo-500 bg-indigo-950/60"
                : "border-zinc-700 bg-zinc-900 hover:border-zinc-500 hover:bg-zinc-800/50",
            ].join(" ")}
          >
            <span
              className={[
                "flex-none w-6 h-6 rounded-full border text-xs font-bold flex items-center justify-center mt-0.5 transition-colors",
                isSelected
                  ? "border-indigo-400 bg-indigo-600 text-white"
                  : "border-zinc-600 text-zinc-400",
              ].join(" ")}
            >
              {LETTERS[i]}
            </span>
            <span className={`text-sm leading-relaxed ${isSelected ? "text-indigo-100" : "text-zinc-300"}`}>
              {choice}
            </span>
          </button>
        );
      })}
    </div>
  );
}
