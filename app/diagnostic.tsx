import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function DiagnosticScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Diagnostic Test</Text>
      <Text style={styles.question}>What is 12 × 3?</Text>

      <Pressable style={styles.option} onPress={() => router.push('/diagnostic-result')}>
        <Text style={styles.optionText}>36</Text>
      </Pressable>

      <Pressable style={styles.option}>
        <Text style={styles.optionText}>24</Text>
      </Pressable>

      <Pressable style={styles.option}>
        <Text style={styles.optionText}>30</Text>
      </Pressable>

      <Pressable style={styles.option}>
        <Text style={styles.optionText}>42</Text>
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
    marginBottom: 28,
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