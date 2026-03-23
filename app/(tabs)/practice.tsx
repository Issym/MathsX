import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function PracticeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Practice</Text>
      <Text style={styles.question}>Solve for x: x + 5 = 9</Text>

      <Pressable style={styles.option} onPress={() => router.push('/quiz-result')}>
        <Text style={styles.optionText}>4</Text>
      </Pressable>

      <Pressable style={styles.option}>
        <Text style={styles.optionText}>3</Text>
      </Pressable>

      <Pressable style={styles.option}>
        <Text style={styles.optionText}>5</Text>
      </Pressable>

      <Pressable style={styles.option}>
        <Text style={styles.optionText}>6</Text>
      </Pressable>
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
    marginBottom: 24,
  },
  question: {
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: '600',
  },
  option: {
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
  },
});