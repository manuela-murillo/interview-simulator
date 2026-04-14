import { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: "indigo" | "zinc" | "green" | "amber" | "red" | "sky";
}

const colorClasses: Record<string, string> = {
  indigo: "bg-indigo-950 text-indigo-300 border-indigo-800",
  zinc: "bg-zinc-800 text-zinc-300 border-zinc-700",
  green: "bg-emerald-950 text-emerald-300 border-emerald-800",
  amber: "bg-amber-950 text-amber-300 border-amber-800",
  red: "bg-red-950 text-red-300 border-red-800",
  sky: "bg-sky-950 text-sky-300 border-sky-800",
};

export function Badge({ color = "zinc", className = "", children, ...props }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        colorClasses[color],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </span>
  );
}
