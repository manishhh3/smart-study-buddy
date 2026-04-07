// src/demoData.ts
import { Department } from './types';

export function getDemoData(department: Department) {
  return {
    guide: `Sample study guide for ${department}`,
    flashcards: [
      { id: '1', question: 'What is JavaScript?', answer: 'A programming language for the web' },
      { id: '2', question: 'What is React?', answer: 'A JavaScript library for building UIs' },
    ],
    quizzes: [
      {
        id: 'quiz1',
        questions: [
          { id: 'q1', text: 'React is developed by?', options: ['Google', 'Facebook', 'Microsoft'], answer: 1 },
        ],
      },
    ],
    challenge: `Daily challenge for ${department}: Solve 5 practice problems.`,
  };
}