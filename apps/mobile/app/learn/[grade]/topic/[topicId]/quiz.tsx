import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import EmptyTopicState from '../../../../../components/learning/EmptyTopicState';
import QuizOptionCard from '../../../../../components/learning/QuizOptionCard';
import SectionCard from '../../../../../components/learning/SectionCard';
import { useTopicLearning } from '../../../../../hooks/useTopicLearning';
import { getTopicQuizQuestions, getTopicTitle } from '../../../../../utils/topicDataAccess';

export default function TopicQuizScreen() {
  const { grade, topicId } = useLocalSearchParams<{ grade: string; topicId: string }>();
  const router = useRouter();
  const quiz = getTopicQuizQuestions(grade, topicId);
  const title = getTopicTitle(grade, topicId);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const { recordQuizResult } = useTopicLearning(grade, topicId);

  const summary = useMemo(() => {
    const total = quiz.length;
    const correct = quiz.reduce((sum, question) => {
      const selected = selectedAnswers[question.id];
      return sum + (selected === question.correctAnswer ? 1 : 0);
    }, 0);

    return {
      total,
      correct,
      percent: total <= 0 ? 0 : Math.round((correct / total) * 100),
    };
  }, [quiz, selectedAnswers]);

  const submitQuiz = async () => {
    await recordQuizResult(summary.correct, summary.total);
    setSubmitted(true);
  };

  if (!quiz.length) {
    return (
      <View style={styles.centered}>
        <EmptyTopicState
          title="No quiz loaded"
          message="This topic does not have quiz questions yet."
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.pageSubtitle}>Topic quiz</Text>

      {!submitted ? (
        <>
          {quiz.map((question, index) => (
            <SectionCard key={question.id} title={`Question ${index + 1}`}>
              <Text style={styles.prompt}>{question.prompt}</Text>

              {question.options.map((option) => (
                <QuizOptionCard
                  key={`${question.id}-${option}`}
                  text={option}
                  isSelected={selectedAnswers[question.id] === option}
                  onPress={() =>
                    setSelectedAnswers((prev) => ({
                      ...prev,
                      [question.id]: option,
                    }))
                  }
                />
              ))}
            </SectionCard>
          ))}

          <Pressable style={styles.primaryButton} onPress={submitQuiz}>
            <Text style={styles.primaryButtonText}>Submit Quiz</Text>
          </Pressable>
        </>
      ) : (
        <>
          <SectionCard title="Quiz Result">
            <Text style={styles.bigScore}>{summary.percent}%</Text>
            <Text style={styles.resultText}>
              You got {summary.correct} out of {summary.total} correct.
            </Text>
          </SectionCard>

          {quiz.map((question, index) => {
            const selected = selectedAnswers[question.id] ?? 'No answer selected';
            const isCorrect = selected === question.correctAnswer;

            return (
              <SectionCard key={question.id} title={`Review ${index + 1}`}>
                <Text style={styles.prompt}>{question.prompt}</Text>
                <Text style={[styles.reviewLine, isCorrect ? styles.correct : styles.incorrect]}>
                  Your answer: {selected}
                </Text>
                <Text style={styles.reviewLine}>Correct answer: {question.correctAnswer}</Text>
                <Text style={styles.explanation}>{question.explanation}</Text>
              </SectionCard>
            );
          })}

          <View style={styles.buttonRow}>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => router.push(`/learn/${grade}/topic/${topicId}`)}
            >
              <Text style={styles.secondaryButtonText}>Back to Topic</Text>
            </Pressable>

            <Pressable
              style={styles.primaryButtonSmall}
              onPress={() => router.push(`/learn/${grade}/topic/${topicId}/practice-session`)}
            >
              <Text style={styles.primaryButtonText}>Go to Practice</Text>
            </Pressable>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F6FB',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#F3F6FB',
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 6,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#5B6B84',
    marginBottom: 18,
  },
  prompt: {
    fontSize: 16,
    lineHeight: 24,
    color: '#0B1F3A',
    fontWeight: '800',
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#0B1F3A',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryButtonSmall: {
    flex: 1,
    backgroundColor: '#0B1F3A',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },
  bigScore: {
    fontSize: 36,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 6,
  },
  resultText: {
    fontSize: 14,
    color: '#5B6B84',
    lineHeight: 20,
  },
  reviewLine: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 6,
    color: '#334155',
  },
  correct: {
    color: '#1E8E5A',
    fontWeight: '800',
  },
  incorrect: {
    color: '#C0392B',
    fontWeight: '800',
  },
  explanation: {
    marginTop: 6,
    fontSize: 14,
    color: '#5B6B84',
    lineHeight: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#E9EEF6',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#0B1F3A',
    fontWeight: '800',
    fontSize: 15,
  },
});
