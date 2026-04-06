export type TopicLearningProgress = {
  topicId: string;
  completedLessonKeys: string[];
  quizAttempts: number;
  quizCorrect: number;
  practiceAttempts: number;
  practiceCorrect: number;
  lastQuizScorePercent: number | null;
  lastPracticeScorePercent: number | null;
  updatedAt: string | null;
};

export const EMPTY_TOPIC_LEARNING_PROGRESS: TopicLearningProgress = {
  topicId: '',
  completedLessonKeys: [],
  quizAttempts: 0,
  quizCorrect: 0,
  practiceAttempts: 0,
  practiceCorrect: 0,
  lastQuizScorePercent: null,
  lastPracticeScorePercent: null,
  updatedAt: null,
};
