"use client";

import { useProfile } from "@/hooks/useProfile";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { PageShell } from "@/components/layout/PageShell";

export default function ProfilePage() {
  const { profile, loaded, saveProfile } = useProfile();

  if (!loaded) {
    return (
      <PageShell maxWidth="md">
        <div className="h-64 flex items-center justify-center">
          <div className="h-5 w-5 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell maxWidth="md">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-100">My Profile</h1>
        <p className="text-zinc-400 mt-1">
          {profile
            ? "Update your background to keep questions and feedback relevant."
            : "Set up your profile to get personalized interview practice."}
        </p>
      </div>
      <ProfileForm initialProfile={profile} onSave={saveProfile} />
    </PageShell>
  );
}
