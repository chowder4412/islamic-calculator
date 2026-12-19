import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

export const schools = ['Hanafi', 'Maliki', "Shafi'i", 'Hanbali', "Ja'fari", 'Not sure yet'] as const;
export type School = (typeof schools)[number];

export type GuidanceProfile = {
  school: School | null;
  jurisdiction: string;
};

type GuidanceContextValue = {
  profile: GuidanceProfile;
  setProfile: (profile: GuidanceProfile) => void;
};

const GuidanceContext = createContext<GuidanceContextValue | null>(null);

export function GuidanceProvider({ children }: PropsWithChildren) {
  const [profile, setProfile] = useState<GuidanceProfile>({ school: null, jurisdiction: '' });
  const value = useMemo(() => ({ profile, setProfile }), [profile]);

  return <GuidanceContext.Provider value={value}>{children}</GuidanceContext.Provider>;
}

export function useGuidance() {
  const context = useContext(GuidanceContext);
  if (!context) {
    throw new Error('useGuidance must be used within a GuidanceProvider');
  }
  return context;
}

export function guidanceLabel(profile: GuidanceProfile) {
  if (!profile.school) return 'Choose your guidance';
  return profile.jurisdiction
    ? `${profile.school} · ${profile.jurisdiction}`
    : profile.school;
}
