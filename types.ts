

export type Department = 'CSE' | 'ECE' | 'Mechanical' | 'Civil' | 'Chemistry';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type TopicStatus = 'mastered' | 'reviewing' | 'learning';
export type QuestionProbability = 'high' | 'moderate' | 'low';

// Core Study Material Types
export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  department: Department;
  topic: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  department: Department;
  difficulty: Difficulty;
}

export interface StudyGuide {
  id: string;
  topic: string;
  summary: string;
  keyDefinitions: { term: string; definition: string }[];
  formulas: { concept: string; formula: string; application: string }[];
  processes: string[];
  department: Department;
}

export interface DailyChallenge {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'hard';
  department: Department;
  examTip: string;
}

// Quiz & Progress Types
export interface QuizResponse {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  timestamp: number;
}

export interface MistakeAnalysis {
  questionId: string;
  wrongAnswer: string;
  correctAnswer: string;
  whyWrong: string;
  whyCorrect: string;
  examTip: string;
}

export interface TopicProgress {
  topic: string;
  status: TopicStatus;
  correctAnswers: number;
  totalAttempts: number;
  lastUpdated: number;
  confidence: number; // 0-100
}

export interface StudentProgress {
  department: Department;
  topics: TopicProgress[];
  overallScore: number;
  quizzesTaken: number;
  lastSession: number;
  adaptiveDifficulty: Difficulty;
}

// Exam Prediction Types
export interface ExamQuestion {
  question: string;
  probability: QuestionProbability;
  marks: number; // 5 or 12
  importance: string;
  topic: string;
}

export interface ExamPrediction {
  department: Department;
  questions: ExamQuestion[];
  estimatedTopics: string[];
}

// Study Planning Types
export interface StudyDay {
  day: number;
  date: string;
  topics: string[];
  hoursPerTopic: number;
  breakTime: number;
  totalHours: number;
}

export interface StudyPlan {
  examDate: string;
  totalDays: number;
  department: Department;
  schedule: StudyDay[];
  motivationalMessage: string;
}

// API Request/Response Types
export interface StudyMaterialRequest {
  notes: string;
  department: Department;
  type: 'summary' | 'flashcards' | 'quiz' | 'challenge';
}

export interface StudyMaterialResponse {
  success: boolean;
  data: StudyGuide | Flashcard[] | QuizQuestion[] | DailyChallenge;
  demoMode?: boolean;
  message?: string;
}

export interface APIError {
  success: false;
  error: string;
  code: string;
}

// Session & User Types
export interface StudySession {
  id: string;
  department: Department;
  notes: string;
  pdfContent?: string;
  startTime: number;
  endTime?: number;
  materials: {
    flashcards: Flashcard[];
    quizzes: QuizQuestion[];
    guides: StudyGuide[];
    challenge: DailyChallenge;
  };
}

export interface UserState {
  department: Department;
  progress: StudentProgress;
  currentSession: StudySession | null;
  apiKey?: string;
  demoMode: boolean;
}

// Component Props Types
export interface TabProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export interface NotesInputProps {
  onNotesChange: (notes: string) => void;
  onFileUpload: (file: File) => void;
  department: Department;
}

export interface FlashcardProps {
  card: Flashcard;
  onNext: () => void;
  onPrevious: () => void;
  currentIndex: number;
  total: number;
}

export interface QuizProps {
  questions: QuizQuestion[];
  onSubmit: (responses: QuizResponse[]) => void;
  difficulty: Difficulty;
}

export interface ProgressProps {
  progress: StudentProgress;
  onStatusChange: (topic: string, status: TopicStatus) => void;
}

export interface PlannerProps {
  examDate: string;
  topics: string[];
  department: Department;
  onPlanGenerated: (plan: StudyPlan) => void;
}

// Voice Mode & Faculty Mode Types
export interface VoiceExplanation {
  text: string;
  keyPoints: string[];
  duration: number; // seconds
}

export interface FacultyContent {
  pptBullets: string[];
  blackboardExplanation: string;
  vivaQuestions: { question: string; answer: string }[];
  teacherNotes: string;
}