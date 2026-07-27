import { createContext, ReactNode, useContext, useState } from "react";

export type Profile = {
  name: string;
  indexNumber: string;
  programme: string;
  level: string;
  bio: string;
};

type ProfileContextValue = {
  profile: Profile;
  updateProfile: (updates: Pick<Profile, "name" | "programme" | "bio">) => void;
};

const initialProfile: Profile = {
  name: "Jephthah",
  indexNumber: "22014627",
  programme: "BSc Information Technology",
  level: "300",
  bio: "UG student and Campus Connect member.",
};

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState(initialProfile);

  function updateProfile(updates: Pick<Profile, "name" | "programme" | "bio">) {
    setProfile((current) => ({ ...current, ...updates }));
  }

  return <ProfileContext.Provider value={{ profile, updateProfile }}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) throw new Error("useProfile must be used inside ProfileProvider");
  return context;
}
