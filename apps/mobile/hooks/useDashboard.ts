import { useLearning } from './useLearning';

export const useDashboard = (grade: string) => {
  const { allTopics } = useLearning(grade);

  const topicsProgress = allTopics.map(topic => {
    const mastery = topic.correct / Math.max(topic.attempts, 1) * 100;
    const weakAreas = topic.questions
      .filter((q: any) => q.lastCorrect === false)
      .map((q: any) => q.question);

    return { ...topic, mastery, weakAreas };
  });

  return { topicsProgress };
};
