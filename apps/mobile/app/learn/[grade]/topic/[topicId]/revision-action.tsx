import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import EmptyTopicState from '../../../../../components/learning/EmptyTopicState';
import SectionCard from '../../../../../components/learning/SectionCard';
import TopicActionHero from '../../../../../components/learning/TopicActionHero';
import { getTopicRevisionPack, getTopicTitle } from '../../../../../utils/topicDataAccess';

export default function TopicRevisionActionScreen() {
  const { grade, topicId } = useLocalSearchParams<{ grade: string; topicId: string }>();
  const router = useRouter();

  const revision = getTopicRevisionPack(grade, topicId);
  const title = getTopicTitle(grade, topicId);

  if (!revision) {
    return (
      <View style={styles.centered}>
        <EmptyTopicState
          title="No revision pack loaded"
          message="This topic does not have a revision pack yet."
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.pageSubtitle}>Revision action path</Text>

      <TopicActionHero
        title="Revise this topic with focus"
        description={revision.recoveryMessage}
        primaryLabel="Return to Practice"
        onPrimaryPress={() => router.push(`/learn/${grade}/topic/${topicId}/practice-session`)}
      />

      <SectionCard title="Priority Actions">
        {revision.priorityActions.map((item, index) => (
          <Text key={`priority-${index}`} style={styles.bullet}>
            • {item}
          </Text>
        ))}
      </SectionCard>

      <SectionCard title="Rules Summary">
        {revision.rulesSummary.map((item, index) => (
          <Text key={`rule-${index}`} style={styles.bullet}>
            • {item}
          </Text>
        ))}
      </SectionCard>

      <SectionCard title="Common Mistakes">
        {revision.commonMistakes.map((item, index) => (
          <Text key={`mistake-${index}`} style={styles.bullet}>
            • {item}
          </Text>
        ))}
      </SectionCard>

      <View style={styles.buttonRow}>
        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push(`/learn/${grade}/topic/${topicId}`)}
        >
          <Text style={styles.secondaryButtonText}>Back to Topic</Text>
        </Pressable>

        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push(`/learn/${grade}/topic/${topicId}/progress`)}
        >
          <Text style={styles.primaryButtonText}>View Progress</Text>
        </Pressable>
      </View>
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
  bullet: {
    fontSize: 14,
    lineHeight: 20,
    color: '#334155',
    marginBottom: 6,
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
  primaryButton: {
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
});
