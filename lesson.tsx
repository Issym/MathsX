import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native'; 

import { useRouter } from 'expo-router'; 

import { colors, spacing, radius } from '../constants/theme'; 

import { sampleLesson } from '../data/lessons/sampleLesson'; 

import LessonSection from '../components/lesson/LessonSection'; 

import WorkedExampleCard from '../components/lesson/WorkedExampleCard'; 

 

export default function LessonScreen() { 

  const router = useRouter(); 

 

  return ( 

    <ScrollView style={styles.container} contentContainerStyle={styles.content}> 

      <Text style={styles.grade}>{sampleLesson.grade}</Text> 

      <Text style={styles.topic}>{sampleLesson.topic}</Text> 

      <Text style={styles.title}>{sampleLesson.title}</Text> 

 

      <LessonSection title="Lesson Objective"> 

        <Text style={styles.bodyText}>{sampleLesson.objective}</Text> 

      </LessonSection> 

 

      <LessonSection title="Why This Matters"> 

        <Text style={styles.bodyText}>{sampleLesson.whyItMatters}</Text> 

      </LessonSection> 

 

      <LessonSection title="Concept Explanation"> 

        {sampleLesson.conceptExplanation.map((item, index) => ( 

          <Text key={index} style={styles.bulletText}> 

            • {item} 

          </Text> 

        ))} 

      </LessonSection> 

 

      <LessonSection title="Worked Examples"> 

        {sampleLesson.workedExamples.map((example) => ( 

          <WorkedExampleCard 

            key={example.title} 

            title={example.title} 

            question={example.question} 

            steps={example.steps} 

          /> 

        ))} 

      </LessonSection> 

 

      <LessonSection title="Guided Understanding"> 

        {sampleLesson.guidedCheck.map((question, index) => ( 

          <View key={index} style={styles.guidedBox}> 

            <Text style={styles.guidedText}>{question}</Text> 

          </View> 

        ))} 

      </LessonSection> 

 

      <View style={styles.actionCard}> 

        <Text style={styles.actionTitle}>{sampleLesson.nextPracticeTitle}</Text> 

        <Text style={styles.actionSubtext}> 

          Continue into practice to reinforce what you have learned. 

        </Text> 

 

        <Pressable 

          style={styles.primaryButton} 

          onPress={() => router.push('/practice')} 

        > 

          <Text style={styles.primaryButtonText}>Go to Practice</Text> 

        </Pressable> 

 

        <Pressable 

          style={styles.secondaryButton} 

          onPress={() => router.push('/exam')} 

        > 

          <Text style={styles.secondaryButtonText}>Take Topic Test</Text> 

        </Pressable> 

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

  grade: { 

    color: colors.royalBlue, 

    fontWeight: '800', 

    fontSize: 14, 

    marginBottom: 6, 

  }, 

  topic: { 

    color: colors.gold, 

    fontWeight: '800', 

    fontSize: 14, 

    marginBottom: spacing.sm, 

  }, 

  title: { 

    color: colors.text, 

    fontSize: 28, 

    fontWeight: '900', 

    lineHeight: 36, 

    marginBottom: spacing.lg, 

  }, 

  bodyText: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

  }, 

  bulletText: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

    marginBottom: 6, 

  }, 

  guidedBox: { 

    backgroundColor: '#EEF2FF', 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.sm, 

  }, 

  guidedText: { 

    color: colors.text, 

    fontSize: 15, 

    fontWeight: '600', 

    lineHeight: 22, 

  }, 

  actionCard: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginTop: spacing.sm, 

  }, 

  actionTitle: { 

    color: colors.text, 

    fontSize: 18, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

  actionSubtext: { 

    color: colors.muted, 

    fontSize: 15, 

    lineHeight: 22, 

    marginBottom: spacing.md, 

  }, 

  primaryButton: { 

    backgroundColor: colors.green, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    alignItems: 'center', 

    marginBottom: spacing.sm, 

  }, 

  primaryButtonText: { 

    color: colors.white, 

    fontSize: 16, 

    fontWeight: '800', 

  }, 

  secondaryButton: { 

    backgroundColor: colors.royalBlue, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    alignItems: 'center', 

  }, 

  secondaryButtonText: { 

    color: colors.white, 

    fontSize: 16, 

    fontWeight: '800', 

  }, 

}); 