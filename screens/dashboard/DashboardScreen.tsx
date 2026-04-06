import { View, Text, ScrollView } from 'react-native';
import { useLearning } from '../../hooks/useLearning';
import TopicStatCard from '../../components/dashboard/TopicStatCard';

export default function DashboardScreen({ grade }: any) {
  const { topicsProgress } = useLearning(grade);

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Dashboard - Grade {grade}
      </Text>

      {topicsProgress.map((topic: any) => (
        <TopicStatCard key={topic.id} topic={topic} />
      ))}
    </ScrollView>
  );
}
