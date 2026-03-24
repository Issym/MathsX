import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '../../context/AppContext';
import { colors, spacing, radius, shadow } from '../../constants/theme';

function QuickAction({
  label,
  emoji,
  onPress,
  bgColor,
}: {
  label: string;
  emoji: string;
  onPress: () => void;
  bgColor: string;
}) {
  return (
    <Pressable style={[styles.quickAction, { backgroundColor: bgColor }]} onPress={onPress}>
      <Text style={styles.quickEmoji}>{emoji}</Text>
      <Text style={styles.quickLabel}>{label}</Text>
    </Pressable>
  );
}

function DayPill({
  day,
  active,
}: {
  day: string;
  active: boolean;
}) {
  return (
    <View style={styles.dayWrap}>
      <View style={[styles.dayCircle, active ? styles.dayCircleActive : styles.dayCircleInactive]}>
        <Text style={styles.dayCheck}>{active ? '✓' : ''}</Text>
      </View>
      <Text style={styles.dayText}>{day}</Text>
    </View>
  );
}

export default function DashboardScreen() {
  const router = useRouter();
  const { profile } = useAppContext();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning, {profile.fullName || 'Learner'}!</Text>
          <Text style={styles.streak}>🔥 Streak: {profile.streak} days</Text>
        </View>

        <View style={styles.scoreRing}>
          <View style={styles.scoreInner}>
            <Text style={styles.scoreValue}>{profile.averageScore}%</Text>
            <Text style={styles.scoreLabel}>Average</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Your Progress</Text>

      <View style={styles.progressCard}>
        <View style={styles.progressHeaderRow}>
          <Text style={styles.progressTitle}>{profile.grade || 'Grade 10'} Mathematics</Text>
          <Pressable>
            <Text style={styles.changeText}>Change</Text>
          </Pressable>
        </View>

        <View style={styles.progressBarTrack}>
          <View style={styles.progressBarFill} />
        </View>
        <Text style={styles.progressPercent}>68% Complete</Text>
      </View>

      <View style={styles.quickRow}>
        <QuickAction
          label="Learn"
          emoji="📘"
          bgColor="#1849A9"
          onPress={() => router.push('/topics')}
        />
        <QuickAction
          label="Practice"
          emoji="✏️"
          bgColor="#22C55E"
          onPress={() => router.push('/practice')}
        />
        <QuickAction
          label="Test"
          emoji="📋"
          bgColor="#F5B301"
          onPress={() => router.push('/quiz-result')}
        />
        <QuickAction
          label="Reports"
          emoji="📊"
          bgColor="#7C3AED"
          onPress={() => router.push('/progress')}
        />
      </View>

      <View style={styles.nextCard}>
        <Text style={styles.nextUp}>🎯 Next Up: Quadratic Equations</Text>
        <Text style={styles.nextSub}>Master the Formula Method</Text>

        <Pressable style={styles.continueButton} onPress={() => router.push('/lesson')}>
          <Text style={styles.continueButtonText}>Continue →</Text>
        </Pressable>
      </View>

      <View style={styles.goalHeader}>
        <Text style={styles.sectionTitle}>Weekly Goal</Text>
        <Text style={styles.goalCount}>4 of 5 days</Text>
      </View>

      <View style={styles.weekRow}>
        <DayPill day="Mon" active />
        <DayPill day="Tue" active />
        <DayPill day="Wed" active />
        <DayPill day="Thu" active />
        <DayPill day="Fri" active={false} />
        <DayPill day="Sat" active />
      </View>

      <View style={styles.streakCard}>
        <Text style={styles.streakCardTitle}>7 Days Strong! 🔥</Text>
        <Text style={styles.streakCardText}>
          Keep it up, you’re building great habits.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingTop: spacing.xl,
    paddingBottom: 40,
  },
  header: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...shadow,
  },
  greeting: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  streak: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  scoreRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.navy,
    borderWidth: 4,
    borderColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreValue: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '800',
  },
  scoreLabel: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: spacing.sm,
  },
  progressCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadow,
  },
  progressHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  changeText: {
    color: colors.royalBlue,
    fontSize: 15,
    fontWeight: '600',
  },
  progressBarTrack: {
    height: 12,
    backgroundColor: '#D1D5DB',
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    width: '68%',
    height: '100%',
    backgroundColor: colors.green,
    borderRadius: 999,
  },
  progressPercent: {
    color: colors.green,
    fontSize: 16,
    fontWeight: '700',
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: spacing.lg,
  },
  quickAction: {
    flex: 1,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickLabel: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  nextCard: {
    backgroundColor: colors.navy,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadow,
  },
  nextUp: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  nextSub: {
    color: '#DCE7FF',
    fontSize: 16,
    marginBottom: spacing.md,
  },
  continueButton: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  continueButtonText: {
    color: colors.navy,
    fontSize: 18,
    fontWeight: '800',
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  goalCount: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  dayWrap: {
    alignItems: 'center',
  },
  dayCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  dayCircleActive: {
    backgroundColor: colors.green,
  },
  dayCircleInactive: {
    backgroundColor: '#D1D5DB',
  },
  dayCheck: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
  dayText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '500',
  },
  streakCard: {
    backgroundColor: '#FFF7E6',
    borderRadius: radius.md,
    padding: spacing.md,
    ...shadow,
  },
  streakCardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 6,
  },
  streakCardText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
});