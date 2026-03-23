import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppContext } from '../../context/AppContext';

export default function DiagnosticResultScreen() {
  const router = useRouter();
  const { setDiagnosticLevel } = useAppContext();

  const handleContinue = () => {
    setDiagnosticLevel('Foundation');
    router.push('/study-path');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Result</Text>
      <Text style={styles.level}>Current Level: Foundation</Text>
      <Text style={styles.description}>
        MathsX has identified that you need support in core concepts before moving to more advanced topics.
      </Text>

      <Pressable style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>View My Study Path</Text>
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
  level: {
    fontSize: 22,
    color: '#60A5FA',
    textAlign: 'center',
    marginBottom: 18,
    fontWeight: '700',
  },
  description: {
    color: '#CBD5E1',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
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