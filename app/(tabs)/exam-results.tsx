import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native'; 

import { useLocalSearchParams, useRouter } from 'expo-router'; 

import { colors, spacing, radius } from '../../constants/theme'; 

import { grade10Exam } from '../../data/exams/grade10Exam'; 


export default function ExamResultsScreen() { 

  const router = useRouter(); 

  const params = useLocalSearchParams(); 

 

  const parsedAnswers = 

    typeof params.answers === 'string' ? JSON.parse(params.answers) : {}; 

 

  let score = 0; 

  const weakTopics: string[] = []; 

  const strongTopics: string[] = []; 

 

  grade10Exam.forEach((question) => { 

    if (parsedAnswers[question.id] === question.correct) { 

      score += 1; 

      if (!strongTopics.includes(question.topic)) { 

        strongTopics.push(question.topic); 

      } 

    } else { 

      if (!weakTopics.includes(question.topic)) { 

        weakTopics.push(question.topic); 

      } 

    } 

  }); 

 

  const percentage = Math.round((score / grade10Exam.length) * 100); 

 

  return ( 

    <ScrollView contentContainerStyle={styles.container}> 

      <Text style={styles.title}>Exam Results</Text> 

      <Text style={styles.score}>{percentage}%</Text> 

      <Text style={styles.subtext}> 

        You answered {score} out of {grade10Exam.length} questions correctly. 

      </Text> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Strengths</Text> 

        {strongTopics.length > 0 ? ( 

          strongTopics.map((topic) => ( 

            <Text key={topic} style={styles.itemText}> 

              • {topic} 

            </Text> 

          )) 

        ) : ( 

          <Text style={styles.itemText}>No strong topics captured yet.</Text> 

        )} 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Weak Areas</Text> 

        {weakTopics.length > 0 ? ( 

          weakTopics.map((topic) => ( 

            <Text key={topic} style={styles.itemText}> 

              • {topic} 

            </Text> 

          )) 

        ) : ( 

          <Text style={styles.itemText}>No weak areas detected.</Text> 

        )} 

      </View> 

 

      <View style={styles.card}> 

        <Text style={styles.cardTitle}>Improvement Plan</Text> 

        <Text style={styles.itemText}> 

          Review your weak topics, revisit the lesson explanations, and practise similar questions before attempting the exam again. 

        </Text> 

      </View> 

 

      <Pressable style={styles.button} onPress={() => router.push('/dashboard')}> 

        <Text style={styles.buttonText}>Back to Dashboard</Text> 

      </Pressable> 

    </ScrollView> 

  ); 

} 

 

const styles = StyleSheet.create({ 

  container: { 

    flexGrow: 1, 

    backgroundColor: colors.background, 

    padding: spacing.md, 

  }, 

  title: { 

    fontSize: 28, 

    fontWeight: '800', 

    color: colors.text, 

    marginBottom: spacing.sm, 

  }, 

  score: { 

    fontSize: 42, 

    fontWeight: '900', 

    color: colors.green, 

    marginBottom: spacing.sm, 

  }, 

  subtext: { 

    fontSize: 16, 

    color: colors.muted, 

    marginBottom: spacing.lg, 

  }, 

  card: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.md, 

  }, 

  cardTitle: { 

    fontSize: 18, 

    fontWeight: '800', 

    color: colors.text, 

    marginBottom: spacing.sm, 

  }, 

  itemText: { 

    fontSize: 15, 

    color: colors.text, 

    lineHeight: 24, 

  }, 

  button: { 

    backgroundColor: colors.royalBlue, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    alignItems: 'center', 

    marginTop: spacing.lg, 

  }, 

  buttonText: { 

    color: colors.white, 

    fontSize: 16, 

    fontWeight: '800', 

  }, 

});