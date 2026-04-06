// Grade 9 Recommendations - Suggests revision based on performance
import { MasteryEngine } from '../mastery/MasteryEngine';

export const Recommendations = {
  getRevisionTopics() {
    const weakTopics = MasteryEngine.getWeakTopics();
    return weakTopics.length ? weakTopics : ['Algebra', 'Geometry', 'Functions', 'Trigonometry', 'Statistics', 'Probability'];
  },

  suggestPractice(topic) {
    return `We recommend extra practice on ${topic} to improve mastery.`;
  }
};
