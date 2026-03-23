import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function StudyPathScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Personal Study Path</Text>
      <Text style={styles.subtitle}>
        Based on your result, we recommend starting with these topics:
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>1. Numbers and Operations</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardText}>2. Fractions and Decimals</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardText}>3. Basic Algebra</Text>
      </View>

      <Pressable style={styles.button} onPress={() => router.push('/dashboard')}>
        <Text style={styles.buttonText}>Continue to Dashboard</Text>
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
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});