import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native'; 

import { useRouter } from 'expo-router'; 

import { colors, spacing, radius } from '../../constants/theme'; 

import { useAppContext } from '../../context/AppContext'; 

 

export default function Dashboard() { 

  const router = useRouter(); 

  const { profile, weakTopics, startRevision } = useAppContext(); 

 

  return ( 

    <ScrollView style={styles.container} contentContainerStyle={styles.content}> 

      <Text style={styles.greeting}>Welcome back,</Text> 

      <Text style={styles.name}>{profile.fullName}</Text> 

 

      <View style={styles.card}> 

        <Text style={styles.sectionTitle}>Your Stats</Text> 

        <Text style={styles.stat}>🔥 Streak: {profile.streak} days</Text> 

        <Text style={styles.stat}>📊 Average: {profile.averageScore}%</Text> 

        <Text style={styles.stat}>🎓 Current Grade: {profile.grade}</Text> 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.sectionTitle}>Next Action</Text> 

 

        <Pressable 

          style={styles.primaryButton} 

          onPress={() => router.push('/topics')} 

        > 

          <Text style={styles.primaryButtonText}>Open Curriculum</Text> 

        </Pressable> 

 

        <Pressable 

          style={styles.secondaryButton} 

          onPress={() => router.push('/lesson')} 

        > 

          <Text style={styles.secondaryButtonText}>Continue Lesson</Text> 

        </Pressable> 

 

        <Pressable 

          style={styles.tertiaryButton} 

          onPress={() => router.push('/exam')} 

        > 

          <Text style={styles.tertiaryButtonText}>Start Exam</Text> 

        </Pressable> 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.sectionTitle}>Maths Lab</Text> 

 

        <Pressable 

          style={styles.labButton} 

          onPress={() => router.push('/graph-explorer')} 

        > 

          <Text style={styles.labButtonText}>Open Graph Explorer</Text> 

        </Pressable> 

 

        <Pressable 

          style={styles.labButton} 

          onPress={() => router.push('/maths-tools')} 

        > 

          <Text style={styles.labButtonText}>Open Maths Tools</Text> 

        </Pressable> 

      </View> 

 

      {weakTopics.length > 0 && ( 

        <View style={styles.weakBox}> 

          <Text style={styles.sectionTitle}>⚠ Weak Areas</Text> 

 

          {weakTopics.map((topic, index) => ( 

            <Text key={index} style={styles.weakItem}> 

              • {topic} 

            </Text> 

          ))} 

 

          <Pressable 

            style={styles.revisionButton} 

            onPress={() => { 

              startRevision(); 

              router.push('/practice'); 

            }} 

          > 

            <Text style={styles.revisionText}>Fix My Weakness</Text> 

          </Pressable> 

        </View> 

      )} 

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

  greeting: { 

    color: colors.muted, 

    fontSize: 16, 

    marginTop: spacing.sm, 

  }, 

  name: { 

    color: colors.text, 

    fontSize: 28, 

    fontWeight: '800', 

    marginBottom: spacing.lg, 

  }, 

  card: { 

    backgroundColor: colors.surface, 

    padding: spacing.md, 

    borderRadius: radius.md, 

    marginBottom: spacing.md, 

  }, 

  sectionTitle: { 

    color: colors.text, 

    fontWeight: '800', 

    fontSize: 18, 

    marginBottom: spacing.sm, 

  }, 

  stat: { 

    color: colors.text, 

    marginTop: 6, 

    fontSize: 15, 

  }, 

  primaryButton: { 

    backgroundColor: colors.royalBlue, 

    padding: spacing.md, 

    borderRadius: radius.md, 

    alignItems: 'center', 

    marginTop: spacing.sm, 

    marginBottom: spacing.sm, 

  }, 

  primaryButtonText: { 

    color: colors.white, 

    fontWeight: '800', 

    fontSize: 16, 

  }, 

  secondaryButton: { 

    backgroundColor: colors.green, 

    padding: spacing.md, 

    borderRadius: radius.md, 

    alignItems: 'center', 

    marginBottom: spacing.sm, 

  }, 

  secondaryButtonText: { 

    color: colors.white, 

    fontWeight: '800', 

    fontSize: 16, 

  }, 

  tertiaryButton: { 

    backgroundColor: colors.gold, 

    padding: spacing.md, 

    borderRadius: radius.md, 

    alignItems: 'center', 

  }, 

  tertiaryButtonText: { 

    color: colors.text, 

    fontWeight: '800', 

    fontSize: 16, 

  }, 

  labButton: { 

    backgroundColor: '#EEF2FF', 

    padding: spacing.md, 

    borderRadius: radius.md, 

    alignItems: 'center', 

    marginTop: spacing.sm, 

  }, 

  labButtonText: { 

    color: colors.royalBlue, 

    fontWeight: '800', 

    fontSize: 15, 

  }, 

  weakBox: { 

    backgroundColor: '#FFF7ED', 

    padding: spacing.md, 

    borderRadius: radius.md, 

  }, 

  weakItem: { 

    color: colors.text, 

    marginTop: 4, 

    fontSize: 15, 

  }, 

  revisionButton: { 

    backgroundColor: colors.gold, 

    marginTop: spacing.md, 

    padding: spacing.md, 

    borderRadius: radius.md, 

    alignItems: 'center', 

  }, 

  revisionText: { 

    fontWeight: '800', 

    color: colors.text, 

  }, 

}); 