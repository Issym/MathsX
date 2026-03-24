export type Grade = 'Grade 9' | 'Grade 10' | 'Grade 11' | 'Grade 12';

export type Goal =
  | 'Improve my maths marks'
  | 'Prepare for exams'
  | 'Understand topics better'
  | 'Build confidence in maths';

export type Topic = {
  id: string;
  title: string;
  subtitle: string;
  progress: number;
  status: 'locked' | 'current' | 'complete' | 'open';
  grade: Grade;
};

export type LearnerProfile = {
  fullName: string;
  email: string;
  grade: Grade | '';
  goal: Goal | '';
  streak: number;
  averageScore: number;
  reminderTime: string;
};