import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Question from './models/Question.js';

dotenv.config();

const sampleQuestions = [
  {
    questionText: 'Which HTML tag is used to include JavaScript code?',
    options: ['<java>', '<script>', '<js>', '<code>'],
    correctAnswer: 1
  },
  {
    questionText: 'What is the output of 2 + "2" in JavaScript?',
    options: ['4', '"22"', 'NaN', 'Error'],
    correctAnswer: 1
  },
  {
    questionText: 'Which array method creates a new array with results of calling a function on every element?',
    options: ['forEach', 'map', 'filter', 'reduce'],
    correctAnswer: 1
  },
  {
    questionText: 'Which HTTP status code means "Unauthorized"?',
    options: ['200', '401', '403', '404'],
    correctAnswer: 1
  },
  {
    questionText: 'In MongoDB, which operator is used to select documents with field values in an array?',
    options: ['$or', '$in', '$gt', '$set'],
    correctAnswer: 1
  },
  {
    questionText: 'Which command initializes a new npm project?',
    options: ['npm start', 'npm init', 'npm install', 'npm build'],
    correctAnswer: 1
  },
  {
    questionText: 'React hook used for side effects is:',
    options: ['useState', 'useEffect', 'useMemo', 'useRef'],
    correctAnswer: 1
  },
  {
    questionText: 'JWTs are typically sent in which header?',
    options: ['Content-Type', 'Authorization', 'Accept', 'Cookie'],
    correctAnswer: 1
  },
  {
    questionText: 'Which method converts a JSON string into a JavaScript object?',
    options: ['JSON.parse()', 'JSON.stringify()', 'Object.assign()', 'parseInt()'],
    correctAnswer: 0
  },
  {
    questionText: 'What is the default port for MongoDB?',
    options: ['27017', '3000', '5432', '6379'],
    correctAnswer: 0
  },
  {
    questionText: 'Which keyword declares a block-scoped variable in JS?',
    options: ['var', 'let', 'const', 'static'],
    correctAnswer: 1
  },
  {
    questionText: 'Which HTTP method is idempotent?',
    options: ['POST', 'PUT', 'PATCH', 'DELETE'],
    correctAnswer: 1
  }
];

const run = async () => {
  try {
    await connectDB();
    await Question.deleteMany({});
    await Question.insertMany(sampleQuestions);
    console.log('Seeded questions:', sampleQuestions.length);
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
};

run();
