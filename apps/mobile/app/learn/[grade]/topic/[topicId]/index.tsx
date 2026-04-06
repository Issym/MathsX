import React from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import LessonCard from '../../../../../components/navigation/LessonCard';
import {
  getFirstLessonRoute,
  getGradeTitle,
  getLessonsForGradeTopic,
  getSupportedGrade,
  getTopicForGrade,
} from '../../../../../utils/gradeCurriculum';

export default function TopicOverviewScreen() {
  const { grade, topicId } = useLocalSearchParams<{ grade: string; topicId: string }>();
  const router = useRouter();

  const supportedGrade = getSupportedGrade(grade);
  const topic = getTopicForGrade(grade, topicId);
  const lessons = getLessonsForGradeTopic(grade, topicId);
  const firstLessonRoute = getFirstLessonRoute(grade, topicId);

  if (!supportedGrade || !topic) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyTitle}>Topic not available</Text>
        <Text style={styles.emptyText}>We could not load this topic.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.gradeLabel}>{getGradeTitle(grade)}</Text>
      <Text style={styles.pageTitle}>{topic.topicTitle}</Text>
      <Text style={styles.pageSubtitle}>{topic.moduleTitle ?? 'Topic overview'}</Text>

      <View style={styles.heroCard}>
        <Text style={styles.heroTitle}>What you can do here</Text>
        <Text style={styles.heroText}>
          Open lessons in order, move topic by topic, and build a clean grade-aware study path.
        </Text>

        {firstLessonRoute ? (
          <Pressable style={styles.primaryButton} onPress={() => router.push(firstLessonRoute)}>
            <Text style={styles.primaryButtonText}>Start First Lesson</Text>
          </Pressable>
        ) : null}
      </View>

      <Text style={styles.sectionTitle}>Lessons</Text>

      {lessons.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No lessons loaded</Text>
          <Text style={styles.emptyText}>This topic has no lessons yet.</Text>
        </View>
      ) : (
        lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lessonNumber={lesson.orderIndex}
            title={lesson.title}
            durationMinutes={lesson.durationMinutes}
            onPress={() =>
              router.push(
                `/learn/${supportedGrade}/topic/${topic.topicId}/lesson/${lesson.lessonKey}`,
              )
            }
          />
        ))
      )}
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
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 6,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#5B6B84',
    marginBottom: 18,
  },
  heroCard: {
    backgroundColor: '#0B1F3A',
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  heroText: {
    color: '#D7E2F2',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 14,
  },
  primaryButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#C69214',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  primaryButtonText: {
    color: '#0B1F3A',
    fontWeight: '800',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 10,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E6ECF5',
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
