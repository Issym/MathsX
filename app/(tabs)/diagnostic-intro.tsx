import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function DiagnosticIntroScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Before You Begin</Text>
      <Text style={styles.subtitle}>
        We will ask you a few maths questions to understand your current level.
      </Text>

      <Text style={styles.info}>
        This short diagnostic helps MathsX:
      </Text>
      <Text style={styles.bullet}>• identify your strengths</Text>
      <Text style={styles.bullet}>• detect learning gaps</Text>
      <Text style={styles.bullet}>• build your personal study path</Text>

      <Pressable style={styles.button} onPress={() => router.push('/diagnostic')}>
        <Text style={styles.buttonText}>Start Diagnostic</Text>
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
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 16,
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 28,
  },
  info: {
    color: '#FFFFFF',
    fontSize: 17,
    marginBottom: 14,
    textAlign: 'center',
    fontWeight: '600',
  },
  bullet: {
    color: '#CBD5E1',
    fontSize: 16,
    marginBottom: 10,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});