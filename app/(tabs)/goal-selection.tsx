import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '../../context/AppContext';

const goals = [
  'Improve my maths marks',
  'Prepare for exams',
  'Understand topics better',
  'Build confidence in maths',
];

export default function GoalSelectionScreen() {
  const router = useRouter();
  const { setGoal } = useAppContext();

  const handleSelectGoal = (goal: string) => {
    setGoal(goal);
    router.push('/diagnostic-intro');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What do you want to achieve?</Text>
      <Text style={styles.subtitle}>
        Choose your main goal so MathsX can personalise your journey.
      </Text>

      {goals.map((goal) => (
        <Pressable
          key={goal}
          style={styles.card}
          onPress={() => handleSelectGoal(goal)}
        >
          <Text style={styles.cardText}>{goal}</Text>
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
    fontSize: 28,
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
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },
});