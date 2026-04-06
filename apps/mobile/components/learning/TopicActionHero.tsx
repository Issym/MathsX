import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  description: string;
  primaryLabel: string;
  onPrimaryPress: () => void;
};

export default function TopicActionHero({
  title,
  description,
  primaryLabel,
  onPrimaryPress,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      <Pressable style={styles.button} onPress={onPrimaryPress}>
        <Text style={styles.buttonText}>{primaryLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0B1F3A',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  description: {
    color: '#D7E2F2',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 14,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#C69214',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  buttonText: {
    color: '#0B1F3A',
    fontWeight: '800',
    fontSize: 14,
  },
});
