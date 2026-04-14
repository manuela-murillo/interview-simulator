import { Textarea } from "@/components/ui/Textarea";

const MAX_CHARS = 3000;

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export function JobDescriptionInput({ value, onChange }: Props) {
  const remaining = MAX_CHARS - value.length;
  const overLimit = remaining < 0;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor="jd" className="text-sm font-medium text-zinc-300">
          Job Description{" "}
          <span className="font-normal text-zinc-500">(optional)</span>
        </label>
        <span className={`text-xs ${overLimit ? "text-red-400" : "text-zinc-500"}`}>
          {overLimit ? `${Math.abs(remaining)} over limit` : `${remaining} remaining`}
        </span>
      </div>
      <Textarea
        id="jd"
        placeholder="Paste the job description text here. The AI will tailor questions to the specific role, responsibilities, and required skills."
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS + 50))}
        rows={5}
        error={overLimit ? `Trim to under ${MAX_CHARS} characters` : undefined}
      />
    </div>
  );
}
