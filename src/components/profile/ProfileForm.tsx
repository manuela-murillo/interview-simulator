"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Card } from "@/components/ui/Card";
import type { UserProfile } from "@/lib/types";

interface ProfileFormProps {
  initialProfile: UserProfile | null;
  onSave: (profile: UserProfile) => void;
}

interface FormState {
  name: string;
  industry: string;
  currentRole: string;
  yearsExperience: string;
  targetRole: string;
  careerGoals: string;
  skills: string;
}

interface FormErrors {
  name?: string;
  industry?: string;
  currentRole?: string;
  yearsExperience?: string;
  targetRole?: string;
  careerGoals?: string;
  skills?: string;
}

const EMPTY: FormState = {
  name: "",
  industry: "",
  currentRole: "",
  yearsExperience: "",
  targetRole: "",
  careerGoals: "",
  skills: "",
};

export function ProfileForm({ initialProfile, onSave }: ProfileFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (initialProfile) {
      setForm({
        name: initialProfile.name,
        industry: initialProfile.industry,
        currentRole: initialProfile.currentRole,
        yearsExperience: String(initialProfile.yearsExperience),
        targetRole: initialProfile.targetRole,
        careerGoals: initialProfile.careerGoals,
        skills: initialProfile.skills,
      });
    }
  }, [initialProfile]);

  function update(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate(): boolean {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.industry.trim()) errs.industry = "Required";
    if (!form.currentRole.trim()) errs.currentRole = "Required";
    const yoe = Number(form.yearsExperience);
    if (!form.yearsExperience || isNaN(yoe) || yoe < 0)
      errs.yearsExperience = "Enter a valid number";
    if (!form.targetRole.trim()) errs.targetRole = "Required";
    if (!form.careerGoals.trim()) errs.careerGoals = "Required";
    if (!form.skills.trim()) errs.skills = "Required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const profile: UserProfile = {
      name: form.name.trim(),
      industry: form.industry.trim(),
      currentRole: form.currentRole.trim(),
      yearsExperience: Number(form.yearsExperience),
      targetRole: form.targetRole.trim(),
      careerGoals: form.careerGoals.trim(),
      skills: form.skills.trim(),
      updatedAt: new Date().toISOString(),
    };

    onSave(profile);
    setSaved(true);
    setTimeout(() => router.push("/setup"), 800);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Card className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-zinc-100">Your Background</h2>
          <p className="text-sm text-zinc-400 mt-1">
            This information personalizes every question and piece of feedback to your specific situation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="name"
            label="Full Name"
            placeholder="Alex Johnson"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            error={errors.name}
          />
          <Input
            id="industry"
            label="Industry"
            placeholder="Technology, Finance, Healthcare…"
            value={form.industry}
            onChange={(e) => update("industry", e.target.value)}
            error={errors.industry}
          />
          <Input
            id="currentRole"
            label="Current Role"
            placeholder="Software Engineer, Product Manager…"
            value={form.currentRole}
            onChange={(e) => update("currentRole", e.target.value)}
            error={errors.currentRole}
          />
          <Input
            id="yearsExperience"
            label="Years of Experience"
            type="number"
            min={0}
            max={50}
            placeholder="3"
            value={form.yearsExperience}
            onChange={(e) => update("yearsExperience", e.target.value)}
            error={errors.yearsExperience}
          />
          <Input
            id="targetRole"
            label="Target Role"
            placeholder="Senior Engineer, Staff PM, Director…"
            value={form.targetRole}
            onChange={(e) => update("targetRole", e.target.value)}
            error={errors.targetRole}
            className="sm:col-span-2"
          />
        </div>

        <Input
          id="skills"
          label="Key Skills"
          placeholder="React, Python, SQL, stakeholder management, data analysis…"
          value={form.skills}
          onChange={(e) => update("skills", e.target.value)}
          error={errors.skills}
        />

        <Textarea
          id="careerGoals"
          label="Career Goals"
          placeholder="Describe what you're working toward — e.g. transition into a leadership role, move into a new industry, land a role at a specific type of company…"
          value={form.careerGoals}
          onChange={(e) => update("careerGoals", e.target.value)}
          error={errors.careerGoals}
          rows={3}
        />

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-zinc-500">Saved locally in your browser — never sent anywhere without your action.</p>
          <Button type="submit" size="lg" disabled={saved}>
            {saved ? "Saved!" : "Save Profile"}
          </Button>
        </div>
      </Card>
    </form>
  );
}
