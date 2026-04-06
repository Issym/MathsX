export const graphExamples = [ 

  { 

    id: 'line', 

    title: 'Straight Line', 

    equation: 'y = 2x + 1', 

    description: 

      'A straight-line graph has a constant gradient and crosses the y-axis at the intercept.', 

    features: [ 

      'Gradient: 2', 

      'Y-intercept: 1', 

      'Linear relationship', 

    ], 

  }, 

  { 

    id: 'parabola', 

    title: 'Parabola', 

    equation: 'y = x² - 4', 

    description: 

      'A parabola is a quadratic graph with a turning point and symmetry about a vertical line.', 

    features: [ 

      'Turning point: (0, -4)', 

      'Opens upward', 

      'X-intercepts: -2 and 2', 

    ], 

  }, 

  { 

    id: 'hyperbola', 

    title: 'Hyperbola', 

    equation: 'y = 1/x', 

    description: 

      'A hyperbola approaches the axes but does not touch them. It has asymptotic behavior.', 

    features: [ 

      'Asymptotes: x = 0 and y = 0', 

      'Two branches', 

      'Inverse relationship', 

    ], 

  }, 

]; 

 

STEP 2 — Create graph card component 

File 2 

Path: components/graph/GraphCard.tsx 
Action: Create new file 
Why: This gives each graph example a clean reusable card. 

Code 

import { View, Text, StyleSheet } from 'react-native'; 

import { colors, spacing, radius } from '../../constants/theme'; 

 

type GraphCardProps = { 

  title: string; 

  equation: string; 

  description: string; 

  features: string[]; 

}; 

 

export default function GraphCard({ 

  title, 

  equation, 

  description, 

  features, 

}: GraphCardProps) { 

  return ( 

    <View style={styles.card}> 

      <Text style={styles.title}>{title}</Text> 

      <Text style={styles.equation}>{equation}</Text> 

      <Text style={styles.description}>{description}</Text> 

 

      {features.map((feature) => ( 

        <Text key={feature} style={styles.feature}> 

          • {feature} 

        </Text> 

      ))} 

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

  equation: { 

    color: colors.royalBlue, 

    fontSize: 17, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

  description: { 

    color: colors.muted, 

    fontSize: 15, 

    lineHeight: 22, 

    marginBottom: spacing.sm, 

  }, 

  feature: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 24, 

  }, 

}); 