import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  text: string;
  isSelected: boolean;
  onPress: () => void;
};

export default function QuizOptionCard({ text, isSelected, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, isSelected ? styles.selected : null, pressed ? styles.pressed : null]}>
      <Text style={[styles.text, isSelected ? styles.selectedText : null]}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#DDE6F2',
    marginBottom: 10,
  },
  selected: {
    backgroundColor: '#0B1F3A',
    borderColor: '#0B1F3A',
  },
  pressed: {
    opacity: 0.92,
  },
  text: {
    fontSize: 14,
    color: '#0B1F3A',
    fontWeight: '700',
    lineHeight: 20,
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
