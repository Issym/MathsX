import { ScrollView, StyleSheet, Text, View } from 'react-native'; 

import { colors, spacing, radius } from '../constants/theme'; 

import { graphExamples } from '../data/graphs/graphExamples'; 

import GraphCard from '../components/graph/GraphCard'; 

 

export default function GraphExplorerScreen() { 

  return ( 

    <ScrollView style={styles.container} contentContainerStyle={styles.content}> 

      <Text style={styles.title}>Graph Explorer</Text> 

      <Text style={styles.subtitle}> 

        Learn how different function graphs behave and what features to look for. 

      </Text> 

 

      <View style={styles.demoBoard}> 

        <Text style={styles.boardTitle}>Coordinate Plane Demo</Text> 

        <View style={styles.graphArea}> 

          <View style={styles.verticalAxis} /> 

          <View style={styles.horizontalAxis} /> 

          <Text style={styles.axisLabelX}>x</Text> 

          <Text style={styles.axisLabelY}>y</Text> 

        </View> 

        <Text style={styles.boardNote}> 

          This demo board introduces graph space. In later versions, learners will plot and interact directly. 

        </Text> 

      </View> 

 

      {graphExamples.map((graph) => ( 

        <GraphCard 

          key={graph.id} 

          title={graph.title} 

          equation={graph.equation} 

          description={graph.description} 

          features={graph.features} 

        /> 

      ))} 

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

  demoBoard: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.lg, 

  }, 

  boardTitle: { 

    color: colors.text, 

    fontSize: 18, 

    fontWeight: '800', 

    marginBottom: spacing.md, 

  }, 

  graphArea: { 

    height: 260, 

    borderWidth: 1, 

    borderColor: colors.border, 

    borderRadius: radius.md, 

    position: 'relative', 

    backgroundColor: '#FFFFFF', 

    marginBottom: spacing.md, 

    overflow: 'hidden', 

  }, 

  verticalAxis: { 

    position: 'absolute', 

    left: '50%', 

    top: 0, 

    bottom: 0, 

    width: 2, 

    backgroundColor: colors.text, 

  }, 

  horizontalAxis: { 

    position: 'absolute', 

    top: '50%', 

    left: 0, 

    right: 0, 

    height: 2, 

    backgroundColor: colors.text, 

  }, 

  axisLabelX: { 

    position: 'absolute', 

    right: 12, 

    top: '52%', 

    color: colors.text, 

    fontWeight: '800', 

  }, 

  axisLabelY: { 

    position: 'absolute', 

    left: '52%', 

    top: 12, 

    color: colors.text, 

    fontWeight: '800', 

  }, 

  boardNote: { 

    color: colors.muted, 

    fontSize: 14, 

    lineHeight: 21, 

  }, 

}); 