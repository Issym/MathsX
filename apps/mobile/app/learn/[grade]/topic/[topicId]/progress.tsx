import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import EmptyTopicState from '../../../../../components/learning/EmptyTopicState';
import TopicProgressSummaryCard from '../../../../../components/learning/TopicProgressSummaryCard';
import TopicStatCard from '../../../../../components/learning/TopicStatCard';
import { useTopicLearning } from '../../../../../hooks/useTopicLearning';
import { getTopicLessonCount, getTopicTitle } from '../../../../../utils/topicDataAccess';

export default function TopicProgressScreen() {
  const { grade, topicId } = useLocalSearchParams<{ grade: string; topicId: string }>();

  const title = getTopicTitle(grade, topicId);
  const totalLessons = getTopicLessonCount(grade, topicId);
  const { isLoading, progress, masteryPercent, masteryLabel } = useTopicLearning(grade, topicId);

  if (!topicId) {
    return (
      <View style={styles.centered}>
        <EmptyTopicState
          title="Topic not found"
          message="We could not load this topic progress view."
        />
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <Text style={styles.loadingText}>Loading topic progress...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.pageSubtitle}>Topic progress and mastery</Text>

      <TopicProgressSummaryCard
        masteryPercent={masteryPercent}
        masteryLabel={masteryLabel}
        completedLessons={progress.completedLessonKeys.length}
        totalLessons={totalLessons}
        lastQuizScorePercent={progress.lastQuizScorePercent}
        lastPracticeScorePercent={progress.lastPracticeScorePercent}
      />

      <View style={styles.statRow}>
        <TopicStatCard value={`${progress.quizAttempts}`} label="Quiz Attempts" />
        <TopicStatCard value={`${progress.practiceAttempts}`} label="Practice Attempts" />
      </View>

      <View style={styles.statRow}>
        <TopicStatCard value={`${progress.quizCorrect}`} label="Quiz Correct" />
        <TopicStatCard value={`${progress.practiceCorrect}`} label="Practice Correct" />
      </View>

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Why this matters</Text>
        <Text style={styles.noteText}>
          This screen helps the learner see whether the topic is only started, still developing,
          or becoming strong enough for mixed assessment and exam readiness.
        </Text>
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#F3F6FB',
  },
  loadingText: {
    fontSize: 15,
    color: '#0B1F3A',
    fontWeight: '700',
    textAlign: 'center',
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
  statRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E6ECF5',
    marginTop: 4,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 8,
  },
  noteText: {
    fontSize: 14,
    color: '#5B6B84',
    lineHeight: 20,
  },
});
