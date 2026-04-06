import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  lessonNumber: number;
  title: string;
  durationMinutes: number;
  onPress: () => void;
};

export default function LessonCard({
  lessonNumber,
  title,
  durationMinutes,
  onPress,
}: Props) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed ? styles.cardPressed : null]}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{lessonNumber}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{durationMinutes} min lesson</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E6ECF5',
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardPressed: {
    opacity: 0.92,
  },
  badge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#0B1F3A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#5B6B84',
  },
});
