import { View, Text, Pressable } from 'react-native';

export default function TopicStatCard({ topic }: any) {
  const { name, mastery, weakAreas } = topic;
  return (
    <Pressable style={{ padding: 15, marginVertical: 5, borderWidth: 1, borderRadius: 10 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{name}</Text>
      <Text>Mastery: {mastery}</Text>
      {weakAreas.length > 0 && (
        <Text style={{ color: 'red' }}>
          Weak Areas: {weakAreas.join(', ')}
        </Text>
      )}
    </Pressable>
  );
}
