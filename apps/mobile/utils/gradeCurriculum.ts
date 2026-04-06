import { GRADE9_LESSONS } from '../data/grade9Lessons';
import { GRADE9_TOPIC_REGISTRY } from '../data/grade9TopicRegistry';

export type SupportedGrade = 'grade9' | 'grade10' | 'grade11' | 'grade12';

export type TopicMeta = {
  topicId: string;
  topicTitle: string;
  moduleKey?: string;
  moduleTitle?: string;
  orderIndex: number;
  strand?: string;
  assessmentWeight?: number;
};

export type LessonMeta = {
  id: string;
  lessonKey: string;
  topicId: string;
  topicTitle: string;
  title: string;
  orderIndex: number;
  durationMinutes: number;
  objectives: string[];
  conceptNotes: string[];
  workedExamples: {
    question: string;
    steps: string[];
    answer: string;
  }[];
};

function normaliseGrade(input?: string): SupportedGrade | null {
  const cleaned = (input ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (cleaned === 'grade9' || cleaned === 'g9' || cleaned === '9') return 'grade9';
  if (cleaned === 'grade10' || cleaned === 'g10' || cleaned === '10') return 'grade10';
  if (cleaned === 'grade11' || cleaned === 'g11' || cleaned === '11') return 'grade11';
  if (cleaned === 'grade12' || cleaned === 'g12' || cleaned === '12') return 'grade12';
  return null;
}

export function getSupportedGrade(input?: string): SupportedGrade | null {
  return normaliseGrade(input);
}

export function getGradeTitle(input?: string): string {
  const grade = normaliseGrade(input);
  if (!grade) return 'Unknown Grade';
  return grade.replace('grade', 'Grade ');
}

export function getTopicsForGrade(input?: string): TopicMeta[] {
  const grade = normaliseGrade(input);

  if (grade === 'grade9') {
    return [...GRADE9_TOPIC_REGISTRY].sort((a, b) => a.orderIndex - b.orderIndex);
  }

  return [];
}

export function getTopicForGrade(input?: string, topicId?: string): TopicMeta | null {
  const topics = getTopicsForGrade(input);
  return topics.find((item) => item.topicId === topicId) ?? null;
}

export function getLessonsForGradeTopic(input?: string, topicId?: string): LessonMeta[] {
  const grade = normaliseGrade(input);

  if (grade === 'grade9') {
    return GRADE9_LESSONS
      .filter((lesson) => lesson.topicId === topicId)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }

  return [];
}

export function getLessonForGradeTopic(
  input?: string,
  topicId?: string,
  lessonKey?: string,
): LessonMeta | null {
  const lessons = getLessonsForGradeTopic(input, topicId);
  return lessons.find((lesson) => lesson.lessonKey === lessonKey) ?? null;
}

export function getFirstLessonRoute(grade?: string, topicId?: string): string | null {
  const lessons = getLessonsForGradeTopic(grade, topicId);
  if (!lessons.length || !topicId || !grade) return null;
  return `/learn/${grade}/topic/${topicId}/lesson/${lessons[0].lessonKey}`;
}

export function groupTopicsByModule(input?: string): Array<{
  moduleKey: string;
  moduleTitle: string;
  topics: TopicMeta[];
}> {
  const topics = getTopicsForGrade(input);
  const bucket = new Map<string, { moduleKey: string; moduleTitle: string; topics: TopicMeta[] }>();

  for (const topic of topics) {
    const moduleKey = topic.moduleKey ?? 'general';
    const moduleTitle = topic.moduleTitle ?? 'General';

    if (!bucket.has(moduleKey)) {
      bucket.set(moduleKey, {
        moduleKey,
        moduleTitle,
        topics: [],
      });
    }

    bucket.get(moduleKey)!.topics.push(topic);
  }

  return Array.from(bucket.values()).map((group) => ({
    ...group,
    topics: group.topics.sort((a, b) => a.orderIndex - b.orderIndex),
  }));
}
