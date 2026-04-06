import { View, Text } from 'react-native';

export default function ReviewScreen({ route }: any) {
  const { mistakes } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Review Mistakes</Text>

      {mistakes.map((m: any, index: number) => (
        <View key={index} style={{ marginTop: 15 }}>
          <Text>Q: {m.question}</Text>
          <Text>Your Answer: {m.selected}</Text>
          <Text>Correct Answer: {m.answer}</Text>
        </View>
      ))}
    </View>
  );
}
