import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';

type LearnerProfile = {
  fullName: string;
  email: string;
  grade: string;
  goal: string;
  diagnosticLevel: string;
  reminderTime: string;
};

type AppContextType = {
  profile: LearnerProfile;
  setFullName: (name: string) => void;
  setEmail: (email: string) => void;
  setGrade: (grade: string) => void;
  setGoal: (goal: string) => void;
  setDiagnosticLevel: (level: string) => void;
  setReminderTime: (time: string) => void;
  resetProfile: () => void;
};

const defaultProfile: LearnerProfile = {
  fullName: '',
  email: '',
  grade: '',
  goal: '',
  diagnosticLevel: '',
  reminderTime: '',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<LearnerProfile>(defaultProfile);

  const setFullName = (name: string) => {
    setProfile((prev) => ({ ...prev, fullName: name }));
  };

  const setEmail = (email: string) => {
    setProfile((prev) => ({ ...prev, email }));
  };

  const setGrade = (grade: string) => {
    setProfile((prev) => ({ ...prev, grade }));
  };

  const setGoal = (goal: string) => {
    setProfile((prev) => ({ ...prev, goal }));
  };

  const setDiagnosticLevel = (level: string) => {
    setProfile((prev) => ({ ...prev, diagnosticLevel: level }));
  };

  const setReminderTime = (time: string) => {
    setProfile((prev) => ({ ...prev, reminderTime: time }));
  };

  const resetProfile = () => {
    setProfile(defaultProfile);
  };

  const value = useMemo(
    () => ({
      profile,
      setFullName,
      setEmail,
      setGrade,
      setGoal,
      setDiagnosticLevel,
      setReminderTime,
      resetProfile,
    }),
    [profile]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider');
  }

  return context;
}