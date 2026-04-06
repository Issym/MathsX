import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import TopicCard from '../../../components/navigation/TopicCard';
import { getGradeTitle, getSupportedGrade, groupTopicsByModule } from '../../../utils/gradeCurriculum';

export default function GradeTopicsScreen() {
  const { grade } = useLocalSearchParams<{ grade: string }>();
  const router = useRouter();

  const supportedGrade = getSupportedGrade(grade);
  const grouped = groupTopicsByModule(grade);

  if (!supportedGrade) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyTitle}>Grade not available</Text>
        <Text style={styles.emptyText}>This grade has not been wired yet.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>{getGradeTitle(grade)}</Text>
      <Text style={styles.pageSubtitle}>Full topic navigation</Text>

      {grouped.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No topics loaded</Text>
          <Text style={styles.emptyText}>This grade does not have topic data yet.</Text>
        </View>
      ) : (
        grouped.map((group) => (
          <View key={group.moduleKey} style={styles.moduleBlock}>
            <Text style={styles.moduleTitle}>{group.moduleTitle}</Text>

            {group.topics.map((topic) => (
              <TopicCard
                key={topic.topicId}
                title={topic.topicTitle}
                subtitle={`Strand: ${topic.strand ?? 'general'}`}
                metaRight={`Topic ${topic.orderIndex}`}
                onPress={() =>
                  router.push(`/learn/${supportedGrade}/topic/${topic.topicId}`)
                }
              />
            ))}
          </View>
        ))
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
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 6,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#5B6B84',
    marginBottom: 18,
  },
  moduleBlock: {
    marginBottom: 16,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 10,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E6ECF5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F6FB',
    padding: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: '#5B6B84',
    textAlign: 'center',
    lineHeight: 20,
  },
});
