import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import { Goal, Grade, LearnerProfile } from '../types';

type AppContextType = {
  profile: LearnerProfile;
  setFullName: (value: string) => void;
  setEmail: (value: string) => void;
  setGrade: (value: Grade) => void;
  setGoal: (value: Goal) => void;
  setReminderTime: (value: string) => void;
};

const defaultProfile: LearnerProfile = {
  fullName: 'Learner',
  email: '',
  grade: 'Grade 10',
  goal: 'Improve my maths marks',
  streak: 7,
  averageScore: 82,
  reminderTime: '18:00',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<LearnerProfile>(defaultProfile);

  const setFullName = (value: string) =>
    setProfile((prev) => ({ ...prev, fullName: value }));

  const setEmail = (value: string) =>
    setProfile((prev) => ({ ...prev, email: value }));

  const setGrade = (value: Grade) =>
    setProfile((prev) => ({ ...prev, grade: value }));

  const setGoal = (value: Goal) =>
    setProfile((prev) => ({ ...prev, goal: value }));

  const setReminderTime = (value: string) =>
    setProfile((prev) => ({ ...prev, reminderTime: value }));

  const value = useMemo(
    () => ({
      profile,
      setFullName,
      setEmail,
      setGrade,
      setGoal,
      setReminderTime,
    }),
    [profile]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used inside AppProvider');
  return context;
}