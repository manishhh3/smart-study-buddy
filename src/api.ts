// src/api.ts
import { Department } from './types';

export const studyBuddyAPI = {
  isDemoMode: () => true,

  async generateStudyGuide(notes: string, department: Department) {
    return `Generated study guide for ${department} with notes: ${notes}`;
  },

  async generateFlashcards(_notes: string, _department: Department) {
    return [
      { id: '1', question: 'Sample Q1', answer: 'Sample A1' },
      { id: '2', question: 'Sample Q2', answer: 'Sample A2' },
    ];
  },

  async generateQuiz(_notes: string, _department: Department, _difficulty: string) {
    return [
      {
        id: 'quiz1',
        questions: [
          { id: 'q1', text: 'Sample quiz question', options: ['A', 'B'], answer: 0 },
        ],
      },
    ];
  },

  async generateDailyChallenge(_notes: string, department: Department) {
    return `Daily challenge for ${department}: Practice 5 problems.`;
  },
};