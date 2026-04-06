import { View, Text, Pressable } from 'react-native';

export default function PracticeResultScreen({ route, navigation }: any) {
  const { correct, total } = route.params;

  const accuracy = (correct / total) * 100;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Practice Complete</Text>

      <Text style={{ marginTop: 10 }}>
        Score: {correct} / {total}
      </Text>

      <Text>
        Accuracy: {accuracy.toFixed(0)}%
      </Text>

      <Pressable onPress={() => navigation.navigate('Learning')}>
        <Text style={{ marginTop: 20 }}>Back to Topic</Text>
      </Pressable>
    </View>
  );
}
