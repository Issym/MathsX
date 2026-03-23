import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function LessonScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Basic Algebra</Text>
      <Text style={styles.subtitle}>Lesson 1: Understanding Variables</Text>

      <View style={styles.card}>
        <Text style={styles.paragraph}>
          In algebra, a variable is a letter that represents an unknown value.
        </Text>
        <Text style={styles.paragraph}>
          For example, in x + 3 = 7, the letter x stands for the number we need to find.
        </Text>
        <Text style={styles.paragraph}>
          To solve it, subtract 3 from both sides:
        </Text>
        <Text style={styles.example}>x + 3 = 7</Text>
        <Text style={styles.example}>x = 4</Text>
      </View>

      <Pressable style={styles.button} onPress={() => router.push('/practice')}>
        <Text style={styles.buttonText}>Start Practice</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#111827',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: '#93C5FD',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
  },
  paragraph: {
    color: '#CBD5E1',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 14,
  },
  example: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});