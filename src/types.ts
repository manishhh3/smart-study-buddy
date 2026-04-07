// src/types.ts

export type Department = 'CSE' | 'ECE' | 'MECH' | 'CIVIL' | 'EEE';

export interface StudentProgress {
  department: Department;
  topics: string[];
  overallScore: number;
  quizzesTaken: number;
  lastSession: number;
  adaptiveDifficulty: 'easy' | 'medium' | 'hard';
}

export interface StudySession {
  id: string;
  department: Department;
  notes: string;
  startTime: number;
  materials: {
    flashcards: Array<{ id: string; question: string; answer?: string }>;
    quizzes: Array<{
      id: string;
      questions: Array<{ id: string; text: string; options: string[]; answer?: number }>;
    }>;
    guides: string[];
    challenge: string;
  };
}