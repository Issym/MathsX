import { View, Text, Pressable } from 'react-native';

export default function QuizResultScreen({ route, navigation }: any) {
  const { score } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Quiz Complete</Text>

      <Text style={{ marginTop: 10 }}>
        Score: {score}%
      </Text>

      <Pressable onPress={() => navigation.navigate('Learning')}>
        <Text style={{ marginTop: 20 }}>Back to Topic</Text>
      </Pressable>
    </View>
  );
}
