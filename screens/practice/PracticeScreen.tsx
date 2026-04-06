import { useState, useEffect } from 'react';
import { View, Text, Pressable } from 'react-native';
import { algebraQuestions } from '../../data/questions/algebra';
import { useLearning } from '../../hooks/useLearning';
import { useMistakes } from '../../hooks/useMistakes';
import { prioritizeQuestions } from '../../utils/adaptive';

export default function PracticeScreen({ navigation }: any) {
  const topicId = "grade9_algebra_intro";
  const { progress, update } = useLearning(topicId);
  const { mistakes } = useMistakes(topicId);

  const [questions, setQuestions] = useState<any[]>([]);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);

  useEffect(() => {
    const ordered = prioritizeQuestions(algebraQuestions, mistakes);
    setQuestions(ordered);
  }, [mistakes]);

  if (questions.length === 0) {
    return <Text style={{ padding: 20 }}>Loading questions...</Text>;
  }

  const current = questions[index];

  const handleAnswer = (option: string) => {
    let newCorrect = correct;

    if (option === current.answer) {
      newCorrect++;
      setCorrect(newCorrect);
    }

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      update({
        practiceAttempts: progress.practiceAttempts + questions.length,
        practiceCorrect: progress.practiceCorrect + newCorrect,
        lastPracticed: Date.now()
      });

      navigation.navigate('PracticeResult', {
        correct: newCorrect,
        total: questions.length
      });
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>{current.question}</Text>

      {current.options.map((opt: string) => (
        <Pressable key={opt} onPress={() => handleAnswer(opt)}>
          <Text style={{ marginTop: 10 }}>{opt}</Text>
        </Pressable>
      ))}
    </View>
  );
}
