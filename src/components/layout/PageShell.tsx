import { HTMLAttributes } from "react";

interface PageShellProps extends HTMLAttributes<HTMLDivElement> {
  maxWidth?: "sm" | "md" | "lg" | "xl";
}

const maxWidthClasses: Record<string, string> = {
  sm: "max-w-xl",
  md: "max-w-2xl",
  lg: "max-w-4xl",
  xl: "max-w-5xl",
};

export function PageShell({
  maxWidth = "lg",
  className = "",
  children,
  ...props
}: PageShellProps) {
  return (
    <main
      className={[
        "mx-auto w-full px-6 py-10",
        maxWidthClasses[maxWidth],
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </main>
  );
}
