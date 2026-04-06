import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  value: string;
  label: string;
};

export default function TopicStatCard({ value, label }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E6ECF5',
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0B1F3A',
    marginBottom: 4,
  },
  label: {
    fontSize: 13,
    color: '#5B6B84',
    fontWeight: '600',
  },
});
