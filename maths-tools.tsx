import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native'; 

import { colors, spacing, radius } from '../constants/theme'; 

 

const tools = [ 

  { 

    title: 'Scientific Calculator', 

    description: 'Perform standard and advanced mathematical calculations.', 

  }, 

  { 

    title: 'Maths Keyboard', 

    description: 'Insert fractions, roots, powers, symbols and expressions.', 

  }, 

  { 

    title: 'Formula Reference', 

    description: 'Quickly access important formulas and rules by topic.', 

  }, 

  { 

    title: 'Graph Board', 

    description: 'Explore graphs and visual mathematical relationships.', 

  }, 

  { 

    title: 'Working Board', 

    description: 'Use a structured workspace for rough work and solutions.', 

  }, 

]; 

 

export default function MathsToolsScreen() { 

  return ( 

    <ScrollView style={styles.container} contentContainerStyle={styles.content}> 

      <Text style={styles.title}>Maths Tools</Text> 

      <Text style={styles.subtitle}> 

        Essential mathematical tools built into MathsX to support learning, solving, and revision. 

      </Text> 

 

      {tools.map((tool) => ( 

        <View key={tool.title} style={styles.toolCard}> 

          <Text style={styles.toolTitle}>{tool.title}</Text> 

          <Text style={styles.toolDescription}>{tool.description}</Text> 

          <Pressable style={styles.toolButton}> 

            <Text style={styles.toolButtonText}>Open Tool</Text> 

          </Pressable> 

        </View> 

      ))} 

 

      <View style={styles.noteCard}> 

        <Text style={styles.noteTitle}>Platform Direction</Text> 

        <Text style={styles.noteText}> 

          The Maths Tools layer is designed to keep mathematical work inside the app, allowing learners to think, solve, explore, and revise in one environment. 

        </Text> 

      </View> 

    </ScrollView> 

  ); 

} 

 

const styles = StyleSheet.create({ 

  container: { 

    flex: 1, 

    backgroundColor: colors.background, 

  }, 

  content: { 

    padding: spacing.md, 

  }, 

  title: { 

    color: colors.text, 

    fontSize: 28, 

    fontWeight: '900', 

    marginBottom: spacing.sm, 

  }, 

  subtitle: { 

    color: colors.muted, 

    fontSize: 15, 

    lineHeight: 22, 

    marginBottom: spacing.lg, 

  }, 

  toolCard: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.md, 

  }, 

  toolTitle: { 

    color: colors.text, 

    fontSize: 18, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

  toolDescription: { 

    color: colors.muted, 

    fontSize: 15, 

    lineHeight: 22, 

    marginBottom: spacing.md, 

  }, 

  toolButton: { 

    backgroundColor: colors.royalBlue, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    alignItems: 'center', 

  }, 

  toolButtonText: { 

    color: colors.white, 

    fontSize: 15, 

    fontWeight: '800', 

  }, 

  noteCard: { 

    backgroundColor: '#EEF2FF', 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginTop: spacing.sm, 

  }, 

  noteTitle: { 

    color: colors.text, 

    fontSize: 17, 

    fontWeight: '800', 

    marginBottom: spacing.sm, 

  }, 

  noteText: { 

    color: colors.text, 

    fontSize: 15, 

    lineHeight: 22, 

  }, 

}); 