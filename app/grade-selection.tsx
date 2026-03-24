import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '../context/AppContext';
import { Grade } from '../types';

const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

export default function GradeSelectionScreen() {
  const router = useRouter();
  const { setGrade } = useAppContext();

  const handleSelectGrade = (grade: Grade) => {
    setGrade(grade);
    router.push('/goal-selection');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Your Grade</Text>
      <Text style={styles.subtitle}>
        Select your current grade level to continue.
      </Text>

      {grades.map((grade) => (
        <Pressable
          key={grade}
          style={styles.card}
          onPress={() => handleSelectGrade(grade)}
        >
          <Text style={styles.cardText}>{grade}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 32,
  },
  card: {
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },
  cardText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});