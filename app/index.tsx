import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppContextType, Grade, LearnerProfile } from '../types';

// Default learner profile
const defaultProfile: LearnerProfile = {
  fullName: 'Learner',
  email: 'learner@mathsx.app',
  grade: 'Grade 10',
  streak: 5,
  averageScore: 72,
  goal: 'Improve my maths performance',
};

// Create context
const AppContext = createContext<AppContextType | undefined>(undefined);

// AppProvider wraps the app and provides context
export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<LearnerProfile>(defaultProfile);
  const [weakTopics, setWeakTopics] = useState<string[]>([]);
  const [revisionMode, setRevisionMode] = useState(false);

  // Profile setters
  const setFullName = (value: string) => setProfile(prev => ({ ...prev, fullName: value }));
  const setEmail = (value: string) => setProfile(prev => ({ ...prev, email: value }));
  const setGrade = (value: Grade) => setProfile(prev => ({ ...prev, grade: value }));
  const setGoal = (value: string) => setProfile(prev => ({ ...prev, goal: value }));

  // Weak topics management
  const addWeakTopic = (topic: string) =>
    setWeakTopics(prev => (prev.includes(topic) ? prev : [...prev, topic]));
  const clearWeakTopics = () => setWeakTopics([]);

  // Revision mode
  const startRevision = () => setRevisionMode(true);
  const stopRevision = () => setRevisionMode(false);

  return (
    <AppContext.Provider
      value={{
        profile,
        weakTopics,
        revisionMode,
        setFullName,
        setEmail,
        setGrade,
        setGoal,
        addWeakTopic,
        clearWeakTopics,
        startRevision,
        stopRevision,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Custom hook for consuming the context
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return context;
}