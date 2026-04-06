// Grade 9 Exam Engine - Generates full exams across topics
import { AssessmentEngine } from '../assessment/AssessmentEngine';

export const ExamEngine = {
  generateExam(topics = ['Algebra','Geometry','Functions','Trigonometry','Statistics','Probability'], questionsPerTopic = 2) {
    let exam = [];
    topics.forEach(topic => {
      const quiz = AssessmentEngine.quizzes[topic];
      if (quiz) {
        exam.push(...quiz.slice(0, questionsPerTopic));
      }
    });
    return exam;
  },

  gradeExam(examAnswers) {
    let results = {};
    Object.keys(examAnswers).forEach(topic => {
      results[topic] = AssessmentEngine.markQuiz(topic, examAnswers[topic]);
    });
    return results;
  }
};
