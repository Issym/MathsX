import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { algebraQuestions } from '../../data/questions/algebra';
import { useLearning } from '../../hooks/useLearning';
import { useMistakes } from '../../hooks/useMistakes';

export default function QuizScreen({ navigation }: any) {
  const topicId = "grade9_algebra_intro";
  const { update } = useLearning(topicId);
  const { addMistake } = useMistakes(topicId);

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const current = algebraQuestions[index];

  const handleAnswer = (option: string) => {
    let newScore = score;

    if (option === current.answer) {
      newScore += 100 / algebraQuestions.length;
      setScore(newScore);
    } else {
      addMistake({
        question: current.question,
        selected: option,
        answer: current.answer
      });
    }

    if (index + 1 < algebraQuestions.length) {
      setIndex(index + 1);
    } else {
      const finalScore = Math.round(newScore);

      update({
        lastQuizScore: finalScore
      });

      navigation.navigate('QuizResult', {
        score: finalScore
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
