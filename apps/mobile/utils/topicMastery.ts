import { TopicLearningProgress } from '../types/topicLearning';

export function getPercent(correct: number, attempts: number) {
  if (attempts <= 0) return 0;
  return Math.round((correct / attempts) * 100);
}

export function getTopicMasteryPercent(progress: TopicLearningProgress) {
  const totalAttempts = progress.quizAttempts + progress.practiceAttempts;
  const totalCorrect = progress.quizCorrect + progress.practiceCorrect;

  if (totalAttempts <= 0) {
    return progress.completedLessonKeys.length > 0 ? 10 : 0;
  }

  return getPercent(totalCorrect, totalAttempts);
}

export function getTopicMasteryLabel(progress: TopicLearningProgress) {
  const percent = getTopicMasteryPercent(progress);

  if (percent < 40) return 'Foundation Needed';
  if (percent < 55) return 'Developing';
  if (percent < 70) return 'Progressing';
  if (percent < 85) return 'Strong';
  return 'Mastered';
}

export function getRecommendedTopicAction(progress: TopicLearningProgress) {
  const lessonCount = progress.completedLessonKeys.length;
  const mastery = getTopicMasteryPercent(progress);

  if (lessonCount === 0) {
    return {
      key: 'start_lessons',
      title: 'Start lessons',
      description: 'Begin the lesson path for this topic first.',
    };
  }

  if (progress.quizAttempts === 0) {
    return {
      key: 'take_quiz',
      title: 'Take the quiz',
      description: 'Check your understanding after learning the topic.',
    };
  }

  if (mastery < 65) {
    return {
      key: 'do_practice',
      title: 'Do more practice',
      description: 'Strengthen weak understanding through guided practice.',
    };
  }

  return {
    key: 'revise_topic',
    title: 'Revise and maintain',
    description: 'Use the revision pack and keep mastery strong.',
  };
}
