import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'mathsx_mistakes';

export const saveMistakes = async (data: any) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
};

export const loadMistakes = async () => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : {};
};
