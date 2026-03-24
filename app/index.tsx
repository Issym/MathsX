import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import PrimaryButton from '../components/ui/PrimaryButton';
import { colors, spacing } from '../constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        Maths<Text style={styles.logoX}>X</Text>
      </Text>

      <Text style={styles.title}>Welcome to MathsX</Text>
      <Text style={styles.subtitle}>
        Your Mathematics Learning Programme
      </Text>
      <Text style={styles.subtext}>
        Structured. Stepwise. Results-driven.
      </Text>

      <View style={styles.buttons}>
        <PrimaryButton label="Get Started" onPress={() => router.push('/signup')} />
      </View>

      <Text style={styles.login} onPress={() => router.push('/login')}>
        I already have an account
      </Text>

      <Text style={styles.footer}>Proudly made for South African learners</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.navy,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  logo: {
    color: colors.white,
    fontSize: 46,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  logoX: {
    color: colors.gold,
  },
  title: {
    color: colors.white,
    fontSize: 40,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    color: colors.gold,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtext: {
    color: '#CBD5E1',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 50,
  },
  buttons: {
    marginBottom: spacing.lg,
  },
  login: {
    color: colors.white,
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 50,
  },
  footer: {
    color: '#CBD5E1',
    textAlign: 'center',
    fontSize: 14,
  },
});