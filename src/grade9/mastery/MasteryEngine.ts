// Grade 9 Mastery Engine - Determines learner mastery per topic
export const MasteryEngine = {
  masteryScores: {},

  updateMastery(topic, score) {
    this.masteryScores[topic] = score;
  },

  getMastery(topic) {
    return this.masteryScores[topic] || 0;
  },

  getWeakTopics() {
    return Object.keys(this.masteryScores).filter(topic => this.masteryScores[topic] < 70);
  }
};
