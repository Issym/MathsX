import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const topics = [
  {
    title: 'Numbers and Operations',
    description: 'Build confidence with basic number work and calculations.',
  },
  {
    title: 'Fractions and Decimals',
    description: 'Understand parts of numbers, place value, and conversions.',
  },
  {
    title: 'Basic Algebra',
    description: 'Learn variables, expressions, and simple equations.',
  },
];

export default function TopicsScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Topics</Text>
      <Text style={styles.subtitle}>
        Start with the recommended topics in your study path.
      </Text>

      {topics.map((topic) => (
        <Pressable
          key={topic.title}
          style={styles.card}
          onPress={() => router.push('/lesson')}
        >
          <Text style={styles.cardTitle}>{topic.title}</Text>
          <Text style={styles.cardText}>{topic.description}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0F172A',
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
    padding: 20,
    borderRadius: 18,
    marginBottom: 16,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  cardText: {
    color: '#CBD5E1',
    fontSize: 15,
    lineHeight: 22,
  },
});