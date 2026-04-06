import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  EMPTY_TOPIC_LEARNING_PROGRESS,
  TopicLearningProgress,
} from '../types/topicLearning';

function getTopicLearningKey(grade: string, topicId: string) {
  return `mathsx.${grade}.${topicId}.learningProgress`;
}

export async function loadTopicLearningProgress(
  grade: string,
  topicId: string,
): Promise<TopicLearningProgress> {
  const raw = await AsyncStorage.getItem(getTopicLearningKey(grade, topicId));

  if (!raw) {
    return {
      ...EMPTY_TOPIC_LEARNING_PROGRESS,
      topicId,
    };
  }

  try {
    const parsed = JSON.parse(raw) as TopicLearningProgress;
    return {
      ...EMPTY_TOPIC_LEARNING_PROGRESS,
      ...parsed,
      topicId,
      completedLessonKeys: Array.isArray(parsed.completedLessonKeys)
        ? parsed.completedLessonKeys
        : [],
    };
  } catch {
    return {
      ...EMPTY_TOPIC_LEARNING_PROGRESS,
      topicId,
    };
  }
}

export async function saveTopicLearningProgress(
  grade: string,
  topicId: string,
  progress: TopicLearningProgress,
) {
  await AsyncStorage.setItem(
    getTopicLearningKey(grade, topicId),
    JSON.stringify(progress),
  );
}
