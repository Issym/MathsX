import { useState } from 'react'; 

import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native'; 

import { useRouter } from 'expo-router'; 

import { colors, spacing, radius } from '../../constants/theme'; 

import { grade10Exam } from '../../data/exams/grade10ExamData'; 

 

export default function ExamScreen() { 

  const router = useRouter(); 

  const [currentIndex, setCurrentIndex] = useState(0); 

  const [answers, setAnswers] = useState<Record<string, string>>({}); 

 

  const currentQuestion = grade10Exam[currentIndex]; 

  const totalQuestions = grade10Exam.length; 

  const isLastQuestion = currentIndex === totalQuestions - 1; 

 

  const handleSelectOption = (option: string) => { 

    setAnswers((prev) => ({ 

      ...prev, 

      [currentQuestion.id]: option, 

    })); 

  }; 

 

  const handleNext = () => { 

    if (!answers[currentQuestion.id]) { 

      return; 

    } 


    if (isLastQuestion) { 

      router.push({ 

        pathname: '/exam-results', 

        params: { 

          answers: JSON.stringify(answers), 

        }, 

      }); 

      return; 

    } 

 

    setCurrentIndex((prev) => prev + 1); 

  }; 

 

  return ( 

    <ScrollView contentContainerStyle={styles.container}> 

      <Text style={styles.title}>Grade 10 Exam</Text> 

      <Text style={styles.counter}> 

        Question {currentIndex + 1} of {totalQuestions} 

      </Text> 

 

      <View style={styles.questionCard}> 

        <Text style={styles.topic}>{currentQuestion.topic}</Text> 

        <Text style={styles.question}>{currentQuestion.question}</Text> 

      </View> 

 

      {currentQuestion.options.map((option) => { 

        const isSelected = answers[currentQuestion.id] === option; 

 

        return ( 

          <Pressable 

            key={option} 

            style={[styles.optionButton, isSelected && styles.selectedOption]} 

            onPress={() => handleSelectOption(option)} 

          > 

            <Text style={[styles.optionText, isSelected && styles.selectedOptionText]}> 

              {option} 

            </Text> 

          </Pressable> 

        ); 

      })} 

 

      <Pressable 

        style={[ 

          styles.nextButton, 

          !answers[currentQuestion.id] && styles.disabledButton, 

        ]} 

        onPress={handleNext} 

        disabled={!answers[currentQuestion.id]} 

      > 

        <Text style={styles.nextButtonText}> 

          {isLastQuestion ? 'Submit Exam' : 'Next Question'} 

        </Text> 

      </Pressable> 

    </ScrollView> 

  ); 

} 

 

const styles = StyleSheet.create({ 

  container: { 

    flexGrow: 1, 

    backgroundColor: colors.background, 

    padding: spacing.md, 

  }, 

  title: { 

    fontSize: 28, 

    fontWeight: '800', 

    color: colors.text, 

    marginBottom: spacing.sm, 

  }, 

  counter: { 

    fontSize: 15, 

    color: colors.muted, 

    marginBottom: spacing.lg, 

  }, 

  questionCard: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.lg, 

  }, 

  topic: { 

    fontSize: 14, 

    fontWeight: '700', 

    color: colors.royalBlue, 

    marginBottom: spacing.sm, 

  }, 

  question: { 

    fontSize: 20, 

    fontWeight: '700', 

    color: colors.text, 

    lineHeight: 28, 

  }, 

  optionButton: { 

    backgroundColor: colors.surface, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    marginBottom: spacing.sm, 

    borderWidth: 1, 

    borderColor: colors.border, 

  }, 

  selectedOption: { 

    backgroundColor: '#DBEAFE', 

    borderColor: colors.royalBlue, 

  }, 

  optionText: { 

    color: colors.text, 

    fontSize: 16, 

    fontWeight: '600', 

  }, 

  selectedOptionText: { 

    color: colors.royalBlue, 

  }, 

  nextButton: { 

    backgroundColor: colors.green, 

    borderRadius: radius.md, 

    padding: spacing.md, 

    alignItems: 'center', 

    marginTop: spacing.lg, 

  }, 

  disabledButton: { 

    opacity: 0.5, 

  }, 

  nextButtonText: { 

    color: colors.white, 

    fontSize: 16,  fontWeight: '800', 

  }, 

}); 