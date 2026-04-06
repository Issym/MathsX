import { View, Text, Pressable } from 'react-native';
import { useLearning } from '../hooks/useLearning';
import { getWeaknessLevel } from '../utils/weakness';
import { getRecommendation } from '../utils/recommendation';
import { shouldRevise } from '../utils/revision';

export default function LearningScreen({ navigation }: any) {
  const topicId = "grade9_algebra_intro";
  const { progress } = useLearning(topicId);

  if (!progress) {
    return <Text style={{ padding: 20 }}>Loading...</Text>;
  }

  const accuracy =
    (progress.practiceCorrect / Math.max(progress.practiceAttempts, 1)) * 100;

  const weakness = getWeaknessLevel(accuracy);
  const recommendation = getRecommendation(progress.mastery, accuracy);
  const revise = shouldRevise(progress.lastPracticed || 0);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Algebra Basics</Text>

      <Text>Mastery: {progress.mastery}</Text>
      <Text>Accuracy: {accuracy.toFixed(0)}%</Text>
      <Text>Level: {weakness}</Text>

      {revise && (
        <Text style={{ color: 'purple', marginTop: 10 }}>
          It’s time to revise this topic
        </Text>
      )}

      <Text style={{ marginTop: 10 }}>
        Recommendation: {recommendation}
      </Text>

      <Pressable onPress={() => navigation.navigate('Practice')}>
        <Text style={{ marginTop: 20 }}>Start Practice</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('Quiz')}>
        <Text style={{ marginTop: 20 }}>Start Quiz</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('Review')}>
        <Text style={{ marginTop: 20 }}>Review Mistakes</Text>
      </Pressable>
    </View>
  );
}
