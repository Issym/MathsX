import { View, Text, StyleSheet } from 'react-native'; 

import { colors, spacing, radius } from '../../constants/theme'; 

 

type LessonSectionProps = { 

  title: string; 

  children: React.ReactNode; 

}; 

 

export default function LessonSection({ 

  title, 

  children, 

}: LessonSectionProps) { 

  return ( 

    <View style={styles.card}> 

      <Text style={styles.title}>{title}</Text> 

      <View>{children}</View> 

    </View> 

  ); 

} 

 

const styles = StyleSheet.create({ 

  card: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.md, 

  }, 

  title: { 

    color: colors.text, 

    fontSize: 18, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

}); 