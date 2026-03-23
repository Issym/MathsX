import { Text, StyleSheet, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '../../context/AppContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile } = useAppContext();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <Text style={styles.subtitle}>Manage your MathsX account.</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{profile.fullName || 'Not set yet'}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{profile.email || 'Not set yet'}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Grade</Text>
        <Text style={styles.value}>{profile.grade || 'Not set yet'}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Goal</Text>
        <Text style={styles.value}>{profile.goal || 'Not set yet'}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Diagnostic Level</Text>
        <Text style={styles.value}>
          {profile.diagnosticLevel || 'Not set yet'}
        </Text>
      </View>

      <Pressable style={styles.button} onPress={() => router.push('/reminder-time')}>
        <Text style={styles.buttonText}>Set Reminder Time</Text>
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
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },
  label: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 6,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 18,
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