import { ScrollView, StyleSheet, Text, View } from 'react-native'; 

import { colors, spacing, radius } from '../../constants/theme'; 

import { useAppContext } from '../../context/AppContext'; 

 

export default function ProgressScreen() { 

  const { profile, weakTopics } = useAppContext(); 

 

  return ( 

    <ScrollView style={styles.container} contentContainerStyle={styles.content}> 

      <Text style={styles.title}>My Progress</Text> 

      <Text style={styles.subtitle}> 

        Track your learning consistency, scores, and topic growth. 

      </Text> 

 

      <View style={styles.heroCard}> 

        <Text style={styles.heroLabel}>Current Grade</Text> 

        <Text style={styles.heroValue}>{profile.grade}</Text> 

        <Text style={styles.heroSubtext}> 

          Your maths journey is actively being tracked and guided. 

        </Text> 

      </View> 

 

      <View style={styles.statsRow}> 

        <View style={styles.smallCard}> 

          <Text style={styles.smallLabel}>Average Score</Text> 

          <Text style={styles.smallValue}>{profile.averageScore}%</Text> 

        </View> 

 

        <View style={styles.smallCard}> 

          <Text style={styles.smallLabel}>Streak</Text> 

          <Text style={styles.smallValue}>{profile.streak} days</Text> 

        </View> 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Topic Completion</Text> 

 

        <View style={styles.progressGroup}> 

          <Text style={styles.progressLabel}>Algebra</Text> 

          <View style={styles.progressTrack}> 

            <View style={[styles.progressFill, { width: '78%' }]} /> 

          </View> 

          <Text style={styles.progressPercent}>78%</Text> 

        </View> 

 

        <View style={styles.progressGroup}> 

          <Text style={styles.progressLabel}>Functions</Text> 

          <View style={styles.progressTrack}> 

            <View style={[styles.progressFill, { width: '62%' }]} /> 

          </View> 

          <Text style={styles.progressPercent}>62%</Text> 

        </View> 

 

        <View style={styles.progressGroup}> 

          <Text style={styles.progressLabel}>Trigonometry</Text> 

          <View style={styles.progressTrack}> 

            <View style={[styles.progressFill, { width: '35%' }]} /> 

          </View> 

          <Text style={styles.progressPercent}>35%</Text> 

        </View> 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Recent Performance</Text> 

        <Text style={styles.performanceItem}>• Practice Session 1: 80%</Text> 

        <Text style={styles.performanceItem}>• Practice Session 2: 60%</Text> 

        <Text style={styles.performanceItem}>• Topic Test: 72%</Text> 

        <Text style={styles.performanceItem}>• Exam Readiness Check: 68%</Text> 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Weak Areas</Text> 

        {weakTopics.length > 0 ? ( 

          weakTopics.map((topic, index) => ( 

            <Text key={index} style={styles.performanceItem}> 

              • {topic} 

            </Text> 

          )) 

        ) : ( 

          <Text style={styles.emptyText}> 

            No weak areas captured yet. Keep learning to generate smart insights. 

          </Text> 

        )} 

      </View> 

 

      <View style={styles.insightCard}> 

        <Text style={styles.insightTitle}>Performance Insight</Text> 

        <Text style={styles.insightText}> 

          MathsX is tracking your growth and will continue recommending lessons, 

          practice, and revision based on your performance patterns. 

        </Text> 

      </View> 

    </ScrollView> 

  ); 

} 

 

const styles = StyleSheet.create({ 

  container: { 

    flex: 1, 

    backgroundColor: colors.background, 

  }, 

  content: { 

    padding: spacing.md, 

  }, 

  title: { 

    color: colors.text, 

    fontSize: 28, 

    fontWeight: '900', 

    marginBottom: spacing.sm, 

  }, 

  subtitle: { 

    color: colors.muted, 

    fontSize: 15, 

    lineHeight: 22, 

    marginBottom: spacing.lg, 

  }, 

  heroCard: { 

    backgroundColor: colors.royalBlue, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.md, 

  }, 

  heroLabel: { 

    color: '#DBEAFE', 

    fontSize: 13, 

    fontWeight: '700', 

    marginBottom: 6, 

  }, 

  heroValue: { 

    color: colors.white, 

    fontSize: 28, 

    fontWeight: '900', 

    marginBottom: spacing.sm, 

  }, 

  heroSubtext: { 

    color: colors.white, 

    fontSize: 15, 

    lineHeight: 22, 

  }, 

  statsRow: { 

    flexDirection: 'row', 

    gap: 12, 

    marginBottom: spacing.md, 

  }, 

  smallCard: { 

    flex: 1, 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

  }, 

  smallLabel: { 

    color: colors.muted, 

    fontSize: 13, 

    fontWeight: '700', 

    marginBottom: 6, 

  }, 

  smallValue: { 

    color: colors.text, 

    fontSize: 24, 

    fontWeight: '900', 

  }, 

  card: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.md, 

  }, 

  cardTitle: { 

    color: colors.text, 

    fontSize: 18, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

  progressGroup: { 

    marginBottom: spacing.md, 

  }, 

  progressLabel: { 

    color: colors.text, 

    fontSize: 15, 

    fontWeight: '700', 

    marginBottom: 6, 

  }, 

  progressTrack: { 

    height: 10, 

    backgroundColor: '#E2E8F0', 

    borderRadius: 999, 

    overflow: 'hidden', 

    marginBottom: 6, 

  }, 

  progressFill: { 

    height: '100%', 

    backgroundColor: colors.green, 

  }, 

  progressPercent: { 

    color: colors.text, 

    fontSize: 13, 

    fontWeight: '700', 

  }, 

  performanceItem: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

  }, 

  emptyText: { 

    color: colors.muted, 

    fontSize: 15, 

    lineHeight: 22, 

  }, 

  insightCard: { 

    backgroundColor: '#EEF2FF', 

    borderRadius: radius.md, 

    padding: spacing.md, 

  }, 

  insightTitle: { 

    color: colors.text, 

    fontSize: 18, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

  insightText: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 22, 

  }, 

}); 