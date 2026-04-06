// Import all engines and modules
import { Grade9Dashboard } from './src/grade9/dashboard/Dashboard';
import { MasteryEngine } from './src/grade9/mastery/MasteryEngine';
import { Recommendations } from './src/grade9/recommendations/Recommendations';
import { ExamEngine } from './src/grade9/exams/ExamEngine';
import { SampleExam } from './src/grade9/exams/SampleExam';

// --- Test Dashboard Progress ---
Grade9Dashboard.updateProgress('Algebra', 100);
Grade9Dashboard.updateProgress('Geometry', 50);
Grade9Dashboard.updateProgress('Functions', 80);
console.log("Overall Progress:", Grade9Dashboard.getOverallProgress());

// --- Test Mastery Engine ---
MasteryEngine.updateMastery('Algebra', 90);
MasteryEngine.updateMastery('Geometry', 60);
MasteryEngine.updateMastery('Functions', 85);
console.log("Weak Topics:", MasteryEngine.getWeakTopics());

// --- Test Recommendations ---
console.log("Revision Topics Suggested:", Recommendations.getRevisionTopics());
console.log("Practice Suggestion:", Recommendations.suggestPractice('Geometry'));

// --- Test Exam Engine ---
console.log("Sample Exam Questions:", SampleExam);

// --- Simulate Exam Answers ---
const learnerAnswers = {
  Algebra: ["x = 3", "(x + 2)(x + 4)"],
  Geometry: ["180°","12"],
  Functions: ["6","3"]
};

const examResults = ExamEngine.gradeExam(learnerAnswers);
console.log("Exam Results:", examResults);
