import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function ReminderTimeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Reminder Time</Text>
      <Text style={styles.subtitle}>
        When should MathsX remind you to learn each day?
      </Text>

      <Pressable style={styles.card}>
        <Text style={styles.cardText}>07:00 AM</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardText}>03:00 PM</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardText}>06:00 PM</Text>
      </Pressable>

      <Pressable style={styles.card}>
        <Text style={styles.cardText}>08:00 PM</Text>
      </Pressable>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Save Reminder</Text>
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