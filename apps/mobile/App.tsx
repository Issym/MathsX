cat > apps/mobile/App.tsx << 'EOF'
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LearningScreen from './screens/LearningScreen';
import PracticeScreen from './screens/practice/PracticeScreen';
import QuizScreen from './screens/quiz/QuizScreen';
import PracticeResultScreen from './screens/results/PracticeResultScreen';
import QuizResultScreen from './screens/results/QuizResultScreen';
import ReviewScreen from './screens/review/ReviewScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Learning">
        <Stack.Screen name="Learning" component={LearningScreen} />
        <Stack.Screen name="Practice" component={PracticeScreen} />
        <Stack.Screen name="Quiz" component={QuizScreen} />
        <Stack.Screen name="PracticeResult" component={PracticeResultScreen} />
        <Stack.Screen name="QuizResult" component={QuizResultScreen} />
        <Stack.Screen name="Review" component={ReviewScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
EOF