import { CurriculumMap } from '../../types'; 

 

export const curriculumData: CurriculumMap = { 

  'Grade 9': [ 

    { 

      id: 'g9-topic-1', 

      title: 'Numbers, Operations and Relationships', 

      subtitle: 'Integers, fractions, exponents, number fluency', 

      progress: 65, 

      status: 'current', 

      modules: [ 

        { 

          id: 'g9-mod-1', 

          title: 'Integers and Fractions', 

          description: 'Build strong foundations in signed numbers and fractions.', 

          lessons: [ 

            { id: 'g9-l-1', title: 'Adding and subtracting integers', objective: 'Work confidently with signed numbers.' }, 

            { id: 'g9-l-2', title: 'Multiplying and dividing integers', objective: 'Apply sign rules correctly.' }, 

            { id: 'g9-l-3', title: 'Working with fractions', objective: 'Add, subtract, multiply and divide fractions.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g9-topic-2', 

      title: 'Patterns, Functions and Algebra', 

      subtitle: 'Expressions, equations and algebraic reasoning', 

      progress: 48, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g9-mod-2', 

          title: 'Algebra Basics', 

          description: 'Introduce expressions and simple equations.', 

          lessons: [ 

            { id: 'g9-l-4', title: 'Collecting like terms', objective: 'Simplify expressions correctly.' }, 

            { id: 'g9-l-5', title: 'Expanding brackets', objective: 'Use distributive law accurately.' }, 

            { id: 'g9-l-6', title: 'Solving simple equations', objective: 'Solve equations step by step.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g9-topic-3', 

      title: 'Functions and Graphs', 

      subtitle: 'Coordinate planes, tables and graph interpretation', 

      progress: 20, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g9-mod-3', 

          title: 'Graph Foundations', 

          description: 'Understand the coordinate plane and graph behavior.', 

          lessons: [ 

            { id: 'g9-l-7', title: 'The coordinate plane', objective: 'Read and label axes correctly.' }, 

            { id: 'g9-l-8', title: 'Plotting points', objective: 'Locate points accurately.' }, 

            { id: 'g9-l-9', title: 'Reading simple graphs', objective: 'Interpret graph meaning confidently.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g9-topic-4', 

      title: 'Space and Shape', 

      subtitle: 'Geometry, angles and properties of shapes', 

      progress: 0, 

      status: 'locked', 

      modules: [ 

        { 

          id: 'g9-mod-4', 

          title: 'Geometry Foundations', 

          description: 'Angles, triangles and properties of shapes.', 

          lessons: [ 

            { id: 'g9-l-10', title: 'Types of angles', objective: 'Identify and compare angle types.' }, 

            { id: 'g9-l-11', title: 'Triangles and quadrilaterals', objective: 'Understand shape properties.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g9-topic-5', 

      title: 'Data Handling and Probability', 

      subtitle: 'Charts, averages and basic probability', 

      progress: 0, 

      status: 'locked', 

      modules: [ 

        { 

          id: 'g9-mod-5', 

          title: 'Data and Chance', 

          description: 'Interpret data and understand basic probability.', 

          lessons: [ 

            { id: 'g9-l-12', title: 'Mean, median and mode', objective: 'Calculate common averages.' }, 

            { id: 'g9-l-13', title: 'Basic probability', objective: 'Use probability language and simple calculations.' }, 

          ], 

        }, 

      ], 

    }, 

  ], 

 

  'Grade 10': [ 

    { 

      id: 'g10-topic-1', 

      title: 'Algebra', 

      subtitle: 'Expressions, equations and inequalities', 

      progress: 68, 

      status: 'current', 

      modules: [ 

        { 

          id: 'g10-mod-1', 

          title: 'Algebraic Expressions', 

          description: 'Simplify, expand and factorise expressions.', 

          lessons: [ 

            { id: 'g10-l-1', title: 'Simplifying expressions', objective: 'Write expressions in simplest form.' }, 

            { id: 'g10-l-2', title: 'Expanding brackets', objective: 'Use distributive law accurately.' }, 

            { id: 'g10-l-3', title: 'Factorising basics', objective: 'Break expressions into factors.' }, 

          ], 

        }, 

        { 

          id: 'g10-mod-2', 

          title: 'Equations and Inequalities', 

          description: 'Solve equations and compare algebraic quantities.', 

          lessons: [ 

            { id: 'g10-l-4', title: 'Linear equations', objective: 'Solve linear equations correctly.' }, 

            { id: 'g10-l-5', title: 'Quadratic equations', objective: 'Solve simple quadratics by factorisation.' }, 

            { id: 'g10-l-6', title: 'Basic inequalities', objective: 'Solve and interpret inequalities.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: '10-topic-2', 

      title: 'Functions and Graphs', 

      subtitle: 'Linear, quadratic and hyperbolic functions', 

      progress: 42, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g10-mod-3', 

          title: 'Function Basics', 

          description: 'Understand function notation and common graphs.', 

          lessons: [ 

            { id: 'g10-l-7', title: 'Function notation', objective: 'Interpret and use function notation.' }, 

            { id: 'g10-l-8', title: 'Straight-line graphs', objective: 'Interpret gradient and intercept.' }, 

            { id: 'g10-l-9', title: 'Parabolas', objective: 'Recognise quadratic graph features.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g10-topic-3', 

      title: 'Number Patterns and Sequences', 

      subtitle: 'Patterns, arithmetic sequences and nth term', 

      progress: 35, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g10-mod-4', 

          title: 'Sequences', 

          description: 'Find, describe and use numeric patterns.', 

          lessons: [ 

            { id: 'g10-l-10', title: 'Arithmetic sequences', objective: 'Find common differences and terms.' }, 

            { id: 'g10-l-11', title: 'Nth term', objective: 'Generalise patterns with formulas.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g10-topic-4', 

      title: 'Trigonometry', 

      subtitle: 'Right-angle trig and applications', 

      progress: 18, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g10-mod-5', 

          title: 'Trig Ratios', 

          description: 'Apply sine, cosine and tangent.', 

          lessons: [ 

            { id: 'g10-l-12', title: 'Sine, cosine and tangent', objective: 'Use basic trig ratios correctly.' }, 

            { id: 'g10-l-13', title: 'Solving right triangles', objective: 'Find missing sides and angles.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g10-topic-5', 

      title: 'Euclidean Geometry', 

      subtitle: 'Angles, triangles and reasoning', 

      progress: 0, 

      status: 'locked', 

      modules: [ 

        { 

          id: 'g10-mod-6', 

          title: 'Geometry Foundations', 

          description: 'Reason with geometric properties and theorems.', 

          lessons: [ 

            { id: 'g10-l-14', title: 'Parallel lines', objective: 'Use angle relationships in geometry.' }, 

            { id: 'g10-l-15', title: 'Triangles', objective: 'Apply triangle properties and theorems.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g10-topic-6', 

      title: 'Statistics and Probability', 

      subtitle: 'Data handling and chance', 

      progress: 0, 

      status: 'locked', 

      modules: [ 

        { 

          id: 'g10-mod-7', 

          title: 'Statistics', 

          description: 'Read, organise and interpret data.', 

          lessons: [ 

            { id: 'g10-l-16', title: 'Measures of central tendency', objective: 'Interpret data using averages.' }, 

            { id: 'g10-l-17', title: 'Probability basics', objective: 'Calculate simple probabilities.' }, 

          ], 

        }, 

      ], 

    }, 

  ], 

 

  'Grade 11': [ 

    { 

      id: 'g11-topic-1', 

      title: 'Functions', 

      subtitle: 'Families, transformations and interpretation', 

      progress: 58, 

      status: 'current', 

      modules: [ 

        { 

          id: 'g11-mod-1', 

          title: 'Function Families', 

          description: 'Study common graph types and behavior.', 

          lessons: [ 

            { id: 'g11-l-1', title: 'Linear and quadratic functions', objective: 'Compare function families.' }, 

            { id: 'g11-l-2', title: 'Hyperbolic functions', objective: 'Interpret hyperbolic graph behavior.' }, 

            { id: 'g11-l-3', title: 'Transformations', objective: 'Recognise shifts and reflections.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g11-topic-2', 

      title: 'Algebra and Equations', 

      subtitle: 'Manipulation, solving and inequalities', 

      progress: 40, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g11-mod-2', 

          title: 'Advanced Algebra', 

          description: 'Strengthen algebra fluency.', 

          lessons: [ 

            { id: 'g11-l-4', title: 'Factorisation techniques', objective: 'Use advanced factorisation strategies.' }, 

            { id: 'g11-l-5', title: 'Equation solving', objective: 'Solve a wider range of equations.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g11-topic-3', 

      title: 'Sequences and Series', 

      subtitle: 'Arithmetic and geometric development', 

      progress: 30, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g11-mod-3', 

          title: 'Series', 

          description: 'Understand sequence patterns and sums.', 

          lessons: [ 

            { id: 'g11-l-6', title: 'Arithmetic sequences', objective: 'Generalise arithmetic patterns.' }, 

            { id: 'g11-l-7', title: 'Geometric sequences', objective: 'Use ratios in sequence growth.' }, 

          ],    }, 

      ], 

    }, 

    { 

      id: 'g11-topic-4', 

      title: 'Trigonometry', 

      subtitle: 'Trig identities and equations', 

      progress: 22, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g11-mod-4', 

          title: 'Advanced Trig', 

          description: 'Develop trig reasoning beyond right triangles.', 

          lessons: [ 

            { id: 'g11-l-8', title: 'Trig identities', objective: 'Use identities to simplify expressions.' }, 

            { id: 'g11-l-9', title: 'Trig equations', objective: 'Solve equations involving trig functions.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g11-topic-5', 

      title: 'Analytical Geometry', 

      subtitle: 'Coordinate methods and lines', 

      progress: 0, 

      status: 'locked', 

      modules: [ 

        { 

          id: 'g11-mod-5', 

          title: 'Coordinate Geometry', 

          description: 'Use formulas in the coordinate plane.', 

          lessons: [ 

            { id: 'g11-l-10', title: 'Gradient and line equations', objective: 'Use line formulas correctly.' }, 

            { id: 'g11-l-11', title: 'Distance and midpoint', objective: 'Apply key analytical geometry tools.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g11-topic-6', 

      title: 'Statistics and Probability', 

      subtitle: 'Data interpretation and uncertainty', 

      progress: 0, 

      status: 'locked', 

      modules: [ 

        { 

          id: 'g11-mod-6', 

          title: 'Statistics', 

          description: 'Analyse data and probability models.', 

          lessons: [ 

            { id: 'g11-l-12', title: 'Data representation', objective: 'Interpret and present data correctly.' }, 

            { id: 'g11-l-13', title: 'Probability rules', objective: 'Apply probability logic to events.' }, 

          ], 

        }, 

      ], 

    }, 

  ], 

 

  'Grade 12': [ 

    { 

      id: 'g12-topic-1', 

      title: 'Calculus', 

      subtitle: 'Differentiation and graph applications', 

      progress: 50, 

      status: 'current', 

      modules: [ 

        { 

          id: 'g12-mod-1', 

          title: 'Differentiation', 

          description: 'Use derivatives in graphs and applications.', 

          lessons: [ 

            { id: 'g12-l-1', title: 'Derivative rules', objective: 'Differentiate correctly using standard rules.' }, 

            { id: 'g12-l-2', title: 'Stationary points', objective: 'Interpret turning points using calculus.' }, 

            { id: 'g12-l-3', title: 'Applications of calculus', objective: 'Solve graph-based calculus problems.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g12-topic-2', 

      title: 'Functions', 

      subtitle: 'Advanced graph interpretation', 

      progress: 45, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g12-mod-2', 

          title: 'Advanced Functions', 

          description: 'Work with higher-level function relationships.', 

          lessons: [ 

            { id: 'g12-l-4', title: 'Inverse functions', objective: 'Understand inverse relationships.' }, 

            { id: 'g12-l-5', title: 'Composite functions', objective: 'Use function composition correctly.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g12-topic-3', 

      title: 'Algebra and Equations', 

      subtitle: 'Final exam algebra mastery', 

      progress: 38, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g12-mod-3', 

          title: 'Exam Algebra', 

          description: 'Strengthen algebra for final exams.', 

          lessons: [ 

            { id: 'g12-l-6', title: 'Equations and inequalities', objective: 'Solve exam-standard algebraic problems.' }, 

            { id: 'g12-l-7', title: 'Algebra fluency', objective: 'Manipulate expressions with speed and accuracy.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g12-topic-4', 

      title: 'Trigonometry', 

      subtitle: 'Advanced trig identities and equations', 

      progress: 25, 

      status: 'open', 

      modules: [ 

        { 

          id: 'g12-mod-4', 

          title: 'Advanced Trigonometry', 

          description: 'Prepare trig work for final assessment.', 

          lessons: [ 

            { id: 'g12-l-8', title: 'Trig identities', objective: 'Prove and apply trig identities.' }, 

            { id: 'g12-l-9', title: 'Trig equations', objective: 'Solve higher-level trig equations.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g12-topic-5', 

      title: 'Analytical Geometry', 

      subtitle: 'Coordinate and circle geometry', 

      progress: 0, 

      status: 'locked', 

      modules: [ 

        { 

          id: 'g12-mod-5', 

          title: 'Coordinate Geometry', 

          description: 'Use coordinate tools in exam contexts.', 

          lessons: [ 

            { id: 'g12-l-10', title: 'Straight lines and circles', objective: 'Apply coordinate geometry to advanced questions.' }, 

          ], 

        }, 

      ], 

    }, 

    { 

      id: 'g12-topic-6', 

      title: 'Statistics and Probability', 

      subtitle: 'Interpretation, trends and exam data', 

      progress: 0, 

      status: 'locked', 

      modules: [ 

        { 

          id: 'g12-mod-6', 

          title: 'Final Statistics', 

          description: 'Use data and probability confidently.', 

          lessons: [ 

            { id: 'g12-l-11', title: 'Statistics review', objective: 'Analyse data clearly in exam settings.' }, 

            { id: 'g12-l-12', title: 'Probability review', objective: 'Apply probability rules in structured questions.' }, 

          ], 

        }, 

      ], 

    }, 

  ], 

}; 