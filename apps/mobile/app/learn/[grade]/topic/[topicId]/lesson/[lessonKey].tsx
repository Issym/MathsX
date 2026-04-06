import React from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  getGradeTitle,
  getLessonForGradeTopic,
  getLessonsForGradeTopic,
  getSupportedGrade,
  getTopicForGrade,
} from '../../../../../../utils/gradeCurriculum';

export default function GradeAwareLessonScreen() {
  const { grade, topicId, lessonKey } = useLocalSearchParams<{
    grade: string;
    topicId: string;
    lessonKey: string;
  }>();
  const router = useRouter();

  const supportedGrade = getSupportedGrade(grade);
  const topic = getTopicForGrade(grade, topicId);
  const lesson = getLessonForGradeTopic(grade, topicId, lessonKey);
  const allLessons = getLessonsForGradeTopic(grade, topicId);

  if (!supportedGrade || !topic || !lesson) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyTitle}>Lesson not available</Text>
        <Text style={styles.emptyText}>We could not load this lesson.</Text>
      </View>
    );
  }

  const currentIndex = allLessons.findIndex((item) => item.lessonKey === lesson.lessonKey);
  const nextLesson = currentIndex >= 0 ? allLessons[currentIndex + 1] : null;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.gradeLabel}>{getGradeTitle(grade)}</Text>
      <Text style={styles.topicTitle}>{topic.topicTitle}</Text>
      <Text style={styles.lessonTitle}>{lesson.title}</Text>
      <Text style={styles.lessonMeta}>
        Lesson {lesson.orderIndex} • {lesson.durationMinutes} min
      </Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Objectives</Text>
        {lesson.objectives.map((objective, index) => (
          <Text key={`objective-${index}`} style={styles.bullet}>
            • {objective}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Concept Notes</Text>
        {lesson.conceptNotes.map((note, index) => (
          <Text key={`note-${index}`} style={styles.note}>
            • {note}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Worked Examples</Text>
        {lesson.workedExamples.length === 0 ? (
          <Text style={styles.note}>No worked examples loaded yet.</Text>
        ) : (
          lesson.workedExamples.map((example, index) => (
            <View key={`example-${index}`} style={styles.exampleBox}>
              <Text style={styles.exampleQuestion}>{example.question}</Text>
              {example.steps.map((step, stepIndex) => (
                <Text key={`example-${index}-step-${stepIndex}`} style={styles.step}>
                  {stepIndex + 1}. {step}
                </Text>
              ))}
              <Text style={styles.answer}>Answer: {example.answer}</Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.buttonRow}>
        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push(`/learn/${supportedGrade}/topic/${topic.topicId}`)}
        >
          <Text style={styles.secondaryButtonText}>Back to Topic</Text>
        </Pressable>

        {nextLesson ? (
          <Pressable
            style={styles.primaryButton}
            onPress={() =>
              router.push(
                `/learn/${supportedGrade}/topic/${topic.topicId}/lesson/${nextLesson.lessonKey}`,
              )
            }
          >
            <Text style={styles.primaryButtonText}>Next Lesson</Text>
          </Pressable>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F6FB',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  gradeLabel: {
    fontSize: 12,
    color: '#C69214',
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  topicTitle: {
    fontSize: 14,
    color: '#5B6B84',
    fontWeight: '700',
    marginBottom: 6,
  },
  lessonTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 6,
  },
  lessonMeta: {
    fontSize: 13,
    color: '#5B6B84',
    marginBottom: 16,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E6ECF5',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 10,
  },
  bullet: {
    fontSize: 14,
    lineHeight: 20,
    color: '#334155',
    marginBottom: 5,
  },
  note: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5B6B84',
    marginBottom: 5,
  },
  exampleBox: {
    backgroundColor: '#F8FAFD',
    borderRadius: 14,
    padding: 12,
    marginTop: 6,
    marginBottom: 10,
  },
  exampleQuestion: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 8,
  },
  step: {
    fontSize: 14,
    lineHeight: 20,
    color: '#334155',
    marginBottom: 4,
  },
  answer: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '800',
    color: '#1E8E5A',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#E9EEF6',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#0B1F3A',
    fontWeight: '800',
    fontSize: 14,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#0B1F3A',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F6FB',
    padding: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: '#5B6B84',
    textAlign: 'center',
    lineHeight: 20,
  },
});
