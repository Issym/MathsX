// Grade 9 Assessment Engine - Handles marking and scoring
import { AlgebraQuiz } from '../quizzes/AlgebraQuiz';
import { GeometryQuiz } from '../quizzes/GeometryQuiz';
import { FunctionsQuiz } from '../quizzes/FunctionsQuiz';
import { TrigonometryQuiz } from '../quizzes/TrigonometryQuiz';
import { StatisticsQuiz } from '../quizzes/StatisticsQuiz';
import { ProbabilityQuiz } from '../quizzes/ProbabilityQuiz';

export const AssessmentEngine = {
  quizzes: {
    Algebra: AlgebraQuiz,
    Geometry: GeometryQuiz,
    Functions: FunctionsQuiz,
    Trigonometry: TrigonometryQuiz,
    Statistics: StatisticsQuiz,
    Probability: ProbabilityQuiz
  },

  markQuiz(topic, learnerAnswers) {
    const quiz = this.quizzes[topic];
    if (!quiz) return 0;

    let score = 0;
    quiz.forEach((q, index) => {
      if (learnerAnswers[index] === q.correctOption) score += 1;
    });

    const percentage = (score / quiz.length) * 100;
    return percentage.toFixed(2);
  }
};
