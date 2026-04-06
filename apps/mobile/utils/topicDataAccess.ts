import { GRADE9_TOPIC_QUIZZES } from '../data/grade9TopicQuiz';
import { TOPIC_PRACTICE_QUESTIONS } from '../data/topicPractice';
import { GRADE9_REVISION } from '../data/grade9Revision';
import {
  getGradeTitle,
  getLessonsForGradeTopic,
  getSupportedGrade,
  getTopicForGrade,
  getTopicsForGrade,
} from './gradeCurriculum';

export function getTopicTitle(grade?: string, topicId?: string) {
  return getTopicForGrade(grade, topicId)?.topicTitle ?? 'Unknown Topic';
}

export function getTopicLessonCount(grade?: string, topicId?: string) {
  return getLessonsForGradeTopic(grade, topicId).length;
}

export function getTopicQuizQuestions(grade?: string, topicId?: string) {
  const supportedGrade = getSupportedGrade(grade);

  if (supportedGrade === 'grade9') {
    return GRADE9_TOPIC_QUIZZES.filter((item) => item.topicId === topicId);
  }

  return [];
}

export function getTopicPracticeQuestions(grade?: string, topicId?: string) {
  const supportedGrade = getSupportedGrade(grade);

  if (supportedGrade === 'grade9') {
    return TOPIC_PRACTICE_QUESTIONS.filter((item) => item.topicId === topicId);
  }

  return [];
}

export function getTopicRevisionPack(grade?: string, topicId?: string) {
  const supportedGrade = getSupportedGrade(grade);

  if (supportedGrade === 'grade9') {
    return GRADE9_REVISION.find((item) => item.topicId === topicId) ?? null;
  }

  return null;
}

export function getGradeTopicCount(grade?: string) {
  return getTopicsForGrade(grade).length;
}

export function getGradeDisplayLabel(grade?: string) {
  return getGradeTitle(grade);
}
