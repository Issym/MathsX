import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function DailyCheckinScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Check-in</Text>
      <Text style={styles.subtitle}>
        How are you feeling about maths today?
      </Text>

      <Pressable style={styles.card}>
        <Text style={styles.cardText}>I feel confident</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardText}>I am trying my best</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardText}>I need extra support today</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => router.push('/progress')}>
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 28,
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
    textAlign: 'center',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});