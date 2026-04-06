export const getRecommendation = (mastery: string, accuracy: number) => {
  if (mastery === 'beginner') return 'Start with lessons and basic practice';
  if (accuracy < 50) return 'Focus on practice, you need improvement';
  if (accuracy < 80) return 'Do a quiz to test understanding';
  return 'You are ready to move to next topic';
};
