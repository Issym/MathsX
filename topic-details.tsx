import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native'; 

import { useLocalSearchParams, useRouter } from 'expo-router'; 

import { colors, spacing, radius } from '../constants/theme'; 

import { curriculumData } from '../data/curriculum/curriculumData'; 

 

export default function TopicDetailsScreen() { 

  const router = useRouter(); 

  const { topicId, grade } = useLocalSearchParams(); 

 

  const selectedGrade = 

    typeof grade === 'string' ? grade : 'Grade 10'; 

 

  const topics = 

    curriculumData[selectedGrade as keyof typeof curriculumData] || []; 

 

  const topic = topics.find((item) => item.id === topicId); 

 

  if (!topic) { 

    return ( 

      <View style={styles.container}> 

        <Text style={styles.title}>Topic not found</Text> 

      </View> 

    ); 

  } 

 

  return ( 

    <ScrollView style={styles.container} contentContainerStyle={styles.content}> 

      <Text style={styles.grade}>{selectedGrade}</Text> 

      <Text style={styles.title}>{topic.title}</Text> 

      <Text style={styles.subtitle}>{topic.subtitle}</Text> 

 

      <View style={styles.summaryCard}> 

        <Text style={styles.summaryTitle}>Topic Progress</Text> 

        <View style={styles.progressTrack}> 

          <View 

            style={[styles.progressFill, { width: `${topic.progress}%` }]} 

          /> 

        </View> 

        <Text style={styles.progressText}>{topic.progress}% Complete</Text> 

      </View> 

 

      {topic.modules.map((module) => ( 

        <View key={module.title} style={styles.moduleCard}> 

          <Text style={styles.moduleTitle}>{module.title}</Text> 

 

          {module.lessons.map((lesson) => ( 

            <Text key={lesson} style={styles.lessonItem}> 

              • {lesson} 

            </Text> 

          ))} 

        </View> 

      ))} 

 

      <Pressable 

        style={styles.button} 

        onPress={() => router.push('/lesson')} 

      > 

        <Text style={styles.buttonText}>Start Topic Lesson</Text> 

      </Pressable> 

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

    marginBottom: spacing.sm, 

  }, 

  title: { 

    fontSize: 28, 

    fontWeight: '900', 

    color: colors.text, 

    marginBottom: spacing.sm, 

  }, 

  subtitle: { 

    color: colors.muted, 

    fontSize: 15, 

    lineHeight: 22, 

    marginBottom: spacing.lg, 

  }, 

  summaryCard: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.lg, 

  }, 

  summaryTitle: { 

    fontSize: 17, 

    fontWeight: '800', 

    color: colors.text, 

    marginBottom: spacing.sm, 

  }, 

  progressTrack: { 

    height: 10, 

    backgroundColor: '#E2E8F0', 

    borderRadius: 999, 

    overflow: 'hidden', 

    marginBottom: spacing.sm, 

  }, 

  progressFill: { 

    height: '100%', 

    backgroundColor: colors.green, 

  }, 

  progressText: { 

    color: colors.text, 

    fontSize: 14, 

    fontWeight: '700', 

  }, 

  moduleCard: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.md, 

  }, 

  moduleTitle: { 

    color: colors.text, 

    fontWeight: '800', 

    fontSize: 17, 

    marginBottom: spacing.sm, 

  }, 

  lessonItem: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

  }, 

  button: { 

    backgroundColor: colors.royalBlue, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    alignItems: 'center', 

    marginTop: spacing.md, 

  }, 

  buttonText: { 

    color: colors.white, 

    fontSize: 16, 

    fontWeight: '800', 

  }, 

}); 