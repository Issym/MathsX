import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>MathsX Dashboard</Text>
      <Text style={styles.subtitle}>Welcome back. Let’s keep learning.</Text>

      <Pressable style={styles.card} onPress={() => router.push('/topics')}>
        <Text style={styles.cardTitle}>Topics</Text>
        <Text style={styles.cardText}>Explore your recommended maths topics</Text>
      </Pressable>

      <Pressable style={styles.card} onPress={() => router.push('/daily-checkin')}>
        <Text style={styles.cardTitle}>Daily Check-in</Text>
        <Text style={styles.cardText}>Start today with a short motivational check-in</Text>
      </Pressable>

      <Pressable style={styles.card} onPress={() => router.push('/progress')}>
        <Text style={styles.cardTitle}>Progress</Text>
        <Text style={styles.cardText}>Track your learning and performance</Text>
      </Pressable>

      <Pressable style={styles.card} onPress={() => router.push('/profile')}>
        <Text style={styles.cardTitle}>Profile</Text>
        <Text style={styles.cardText}>Manage your account and preferences</Text>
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
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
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
  },
});