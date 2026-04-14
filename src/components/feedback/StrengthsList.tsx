interface Props {
  items: string[];
}

export function StrengthsList({ items }: Props) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider">
        What You Did Well
      </h2>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-3 bg-emerald-950/30 border border-emerald-900 rounded-xl px-4 py-3"
          >
            <span className="text-emerald-400 mt-0.5 flex-none">✓</span>
            <span className="text-sm text-zinc-200 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
