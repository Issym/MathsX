import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { grade10Exam } from '../../data/exams/grade10ExamData';

export default function ExamResultsScreen() {
  const { answers } = useLocalSearchParams();

  let parsedAnswers: { [key: string]: string } = {};

  try {
    parsedAnswers = answers ? JSON.parse(answers as string) : {};
  } catch {
    parsedAnswers = {};
  }

  let score = 0;

  (grade10Exam || []).forEach((q) => {
    if (parsedAnswers[q.id] === q.correct) {
      score++;
    }
  });

  const total = grade10Exam.length;
  const percentage = Math.round((score / total) * 100);

  const getFeedback = () => {
    if (percentage >= 80) return 'Excellent work!';
    if (percentage >= 50) return 'Good effort, keep improving.';
    return 'You need more practice. Focus on weak areas.';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exam Results</Text>

      <Text style={styles.score}>
        {score} / {total}
      </Text>

      <Text style={styles.percentage}>{percentage}%</Text>

      <Text style={styles.feedback}>{getFeedback()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  score: { fontSize: 24, marginBottom: 10 },
  percentage: { fontSize: 32, fontWeight: 'bold', color: '#2563eb' },
  feedback: { marginTop: 20, fontSize: 16 },
});