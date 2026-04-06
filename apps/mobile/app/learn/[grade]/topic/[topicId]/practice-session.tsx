import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import EmptyTopicState from '../../../../../components/learning/EmptyTopicState';
import PracticeAnswerCard from '../../../../../components/learning/PracticeAnswerCard';
import SectionCard from '../../../../../components/learning/SectionCard';
import { useTopicLearning } from '../../../../../hooks/useTopicLearning';
import { getTopicPracticeQuestions, getTopicTitle } from '../../../../../utils/topicDataAccess';

export default function TopicPracticeSessionScreen() {
  const { grade, topicId } = useLocalSearchParams<{ grade: string; topicId: string }>();
  const router = useRouter();
  const practice = getTopicPracticeQuestions(grade, topicId);
  const title = getTopicTitle(grade, topicId);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const { recordPracticeResult } = useTopicLearning(grade, topicId);

  const summary = useMemo(() => {
    const total = practice.length;
    const correct = practice.reduce((sum, item) => {
      const selected = (answers[item.id] ?? '').trim().toLowerCase();
      const expected = String(item.correctAnswer).trim().toLowerCase();
      return sum + (selected === expected ? 1 : 0);
    }, 0);

    return {
      total,
      correct,
      percent: total <= 0 ? 0 : Math.round((correct / total) * 100),
    };
  }, [practice, answers]);

  const submitPractice = async () => {
    await recordPracticeResult(summary.correct, summary.total);
    setSubmitted(true);
  };

  if (!practice.length) {
    return (
      <View style={styles.centered}>
        <EmptyTopicState
          title="No practice loaded"
          message="This topic does not have practice questions yet."
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.pageSubtitle}>Guided practice</Text>

      {!submitted ? (
        <>
          {practice.map((item, index) => (
            <SectionCard key={item.id} title={`Practice ${index + 1} • ${item.difficulty}`}>
              <Text style={styles.prompt}>{item.prompt}</Text>
              <TextInput
                value={answers[item.id] ?? ''}
                onChangeText={(value) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [item.id]: value,
                  }))
                }
                placeholder="Type your answer"
                placeholderTextColor="#8A97AB"
                style={styles.input}
              />
            </SectionCard>
          ))}

          <Pressable style={styles.primaryButton} onPress={submitPractice}>
            <Text style={styles.primaryButtonText}>Submit Practice</Text>
          </Pressable>
        </>
      ) : (
        <>
          <SectionCard title="Practice Result">
            <Text style={styles.bigScore}>{summary.percent}%</Text>
            <Text style={styles.resultText}>
              You got {summary.correct} out of {summary.total} correct.
            </Text>
          </SectionCard>

          {practice.map((item, index) => {
            const learnerAnswer = answers[item.id] ?? 'No answer given';
            const isCorrect =
              learnerAnswer.trim().toLowerCase() ===
              String(item.correctAnswer).trim().toLowerCase();

            return (
              <SectionCard key={item.id} title={`Review ${index + 1}`}>
                <Text style={styles.prompt}>{item.prompt}</Text>
                <Text style={[styles.reviewLine, isCorrect ? styles.correct : styles.incorrect]}>
                  Your answer: {learnerAnswer}
                </Text>
                <Text style={styles.reviewLine}>Correct answer: {item.correctAnswer}</Text>

                {!isCorrect ? (
                  <>
                    <PracticeAnswerCard
                      title="Diagnosis"
                      body={item.diagnosisMessage}
                    />
                    <PracticeAnswerCard
                      title="Retry Prompt"
                      body={item.retryPrompt}
                    />
                  </>
                ) : null}
              </SectionCard>
            );
          })}

          <View style={styles.buttonRow}>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => router.push(`/learn/${grade}/topic/${topicId}/revision-action`)}
            >
              <Text style={styles.secondaryButtonText}>Open Revision</Text>
            </Pressable>

            <Pressable
              style={styles.primaryButtonSmall}
              onPress={() => router.push(`/learn/${grade}/topic/${topicId}/progress`)}
            >
              <Text style={styles.primaryButtonText}>View Progress</Text>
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
  input: {
    borderWidth: 1,
    borderColor: '#D8E1EE',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0B1F3A',
    backgroundColor: '#F9FBFE',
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
