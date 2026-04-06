import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, radius } from '../../constants/theme';
import { useAppContext } from '../../context/AppContext';
import { curriculumData } from '../../data/curriculum/curriculumData';

const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

export default function Grade10ExamScreen() {
  const router = useRouter();
  const { profile, setGrade } = useAppContext();

  const currentGrade = profile.grade || 'Grade 10';
  const topics = curriculumData[currentGrade as keyof typeof curriculumData] || [];

  const getStatusColor = (status: string) => {
    if (status === 'current') return '#DBEAFE';
    if (status === 'open') return '#ECFDF5';
    if (status === 'locked') return '#F1F5F9';
    return colors.surface;
  };

  const getStatusText = (status: string) => {
    if (status === 'current') return 'Current';
    if (status === 'open') return 'Open';
    if (status === 'locked') return 'Locked';
    return '';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Curriculum Explorer</Text>
      <Text style={styles.subtitle}>
        Explore CAPS mathematics topics across Grades 9–12.
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.gradeRow}
      >
        {grades.map((grade) => {
          const selected = grade === currentGrade;
          return (
            <Pressable
              key={grade}
              style={[styles.gradePill, selected && styles.gradePillActive]}
              onPress={() => setGrade(grade)}
            >
              <Text style={[styles.gradePillText, selected && styles.gradePillTextActive]}>
                {grade}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {topics.map((topic) => (
        <Pressable
          key={topic.id}
          style={[styles.topicCard, { backgroundColor: getStatusColor(topic.status) }]}
          onPress={() =>
            router.push({
              pathname: '/topic-details',
              params: { topicId: topic.id, grade: currentGrade },
            })
          }
        >
          <View style={styles.topicTopRow}>
            <Text style={styles.topicTitle}>{topic.title}</Text>
            <Text style={styles.statusBadge}>{getStatusText(topic.status)}</Text>
          </View>

          <Text style={styles.topicSubtitle}>{topic.subtitle}</Text>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${topic.progress}%` }]} />
          </View>

          <Text style={styles.progressText}>{topic.progress}% Complete</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md },
  title: { fontSize: 28, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  subtitle: { color: colors.muted, fontSize: 15, marginBottom: spacing.lg },
  gradeRow: { paddingBottom: spacing.md },
  gradePill: {
    backgroundColor: colors.surface,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  gradePillActive: { backgroundColor: colors.royalBlue, borderColor: colors.royalBlue },
  gradePillText: { color: colors.text, fontWeight: '700' },
  gradePillTextActive: { color: colors.white },
  topicCard: { borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md },
  topicTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  topicTitle: { flex: 1, fontSize: 18, fontWeight: '800', color: colors.text, marginRight: spacing.sm },
  statusBadge: { color: colors.royalBlue, fontWeight: '800', fontSize: 13 },
  topicSubtitle: { color: colors.muted, fontSize: 14, marginTop: spacing.sm, marginBottom: spacing.md, lineHeight: 20 },
  progressTrack: { height: 10, backgroundColor: '#E2E8F0', borderRadius: 999, overflow: 'hidden', marginBottom: spacing.sm },
  progressFill: { height: '100%', backgroundColor: colors.green, borderRadius: 999 },
  progressText: { color: colors.text, fontSize: 13, fontWeight: '700' },
});