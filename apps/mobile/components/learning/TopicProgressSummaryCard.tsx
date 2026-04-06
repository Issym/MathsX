import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ActionPill from './ActionPill';

type Props = {
  masteryPercent: number;
  masteryLabel: string;
  completedLessons: number;
  totalLessons: number;
  lastQuizScorePercent: number | null;
  lastPracticeScorePercent: number | null;
};

export default function TopicProgressSummaryCard({
  masteryPercent,
  masteryLabel,
  completedLessons,
  totalLessons,
  lastQuizScorePercent,
  lastPracticeScorePercent,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.rowTop}>
        <Text style={styles.heading}>Topic Progress</Text>
        <ActionPill text={masteryLabel} />
      </View>

      <Text style={styles.percent}>{masteryPercent}%</Text>
      <Text style={styles.subtext}>
        Lessons completed: {completedLessons}/{totalLessons}
      </Text>

      <View style={styles.scoreRow}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>Last Quiz</Text>
          <Text style={styles.scoreValue}>
            {lastQuizScorePercent === null ? '—' : `${lastQuizScorePercent}%`}
          </Text>
        </View>

        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>Last Practice</Text>
          <Text style={styles.scoreValue}>
            {lastPracticeScorePercent === null ? '—' : `${lastPracticeScorePercent}%`}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E6ECF5',
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B1F3A',
  },
  percent: {
    marginTop: 12,
    fontSize: 30,
    fontWeight: '800',
    color: '#0B1F3A',
  },
  subtext: {
    marginTop: 4,
    fontSize: 14,
    color: '#5B6B84',
    marginBottom: 14,
  },
  scoreRow: {
    flexDirection: 'row',
    gap: 12,
  },
  scoreBox: {
    flex: 1,
    backgroundColor: '#F8FAFD',
    borderRadius: 14,
    padding: 12,
  },
  scoreLabel: {
    fontSize: 12,
    color: '#5B6B84',
    fontWeight: '800',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  scoreValue: {
    fontSize: 18,
    color: '#0B1F3A',
    fontWeight: '800',
  },
});
