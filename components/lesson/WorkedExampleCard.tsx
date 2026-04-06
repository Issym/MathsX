import { View, Text, StyleSheet } from 'react-native'; 

import { colors, spacing, radius } from '../../constants/theme'; 

 

type WorkedExampleProps = { 

  title: string; 

  question: string; 

  steps: string[]; 

}; 

 

export default function WorkedExampleCard({ 

  title, 

  question, 

  steps, 

}: WorkedExampleProps) { 

  return ( 

    <View style={styles.card}> 

      <Text style={styles.title}>{title}</Text> 

      <Text style={styles.question}>{question}</Text> 

 

      {steps.map((step, index) => ( 

        <Text key={index} style={styles.step}> 

          {index + 1}. {step} 

        </Text> 

      ))} 

    </View> 

  ); 

} 

 

const styles = StyleSheet.create({ 

  card: { 

    backgroundColor: '#F8FAFC', 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.md, 

    borderWidth: 1, 

    borderColor: colors.border, 

  }, 

  title: { 

    color: colors.royalBlue, 

    fontSize: 16, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

  question: { 

    color: colors.text, 

    fontSize: 16, 

    fontWeight: '700', 

    marginBottom: spacing.sm, 

  }, 

  step: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

    marginBottom: 6, 

  }, 

}); 