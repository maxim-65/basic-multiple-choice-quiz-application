const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const DEFAULT_PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

const questions = [
  // Science - Easy (IDs 1-4)
  {
    id: 1,
    category: 'Science',
    difficulty: 'easy',
    question: 'What is the chemical symbol for water?',
    options: ['H2O', 'CO2', 'O2', 'NaCl'],
    correctAnswer: 'H2O'
  },
  {
    id: 2,
    category: 'Science',
    difficulty: 'easy',
    question: 'Which planet is closest to the Sun?',
    options: ['Venus', 'Earth', 'Mercury', 'Mars'],
    correctAnswer: 'Mercury'
  },
  {
    id: 3,
    category: 'Science',
    difficulty: 'easy',
    question: 'What gas do plants absorb from the atmosphere?',
    options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
    correctAnswer: 'Carbon Dioxide'
  },
  {
    id: 4,
    category: 'Science',
    difficulty: 'easy',
    question: 'What is the largest organ in the human body?',
    options: ['Heart', 'Liver', 'Skin', 'Brain'],
    correctAnswer: 'Skin'
  },
  // Science - Medium (IDs 5-7)
  {
    id: 5,
    category: 'Science',
    difficulty: 'medium',
    question: 'What is the speed of light in vacuum?',
    options: ['299,792,458 m/s', '300,000,000 m/s', '150,000,000 m/s', '186,000 miles/s'],
    correctAnswer: '299,792,458 m/s'
  },
  {
    id: 6,
    category: 'Science',
    difficulty: 'medium',
    question: 'Which element has the atomic number 1?',
    options: ['Helium', 'Hydrogen', 'Lithium', 'Beryllium'],
    correctAnswer: 'Hydrogen'
  },
  {
    id: 7,
    category: 'Science',
    difficulty: 'medium',
    question: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Endoplasmic Reticulum'],
    correctAnswer: 'Mitochondria'
  },
  // Science - Hard (IDs 8-10)
  {
    id: 8,
    category: 'Science',
    difficulty: 'hard',
    question: 'What is the name of the effect where light bends due to gravity?',
    options: ['Doppler Effect', 'Gravitational Lensing', 'Photoelectric Effect', 'Hawking Radiation'],
    correctAnswer: 'Gravitational Lensing'
  },
  {
    id: 9,
    category: 'Science',
    difficulty: 'hard',
    question: 'Which particle is responsible for mediating the strong nuclear force?',
    options: ['Photon', 'Gluon', 'W Boson', 'Higgs Boson'],
    correctAnswer: 'Gluon'
  },
  {
    id: 10,
    category: 'Science',
    difficulty: 'hard',
    question: 'What is the Schwarzschild radius?',
    options: ['Event Horizon Radius', 'Planck Length', 'Light Year', 'Parsec'],
    correctAnswer: 'Event Horizon Radius'
  },
  // Math - Easy (IDs 11-14)
  {
    id: 11,
    category: 'Math',
    difficulty: 'easy',
    question: 'What is 7 × 8?',
    options: ['54', '56', '58', '64'],
    correctAnswer: '56'
  },
  {
    id: 12,
    category: 'Math',
    difficulty: 'easy',
    question: 'What is the square root of 16?',
    options: ['2', '4', '6', '8'],
    correctAnswer: '4'
  },
  {
    id: 13,
    category: 'Math',
    difficulty: 'easy',
    question: 'What is 15 ÷ 3?',
    options: ['3', '5', '7', '9'],
    correctAnswer: '5'
  },
  {
    id: 14,
    category: 'Math',
    difficulty: 'easy',
    question: 'What is 2³?',
    options: ['4', '6', '8', '10'],
    correctAnswer: '8'
  },
  // Math - Medium (IDs 15-17)
  {
    id: 15,
    category: 'Math',
    difficulty: 'medium',
    question: 'What is the derivative of x²?',
    options: ['x', '2x', 'x²', '2'],
    correctAnswer: '2x'
  },
  {
    id: 16,
    category: 'Math',
    difficulty: 'medium',
    question: 'What is the area of a circle with radius 5?',
    options: ['25π', '10π', '5π', '20π'],
    correctAnswer: '25π'
  },
  {
    id: 17,
    category: 'Math',
    difficulty: 'medium',
    question: 'Solve for x: 2x + 3 = 7',
    options: ['x = 1', 'x = 2', 'x = 3', 'x = 4'],
    correctAnswer: 'x = 2'
  },
  // Math - Hard (IDs 18-20)
  {
    id: 18,
    category: 'Math',
    difficulty: 'hard',
    question: 'What is the integral of e^x?',
    options: ['e^x', 'ln(x)', 'x²', '1/x'],
    correctAnswer: 'e^x'
  },
  {
    id: 19,
    category: 'Math',
    difficulty: 'hard',
    question: 'What is the value of π to 5 decimal places?',
    options: ['3.14159', '3.14158', '3.14160', '3.14157'],
    correctAnswer: '3.14159'
  },
  {
    id: 20,
    category: 'Math',
    difficulty: 'hard',
    question: 'What is the sum of the first 100 natural numbers?',
    options: ['5050', '5000', '5100', '4950'],
    correctAnswer: '5050'
  },
  // GK - Easy (IDs 21-24)
  {
    id: 21,
    category: 'GK',
    difficulty: 'easy',
    question: 'What is the capital of France?',
    options: ['Paris', 'London', 'Berlin', 'Rome'],
    correctAnswer: 'Paris'
  },
  {
    id: 22,
    category: 'GK',
    difficulty: 'easy',
    question: 'Which ocean is the largest?',
    options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
    correctAnswer: 'Pacific'
  },
  {
    id: 23,
    category: 'GK',
    difficulty: 'easy',
    question: 'What is the currency of Japan?',
    options: ['Yen', 'Won', 'Ringgit', 'Baht'],
    correctAnswer: 'Yen'
  },
  {
    id: 24,
    category: 'GK',
    difficulty: 'easy',
    question: 'Who painted the Mona Lisa?',
    options: ['Van Gogh', 'Picasso', 'Da Vinci', 'Michelangelo'],
    correctAnswer: 'Da Vinci'
  },
  // GK - Medium (IDs 25-27)
  {
    id: 25,
    category: 'GK',
    difficulty: 'medium',
    question: 'In which year did World War II end?',
    options: ['1944', '1945', '1946', '1947'],
    correctAnswer: '1945'
  },
  {
    id: 26,
    category: 'GK',
    difficulty: 'medium',
    question: 'What is the longest river in the world?',
    options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
    correctAnswer: 'Nile'
  },
  {
    id: 27,
    category: 'GK',
    difficulty: 'medium',
    question: 'Which country has the most natural lakes?',
    options: ['Canada', 'Russia', 'Finland', 'Sweden'],
    correctAnswer: 'Canada'
  },
  // GK - Hard (IDs 28-30)
  {
    id: 28,
    category: 'GK',
    difficulty: 'hard',
    question: 'What is the smallest country in the world?',
    options: ['Monaco', 'Nauru', 'Vatican City', 'San Marino'],
    correctAnswer: 'Vatican City'
  },
  {
    id: 29,
    category: 'GK',
    difficulty: 'hard',
    question: 'Which element was discovered by Marie Curie?',
    options: ['Uranium', 'Radium', 'Polonium', 'Thorium'],
    correctAnswer: 'Radium'
  },
  {
    id: 30,
    category: 'GK',
    difficulty: 'hard',
    question: 'What is the highest mountain in the world?',
    options: ['K2', 'Kangchenjunga', 'Everest', 'Lhotse'],
    correctAnswer: 'Everest'
  },
  // Tech - Easy (IDs 31-34)
  {
    id: 31,
    category: 'Tech',
    difficulty: 'easy',
    question: 'What does CPU stand for?',
    options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Unit', 'Computer Processing Unit'],
    correctAnswer: 'Central Processing Unit'
  },
  {
    id: 32,
    category: 'Tech',
    difficulty: 'easy',
    question: 'Which company created the iPhone?',
    options: ['Samsung', 'Google', 'Apple', 'Microsoft'],
    correctAnswer: 'Apple'
  },
  {
    id: 33,
    category: 'Tech',
    difficulty: 'easy',
    question: 'What is the main function of RAM?',
    options: ['Store data permanently', 'Process data', 'Temporary storage', 'Display graphics'],
    correctAnswer: 'Temporary storage'
  },
  {
    id: 34,
    category: 'Tech',
    difficulty: 'easy',
    question: 'What does HTML stand for?',
    options: ['HyperText Markup Language', 'HighText Machine Language', 'Hyperlink Text Markup Language', 'HyperTool Multi Language'],
    correctAnswer: 'HyperText Markup Language'
  },
  // Tech - Medium (IDs 35-37)
  {
    id: 35,
    category: 'Tech',
    difficulty: 'medium',
    question: 'Which programming language is known for its use in web development?',
    options: ['Python', 'JavaScript', 'C++', 'Java'],
    correctAnswer: 'JavaScript'
  },
  {
    id: 36,
    category: 'Tech',
    difficulty: 'medium',
    question: 'What is the name of the first computer bug?',
    options: ['Moth', 'Fly', 'Ant', 'Bee'],
    correctAnswer: 'Moth'
  },
  {
    id: 37,
    category: 'Tech',
    difficulty: 'medium',
    question: 'Which company developed the Android OS?',
    options: ['Apple', 'Microsoft', 'Google', 'Samsung'],
    correctAnswer: 'Google'
  },
  // Tech - Hard (IDs 38-40)
  {
    id: 38,
    category: 'Tech',
    difficulty: 'hard',
    question: 'What is the principle behind quantum computing?',
    options: ['Superposition', 'Relativity', 'Thermodynamics', 'Electromagnetism'],
    correctAnswer: 'Superposition'
  },
  {
    id: 39,
    category: 'Tech',
    difficulty: 'hard',
    question: 'Which algorithm is used in blockchain technology?',
    options: ['SHA-256', 'MD5', 'AES', 'RSA'],
    correctAnswer: 'SHA-256'
  },
  {
    id: 40,
    category: 'Tech',
    difficulty: 'hard',
    question: 'What is the name of the first programmable computer?',
    options: ['ENIAC', 'UNIVAC', 'Colossus', 'Harvard Mark I'],
    correctAnswer: 'ENIAC'
  }
];

if (questions.length < 40) {
  console.warn(`Warning: Dataset has only ${questions.length} questions. Expected 40.`);
}

const sessions = {};

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getSessionId() {
  return crypto.randomBytes(10).toString('hex');
}

function getPublicQuestion(question) {
  const { id, question: questionText, options, category, difficulty } = question;
  return { id, question: questionText, options, category, difficulty };
}

function filterQuestions(category, difficulty) {
  return questions.filter((question) => {
    const categoryMatches = !category || question.category === category;
    const difficultyMatches = !difficulty || question.difficulty === difficulty;
    return categoryMatches && difficultyMatches;
  });
}

function createSession(filteredQuestions, category, difficulty) {
  const sessionId = getSessionId();
  const sessionQuestions = shuffleArray(filteredQuestions);

  sessions[sessionId] = {
    id: sessionId,
    createdAt: new Date().toISOString(),
    category: category || 'All',
    difficulty: difficulty || 'All',
    questions: sessionQuestions,
    attempts: 0,
    lastResult: null
  };

  return sessions[sessionId];
}

app.get('/questions', (req, res) => {
  const { category, difficulty, sessionId, limit } = req.query;

  if (sessionId && sessions[sessionId]) {
    const session = sessions[sessionId];
    return res.json({ sessionId, questions: session.questions.map(getPublicQuestion) });
  }

  const filtered = filterQuestions(category, difficulty);

  if (filtered.length === 0) {
    return res.status(404).json({ message: 'No questions match the selected category or difficulty.' });
  }

  let selectedQuestions = shuffleArray(filtered);
  if (limit && !isNaN(parseInt(limit))) {
    selectedQuestions = selectedQuestions.slice(0, parseInt(limit));
  }

  const session = createSession(selectedQuestions, category, difficulty);
  console.log(`Created new session ${session.id} (${session.questions.length} questions)`);
  res.json({ sessionId: session.id, questions: session.questions.map(getPublicQuestion) });
});

app.post('/submit', (req, res) => {
  const { sessionId, answers } = req.body;
  console.log(`Submit request for session ${sessionId}`, { answerCount: Array.isArray(answers) ? answers.length : 0 });

  if (!sessionId || !sessions[sessionId]) {
    return res.status(400).json({ message: 'Invalid or missing session ID.' });
  }

  if (!Array.isArray(answers)) {
    return res.status(400).json({ message: 'Answers must be provided as an array.' });
  }

  const session = sessions[sessionId];

  if (answers.length !== session.questions.length) {
    return res.status(400).json({ message: 'Please answer all questions before submitting.' });
  }

  const results = session.questions.map((question) => {
    const answerEntry = answers.find((item) => item.questionId === question.id);
    const selectedAnswer = answerEntry ? answerEntry.answer : null;
    const isCorrect = selectedAnswer === question.correctAnswer;

    return {
      questionId: question.id,
      question: question.question,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      points: isCorrect ? 1 : 0
    };
  });

  const score = results.reduce((sum, item) => sum + item.points, 0);
  const correctAnswers = results.map(({ questionId, correctAnswer }) => ({ questionId, correctAnswer }));

  session.attempts += 1;
  session.lastResult = {
    score,
    total: session.questions.length,
    attempts: session.attempts,
    results,
    correctAnswers
  };

  console.log(`Session ${sessionId} completed with score ${score}/${session.questions.length}`);
  res.json(session.lastResult);
});

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`Quiz backend running on http://localhost:${port}`);
  }).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is busy, trying ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Failed to start server:', err);
    }
  });
}

startServer(DEFAULT_PORT);
