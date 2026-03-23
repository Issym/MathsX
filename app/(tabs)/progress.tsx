import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ProgressScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Progress</Text>
      <Text style={styles.subtitle}>Track your maths journey.</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Lessons Completed</Text>
        <Text style={styles.cardValue}>4</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Practice Quizzes Done</Text>
        <Text style={styles.cardValue}>3</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Streak</Text>
        <Text style={styles.cardValue}>5 days</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Level</Text>
        <Text style={styles.cardValue}>Foundation</Text>
      </View>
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
    color: '#CBD5E1',
    fontSize: 16,
    marginBottom: 8,
  },
  cardValue: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
});