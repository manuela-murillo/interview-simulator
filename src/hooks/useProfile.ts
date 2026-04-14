"use client";

import { useState, useEffect, useCallback } from "react";
import { getProfile, setProfile, removeProfile } from "@/lib/localStorage";
import type { UserProfile } from "@/lib/types";

export function useProfile() {
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProfileState(getProfile());
    setLoaded(true);
  }, []);

  const saveProfile = useCallback((p: UserProfile) => {
    setProfile(p);
    setProfileState(p);
  }, []);

  const clearProfile = useCallback(() => {
    removeProfile();
    setProfileState(null);
  }, []);

  return { profile, loaded, saveProfile, clearProfile };
}
