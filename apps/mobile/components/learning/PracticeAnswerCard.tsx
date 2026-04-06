import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  body: string;
};

export default function PracticeAnswerCard({ title, body }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F8FAFD',
    borderRadius: 14,
    padding: 12,
    marginTop: 8,
  },
  title: {
    fontSize: 12,
    color: '#5B6B84',
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    color: '#334155',
  },
});
