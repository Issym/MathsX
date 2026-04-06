import { Tabs } from 'expo-router'; 

 

export default function TabsLayout() { 

  return ( 

    <Tabs screenOptions={{ headerShown: false }}> 

      <Tabs.Screen 

        name="dashboard" 

        options={{ title: 'Home' }} 

      /> 

      <Tabs.Screen 

        name="topics" 

        options={{ title: 'Curriculum' }} 

      /> 

      <Tabs.Screen 

        name="practice" 

        options={{ title: 'Practice' }} 

      /> 

      <Tabs.Screen 

        name="exam" 

        options={{ title: 'Exam' }} 

      /> 

      <Tabs.Screen 

        name="progress" 

        options={{ title: 'Progress' }} 

      /> 

      <Tabs.Screen 

        name="profile" 

        options={{ title: 'Profile' }} 

      /> 

    </Tabs> 

  ); 

}                          