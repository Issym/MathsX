import { ScrollView, StyleSheet, Text, View } from 'react-native'; 

import { colors, spacing, radius } from '../../constants/theme'; 

import { useAppContext } from '../../context/AppContext'; 

 

export default function ProfileScreen() { 

  const { profile } = useAppContext(); 

 

  return ( 

    <ScrollView style={styles.container} contentContainerStyle={styles.content}> 

      <Text style={styles.title}>My Profile</Text> 

      <Text style={styles.subtitle}> 

        Learner identity, preferences, and platform summary. 

      </Text> 

 

      <View style={styles.heroCard}> 

        <Text style={styles.heroName}>{profile.fullName}</Text> 

        <Text style={styles.heroGrade}>{profile.grade}</Text> 

        <Text style={styles.heroTag}> 

          MathsX Learner Profile 

        </Text> 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Learner Information</Text> 

        <Text style={styles.infoItem}>Name: {profile.fullName}</Text> 

        <Text style={styles.infoItem}>Current Grade: {profile.grade}</Text> 

        <Text style={styles.infoItem}>Average Score: {profile.averageScore}%</Text> 

        <Text style={styles.infoItem}>Current Streak: {profile.streak} days</Text> 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Learning Preferences</Text> 

        <Text style={styles.infoItem}>Primary Goal: Improve maths performance</Text> 

        <Text style={styles.infoItem}>Current Mode: Structured learning + revision</Text> 

        <Text style={styles.infoItem}>Reminder Schedule: Active</Text> 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Platform Summary</Text> 

        <Text style={styles.summaryText}> 

          MathsX is built to guide learners from diagnosis to mastery through 

          structured lessons, adaptive practice, revision, and exam preparation. 

        </Text> 

      </View> 

 

      <View style={styles.aboutCard}> 

        <Text style={styles.aboutTitle}>About MathsX</Text> 

        <Text style={styles.aboutText}> 

          MathsX is a CAPS-aligned mathematics learning platform designed for 

          Grades 9–12. It combines curriculum structure, teaching flow, 

          practice, exam readiness, and learner analytics in one unified system. 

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

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.md, 

  }, 

  heroName: { 

    color: colors.text, 

    fontSize: 26, 

    fontWeight: '900', 

    marginBottom: 6, 

  }, 

  heroGrade: { 

    color: colors.royalBlue, 

    fontSize: 16, 

    fontWeight: '800', 

    marginBottom: 6, 

  }, 

  heroTag: { 

    color: colors.muted, 

    fontSize: 14, 

    fontWeight: '600', 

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

  infoItem: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

  }, 

  summaryText: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

  }, 

  aboutCard: { 

    backgroundColor: '#EEF2FF', 

    borderRadius: radius.md, 

    padding: spacing.md, 

  }, 

  aboutTitle: { 

    color: colors.text, 

    fontSize: 18, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

  aboutText: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

  }, 

}); 