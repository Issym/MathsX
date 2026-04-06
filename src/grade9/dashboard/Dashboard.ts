// Grade 9 Dashboard - Tracks learner progress across all topics
import { AlgebraLesson } from '../lessons/Algebra';
import { GeometryLesson } from '../lessons/Geometry';
import { FunctionsLesson } from '../lessons/Functions';
import { TrigonometryLesson } from '../lessons/Trigonometry';
import { StatisticsLesson } from '../lessons/Statistics';
import { ProbabilityLesson } from '../lessons/Probability';

export const Grade9Dashboard = {
  topics: [
    AlgebraLesson,
    GeometryLesson,
    FunctionsLesson,
    TrigonometryLesson,
    StatisticsLesson,
    ProbabilityLesson
  ],
  progress: {},
  
  updateProgress(topic, completedPercent) {
    this.progress[topic] = completedPercent;
  },

  getOverallProgress() {
    const totalTopics = this.topics.length;
    const completed = Object.values(this.progress).reduce((a,b)=>a+b,0);
    return (completed/totalTopics).toFixed(2);
  }
};
