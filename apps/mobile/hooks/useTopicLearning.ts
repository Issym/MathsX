import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  loadTopicLearningProgress,
  saveTopicLearningProgress,
} from '../storage/topicLearningStorage';
import {
  EMPTY_TOPIC_LEARNING_PROGRESS,
  TopicLearningProgress,
} from '../types/topicLearning';
import {
  getRecommendedTopicAction,
  getTopicMasteryLabel,
  getTopicMasteryPercent,
} from '../utils/topicMastery';

export function useTopicLearning(grade?: string, topicId?: string) {
  const [progress, setProgress] = useState<TopicLearningProgress>({
    ...EMPTY_TOPIC_LEARNING_PROGRESS,
    topicId: topicId ?? '',
  });
  const [isLoading, setIsLoading] = useState(true);

  const hydrate = useCallback(async () => {
    if (!grade || !topicId) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      const stored = await loadTopicLearningProgress(grade, topicId);
      setProgress(stored);
    } finally {
      setIsLoading(false);
    }
  }, [grade, topicId]);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const persist = useCallback(
    async (next: TopicLearningProgress) => {
      if (!grade || !topicId) return;
      setProgress(next);
      await saveTopicLearningProgress(grade, topicId, next);
    },
    [grade, topicId],
  );

  const markLessonComplete = useCallback(
    async (lessonKey: string) => {
      const alreadyDone = progress.completedLessonKeys.includes(lessonKey);

      if (alreadyDone) return;

      const next: TopicLearningProgress = {
        ...progress,
        topicId: topicId ?? progress.topicId,
        completedLessonKeys: [...progress.completedLessonKeys, lessonKey],
        updatedAt: new Date().toISOString(),
      };

      await persist(next);
    },
    [persist, progress, topicId],
  );

  const recordQuizResult = useCallback(
    async (correct: number, attempts: number) => {
      const score = attempts <= 0 ? 0 : Math.round((correct / attempts) * 100);

      const next: TopicLearningProgress = {
        ...progress,
        topicId: topicId ?? progress.topicId,
        quizAttempts: progress.quizAttempts + attempts,
        quizCorrect: progress.quizCorrect + correct,
        lastQuizScorePercent: score,
        updatedAt: new Date().toISOString(),
      };

      await persist(next);
    },
    [persist, progress, topicId],
  );

  const recordPracticeResult = useCallback(
    async (correct: number, attempts: number) => {
      const score = attempts <= 0 ? 0 : Math.round((correct / attempts) * 100);

      const next: TopicLearningProgress = {
        ...progress,
        topicId: topicId ?? progress.topicId,
        practiceAttempts: progress.practiceAttempts + attempts,
        practiceCorrect: progress.practiceCorrect + correct,
        lastPracticeScorePercent: score,
        updatedAt: new Date().toISOString(),
      };

      await persist(next);
    },
    [persist, progress, topicId],
  );

  const masteryPercent = useMemo(() => getTopicMasteryPercent(progress), [progress]);
  const masteryLabel = useMemo(() => getTopicMasteryLabel(progress), [progress]);
  const recommendedAction = useMemo(
    () => getRecommendedTopicAction(progress),
    [progress],
  );

  return {
    isLoading,
    progress,
    hydrate,
    masteryPercent,
    masteryLabel,
    recommendedAction,
    markLessonComplete,
    recordQuizResult,
    recordPracticeResult,
  };
}
