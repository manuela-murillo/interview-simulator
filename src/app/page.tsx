import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const FEATURES = [
  {
    icon: "✦",
    title: "Personalized Questions",
    description:
      "Set up your profile once. Every question is tailored to your industry, experience level, and target role — no generic prompts.",
  },
  {
    icon: "◈",
    title: "Multiple Answer Formats",
    description:
      "Practice free-form written answers or choose from multiple-choice options — whichever matches your prep style.",
  },
  {
    icon: "◎",
    title: "Structured AI Feedback",
    description:
      "Get a score, specific strengths, concrete improvements, and a full STAR framework breakdown for behavioral questions.",
  },
  {
    icon: "⬡",
    title: "Three Question Types",
    description:
      "Behavioral (STAR method), open-ended case questions, and situational judgment scenarios — all at Easy, Medium, or Hard.",
  },
  {
    icon: "▣",
    title: "Role-Targeted Practice",
    description:
      "Paste a job description and every question will reflect the specific role, responsibilities, and skills it requires.",
  },
  {
    icon: "◇",
    title: "Example Ideal Answers",
    description:
      "See how a strong candidate would respond — not just what you did wrong, but what great looks like.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-800 rounded-full px-4 py-1.5 text-xs text-indigo-300 font-medium mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Powered by Claude AI
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-zinc-100 leading-tight tracking-tight max-w-3xl mx-auto">
          Practice interviews that feel
          <span className="text-indigo-400"> real.</span>
        </h1>

        <p className="mt-5 text-lg text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Behavioral, case, and situational interview questions — personalized to your background, analyzed by AI, and delivered with actionable feedback.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/setup">
            <Button size="lg">Start Practicing →</Button>
          </Link>
          <Link href="/profile">
            <Button variant="outline" size="lg">
              Set Up Profile
            </Button>
          </Link>
        </div>
      </section>

      {/* Feature grid */}
      <section className="mx-auto max-w-5xl px-6 pb-20 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon, title, description }) => (
            <Card key={title} className="space-y-3">
              <div className="text-indigo-400 text-xl">{icon}</div>
              <h3 className="text-sm font-semibold text-zinc-100">{title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="border-t border-zinc-800 bg-zinc-900/50">
        <div className="mx-auto max-w-5xl px-6 py-14 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold text-zinc-100">Ready to level up your interview game?</h2>
            <p className="text-zinc-400 mt-1 text-sm">
              Takes 30 seconds to set up. Questions are ready in seconds.
            </p>
          </div>
          <Link href="/profile">
            <Button size="lg">
              Get Started →
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
