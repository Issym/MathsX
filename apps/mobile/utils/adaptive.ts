export const prioritizeQuestions = (questions: any[], mistakes: any[]) => {
  if (!mistakes || mistakes.length === 0) return questions;

  const mistakeQuestions = questions.filter(q =>
    mistakes.some((m: any) => m.question === q.question)
  );

  const remaining = questions.filter(q =>
    !mistakes.some((m: any) => m.question === q.question)
  );

  return [...mistakeQuestions, ...remaining];
};
