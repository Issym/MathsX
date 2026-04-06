import { QuestionItem } from '../../../types'; 

 

export const algebraQuestions: QuestionItem[] = [ 

  { 

    id: 'q1', 

    topic: 'Algebra', 

    question: 'Solve: 2x + 4 = 10', 

    options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'], 

    correct: 'x = 3', 

    explanation: '2x + 4 = 10, so 2x = 6, therefore x = 3.', 

  }, 

  { 

    id: 'q2', 

    topic: 'Algebra', 

    question: 'Solve: x² = 16', 

    options: ['x = 2', 'x = 4', 'x = ±4', 'x = 8'], 

    correct: 'x = ±4', 

    explanation: 'If x² = 16, then x can be 4 or -4 because both square to 16.', 

  }, 

  { 

    id: 'q3', 

    topic: 'Algebra', 

    question: 'Simplify: 3a + 2a', 

    options: ['5a', '6a', 'a', '32a'], 

    correct: '5a', 

    explanation: 'Like terms can be combined, so 3a + 2a = 5a.', 

  }, 

  { 

    id: 'q4', 

    topic: 'Algebra', 

    question: 'Factorise: x² + 5x + 6', 

    options: ['(x + 2)(x + 3)', '(x + 1)(x + 6)', '(x - 2)(x - 3)', '(x + 5)(x + 1)'], 

    correct: '(x + 2)(x + 3)', 

    explanation: 'The numbers 2 and 3 multiply to 6 and add to 5.', 

  }, 

  { 

    id: 'q5', 

     

          'Both terms have x.', 

          'Add the coefficients: 3 + 2 = 5.', 

          'Keep the variable x.', 

          'Final answer: 5x.', 

        ], 

      }, 

      { 

        title: 'Worked Example 2', 

        question: 'Simplify: 4a - a + 2', 

        steps: [ 

          '4a and -a are like terms.', 

          'Subtract coefficients: 4 - 1 = 3.', 

          'Keep the constant 2 separate.', 

          'Final answer: 3a + 2.', 

        ], 

      }, 

    ], 

    guidedCheck: [ 

      'What makes two terms like terms?', 

      'Can 3x and 3y be combined?', 

      'What happens to constants when simplifying expressions?', 

    ], 

    nextPracticeTitle: 'Practice Simplifying Expressions', 

  }, 

 

  { 

    id: 'g10-l-5', 

    grade: 'Grade 10', 

    topic: 'Algebra', 

    title: 'Quadratic equations by factorisation', 

    objective: 

      'By the end of this lesson, you will solve simple quadratic equations by factorising.', 

    whyItMatters: 

      'Quadratic equations appear in algebra, graph work, and many exam questions in senior mathematics.', 

    conceptExplanation: [ 

      'A quadratic equation has the highest power of 2 on the variable.', 

      'A common form is x² + bx + c = 0.', 

      'To solve by factorisation, rewrite the quadratic as two brackets.', 

      'Use the zero product rule after factorising.', 

    ], 

    workedExamples: [ 

      { 

        title: 'Worked Example 1', 

        question: 'Solve: x² + 5x + 6 = 0', 

        steps: [ 

          'Find two numbers that multiply to 6 and add to 5.', 

          'Those numbers are 2 and 3.', 

          'Factorise: (x + 2)(x + 3) = 0.', 

          'Set each bracket equal to zero.', 

          'x = -2 or x = -3.', 

        ], 

      }, 

      { 

        title: 'Worked Example 2', 

        question: 'Solve: x² - x - 6 = 0', 

        steps: [ 

          'Find two numbers that multiply to -6 and add to -1.', 

          'Those numbers are -3 and 2.', 

          'Factorise: (x - 3)(x + 2) = 0.', 

          'Set each bracket equal to zero.', 

          'x = 3 or x = -2.', 

        ], 

      }, 

    ], 

    guidedCheck: [ 

      'What two conditions do the chosen numbers need to satisfy?', 

      'Why do we set each factor equal to zero?', 

      'How do you check if your answers are correct?', 

    ], 

    nextPracticeTitle: 'Practice Quadratic Factorisation', 

  }, 

 

  { 

    id: 'g10-l-8', 

    grade: 'Grade 10', 

    topic: 'Functions and Graphs', 

    title: 'Straight-line graphs', 

    objective: 

      'By the end of this lesson, you will identify the gradient and y-intercept of a straight-line graph.', 

    whyItMatters: 

      'Straight-line graphs form the basis of function work and help learners interpret relationships visually.', 

    conceptExplanation: [ 

      'A straight-line graph can be written as y = mx + c.', 

      'The gradient m shows how steep the line is.', 

      'The y-intercept c shows where the graph crosses the y-axis.', 

      'Positive gradients rise from left to right, while negative gradients fall.', 

    ], 

    workedExamples: [ 

      { 

        title: 'Worked Example 1', 

        question: 'Find the gradient and y-intercept of y = 2x + 1', 

        steps: [ 

          'Compare the equation to y = mx + c.', 

          'The coefficient of x is 2, so the gradient is 2.', 

          'The constant is 1, so the y-intercept is 1.', 

        ], 

      }, 

      { 

        title: 'Worked Example 2', 

        question: 'Find the gradient and y-intercept of y = -3x + 4', 

        steps: [ 

          'Compare with y = mx + c.', 

          'The coefficient of x is -3, so the gradient is -3.', 

          'The constant is 4, so the y-intercept is 4.', 

        ], 

      }, 

    ], 

    guidedCheck: [ 

      'What does the gradient tell you about a graph?', 

      'Where do you find the y-intercept in the equation?', 

      'How can you tell if a line is increasing or decreasing?', 

    ], 

    nextPracticeTitle: 'Practice Straight-Line Graphs', 

  }, 

 

  { 

    id: 'g11-l-3', 

    grade: 'Grade 11', 

    topic: 'Functions', 

    title: 'Transformations of graphs', 

    objective: 

      'By the end of this lesson, you will describe simple vertical shifts and reflections of graphs.', 

    whyItMatters: 

      'Graph transformations help learners compare function families and understand how equations affect shape and position.', 

    conceptExplanation: [ 

      'Adding a constant outside the function shifts the graph up or down.', 

      'A negative sign in front of the function reflects the graph across the x-axis.', 

      'Transformations change the position or orientation of a graph without changing its overall type.', 

    ], 

    workedExamples: [ 

      { 

        title: 'Worked Example 1', 

        question: 'Describe the change from y = x² to y = x² + 3', 

        steps: [ 

          'The +3 is outside the function.', 

          'This moves the graph upward by 3 units.', 

        ], 

      }, 

      { 

        title: 'Worked Example 2', 

        question: 'Describe the change from y = x² to y = -x²', 

        steps: [ 

          'The negative sign is in front of the function.', 

          'This reflects the graph across the x-axis.', 

        ], 

      }, 

    ], 

    guidedCheck: [ 

      'What happens when you add a number outside a function?', 

      'What does a negative sign in front of a function do?', 

      'Does a transformation change the family of the graph?', 

    ], 

    nextPracticeTitle: 'Practice Graph Transformations', 

  }, 

 

  { 

    id: 'g11-l-8', 

    grade: 'Grade 11', 

    topic: 'Trigonometry', 

    title: 'Trig identities', 

    objective: 

      'By the end of this lesson, you will use basic trigonometric identities to simplify expressions.', 

    whyItMatters: 

      'Trig identities are essential for solving equations, proving relationships, and preparing for Grade 12 trigonometry.', 

    conceptExplanation: [ 

      'A trigonometric identity is a relationship that is always true.', 

      'One important identity is sin²θ + cos²θ = 1.', 

      'Identities can be used to simplify or transform trig expressions.', 

    ], 

    workedExamples: [ 

      { 

        title: 'Worked Example 1', 

        question: 'Simplify: 1 - sin²θ', 

        steps: [ 

          'Use the identity sin²θ + cos²θ = 1.', 

          'Rearrange to get 1 - sin²θ = cos²θ.', 

          'Final answer: cos²θ.', 

        ], 

      }, 

      { 

        title: 'Worked Example 2', 

        question: 'Simplify: (sin²θ + cos²θ) + 2', 

        steps: [ 

          'Use the identity sin²θ + cos²θ = 1.', 

          'Substitute 1 into the expression.', 

          '1 + 2 = 3.', 

        ], 

      }, 

    ], 

    guidedCheck: [ 

      'What makes an identity different from an equation?', 

      'Which trig identity is most commonly used?', 

      'Why is rearranging identities useful?', 

    ], 

    nextPracticeTitle: 'Practice Trig Identities', 

  }, 

 

  { 

    id: 'g12-l-1', 

    grade: 'Grade 12', 

    topic: 'Calculus', 

    title: 'Derivative rules', 

    objective: 

      'By the end of this lesson, you will apply basic derivative rules to differentiate algebraic expressions.', 

    whyItMatters: 

      'Differentiation is central to Grade 12 mathematics and is used in graph analysis, optimisation, and exam problem solving.', 

    conceptExplanation: [ 

      'The derivative measures the rate of change of a function.', 

      'For xⁿ, the derivative is nxⁿ⁻¹.', 

      'Constants differentiate to zero.', 

      'Terms are differentiated one by one.', 

    ], 

    workedExamples: [ 

      { 

        title: 'Worked Example 1', 

        question: 'Differentiate: y = x³', 

        steps: [ 

          'Use the power rule.', 

          'Bring the exponent down: 3x².', 

          'Final answer: 3x².', 

        ], 

      }, 

      { 

        title: 'Worked Example 2', 

        question: 'Differentiate: y = 2x² + 5', 

        steps: [ 

          'Differentiate 2x² using the power rule: 4x.', 

          'Differentiate the constant 5: 0.', 

          'Final answer: 4x.', 

        ], 

      }, 

    ], 

    guidedCheck: [ 

      'What happens to constants when differentiating?', 

      'How do you differentiate x⁴?', 

      'Why is differentiation useful in graph work?', 

    ], 

    nextPracticeTitle: 'Practice Basic Differentiation', 

  }, 

 

  { 

    id: 'g12-l-4', 

    grade: 'Grade 12', 

    topic: 'Functions', 

    title: 'Inverse functions', 

    objective: 

      'By the end of this lesson, you will identify and interpret the inverse of a simple function.', 

    whyItMatters: 

      'Inverse functions deepen understanding of function relationships and appear in advanced graph and function work.', 

    conceptExplanation: [ 

      'An inverse function reverses the effect of the original function.', 

      'To find an inverse, swap x and y and solve for y.', 

      'A function must be one-to-one over the relevant domain for an inverse to exist cleanly.', 

    ], 

    workedExamples: [ 

      { 

        title: 'Worked Example 1', 

        question: 'Find the inverse of y = x + 4', 

        steps: [ 

          'Swap x and y: x = y + 4.', 

          'Solve for y: y = x - 4.', 

          'So the inverse is f⁻¹(x) = x - 4.', 

        ], 

      }, 

      { 

        title: 'Worked Example 2', 

        question: 'Check if f(x) = x + 4 and f⁻¹(x) = x - 4 are inverses', 

        steps: [ 

          'Substitute one into the other.', 

          'f(f⁻¹(x)) = (x - 4) + 4 = x.', 

          'Because the result is x, the inverse is correct.', 

        ], 

      }, 

    ], 

    guidedCheck: [ 

      'What is the first step in finding an inverse?', 

      'Why do we swap x and y?', 

      'How can we check if an inverse is correct?', 

    ], 

    nextPracticeTitle: 'Practice Inverse Functions', 

  }, 

]; 