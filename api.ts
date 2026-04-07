// ============================================================================
// FILE 3: api.ts
// API Service - OpenAI Integration & Backend Calls
// Location: c:\Users\gvman\OneDrive\Documents\GitHub\smart-study-buddy\api.ts
// ============================================================================

import axios, { AxiosInstance } from 'axios';
import {
  StudyMaterialRequest,
  StudyMaterialResponse,
  StudyGuide,
  Flashcard,
  QuizQuestion,
  DailyChallenge,
  ExamPrediction,
  StudyPlan,
  MistakeAnalysis,
  FacultyContent,
  VoiceExplanation,
  Department,
} from './types';
import { getDemoData } from './demoData';

class StudyBuddyAPI {
  private apiClient: AxiosInstance;
  private openaiKey: string | null = null;
  private demoMode: boolean = true;
  private baseURL: string = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  constructor() {
    this.apiClient = axios.create({
      baseURL: this.baseURL,
      headers: { 'Content-Type': 'application/json' },
    });

    this.openaiKey = process.env.REACT_APP_OPENAI_KEY || null;
    this.demoMode = !this.openaiKey;
  }

  // ============ Study Material Generation ============

  async generateStudyGuide(notes: string, department: Department): Promise<StudyGuide> {
    if (this.demoMode) {
      return this.getDemoGuide(department);
    }

    try {
      const response = await this.apiClient.post<{ data: StudyGuide }>('/study/summary', {
        notes,
        department,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error generating study guide:', error);
      return this.getDemoGuide(department);
    }
  }

  async generateFlashcards(notes: string, department: Department): Promise<Flashcard[]> {
    if (this.demoMode) {
      return this.getDemoFlashcards(department);
    }

    try {
      const response = await this.apiClient.post<{ data: Flashcard[] }>('/study/flashcards', {
        notes,
        department,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error generating flashcards:', error);
      return this.getDemoFlashcards(department);
    }
  }

  async generateQuiz(notes: string, department: Department, difficulty: string = 'medium'): Promise<QuizQuestion[]> {
    if (this.demoMode) {
      return this.getDemoQuiz(department);
    }

    try {
      const response = await this.apiClient.post<{ data: QuizQuestion[] }>('/study/quiz', {
        notes,
        department,
        difficulty,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error generating quiz:', error);
      return this.getDemoQuiz(department);
    }
  }

  async generateDailyChallenge(topic: string, department: Department): Promise<DailyChallenge> {
    if (this.demoMode) {
      return this.getDemoChallenge(department);
    }

    try {
      const response = await this.apiClient.post<{ data: DailyChallenge }>('/study/challenge', {
        topic,
        department,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error generating daily challenge:', error);
      return this.getDemoChallenge(department);
    }
  }

  // ============ Advanced Features ============

  async predictExamQuestions(topics: string[], department: Department): Promise<ExamPrediction> {
    if (this.demoMode) {
      return this.getDemoExamPrediction(department, topics);
    }

    try {
      const response = await this.apiClient.post<{ data: ExamPrediction }>('/study/predict-exam', {
        topics,
        department,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error predicting exam questions:', error);
      return this.getDemoExamPrediction(department, topics);
    }
  }

  async generateStudyPlan(examDate: string, topics: string[], department: Department): Promise<StudyPlan> {
    if (this.demoMode) {
      return this.getDemoStudyPlan(examDate, topics, department);
    }

    try {
      const response = await this.apiClient.post<{ data: StudyPlan }>('/study/planner', {
        examDate,
        topics,
        department,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error generating study plan:', error);
      return this.getDemoStudyPlan(examDate, topics, department);
    }
  }

  async analyzeMistake(question: QuizQuestion, selectedAnswer: number): Promise<MistakeAnalysis> {
    if (this.demoMode) {
      return this.getDemoMistakeAnalysis(question, selectedAnswer);
    }

    try {
      const response = await this.apiClient.post<{ data: MistakeAnalysis }>('/study/analyze-mistake', {
        question,
        selectedAnswer,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error analyzing mistake:', error);
      return this.getDemoMistakeAnalysis(question, selectedAnswer);
    }
  }

  async generateFacultyContent(topic: string, department: Department): Promise<FacultyContent> {
    if (this.demoMode) {
      return this.getDemoFacultyContent(topic, department);
    }

    try {
      const response = await this.apiClient.post<{ data: FacultyContent }>('/study/faculty-content', {
        topic,
        department,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error generating faculty content:', error);
      return this.getDemoFacultyContent(topic, department);
    }
  }

  async generateVoiceExplanation(topic: string, department: Department): Promise<VoiceExplanation> {
    if (this.demoMode) {
      return this.getDemoVoiceExplanation(topic, department);
    }

    try {
      const response = await this.apiClient.post<{ data: VoiceExplanation }>('/study/voice-explanation', {
        topic,
        department,
      });
      return response.data.data;
    } catch (error) {
      console.error('Error generating voice explanation:', error);
      return this.getDemoVoiceExplanation(topic, department);
    }
  }

  // ============ PDF Handling ============

  async uploadPDF(file: File, type: 'notes' | 'quiz'): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    try {
      const response = await this.apiClient.post<{ content: string }>('/pdf/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data.content;
    } catch (error) {
      console.error('Error uploading PDF:', error);
      return '';
    }
  }

  // ============ Demo Data Getters ============

  private getDemoGuide(department: Department): StudyGuide {
    return getDemoData(department).guide;
  }

  private getDemoFlashcards(department: Department): Flashcard[] {
    return getDemoData(department).flashcards;
  }

  private getDemoQuiz(department: Department): QuizQuestion[] {
    return getDemoData(department).quizzes;
  }

  private getDemoChallenge(department: Department): DailyChallenge {
    return getDemoData(department).challenge;
  }

  private getDemoExamPrediction(department: Department, topics: string[]): ExamPrediction {
    return {
      department,
      questions: [
        {
          question: `Explain the core concepts of ${topics[0] || 'the main topic'} (5 marks)`,
          probability: 'high',
          marks: 5,
          importance: `Core concept for ${department} exams`,
          topic: topics[0] || 'General',
        },
        {
          question: `Derive and apply formulas related to ${topics[0] || 'main topic'} (12 marks)`,
          probability: 'high',
          marks: 12,
          importance: 'Problem-solving is crucial for scoring',
          topic: topics[0] || 'General',
        },
        {
          question: `Compare approaches for ${topics[1] || 'advanced topic'} (5 marks)`,
          probability: 'moderate',
          marks: 5,
          importance: 'Tests understanding of alternatives',
          topic: topics[1] || 'Advanced',
        },
      ],
      estimatedTopics: topics,
    };
  }

  private getDemoStudyPlan(examDate: string, topics: string[], department: Department): StudyPlan {
    const exam = new Date(examDate);
    const today = new Date();
    const daysUntilExam = Math.ceil((exam.getTime() - today.getTime()) / (1000 * 3600 * 24));
    const hoursPerDay = 4;
    const topicsPerDay = Math.ceil(topics.length / daysUntilExam) || 1;

    const schedule: any[] = [];
    let topicIndex = 0;

    for (let i = 0; i < daysUntilExam; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      const dayTopics = topics.slice(topicIndex, topicIndex + topicsPerDay);
      topicIndex += topicsPerDay;

      schedule.push({
        day: i + 1,
        date: date.toISOString().split('T')[0],
        topics: dayTopics,
        hoursPerTopic: hoursPerDay / dayTopics.length,
        breakTime: 30,
        totalHours: hoursPerDay,
      });
    }

    return {
      examDate,
      totalDays: daysUntilExam,
      department,
      schedule,
      motivationalMessage: `📅 You have ${daysUntilExam} days to prepare. One step at a time! 💪`,
    };
  }

  private getDemoMistakeAnalysis(question: QuizQuestion, selectedAnswer: number): MistakeAnalysis {
    const wrongOption = question.options[selectedAnswer];
    const correctOption = question.options[question.correctAnswer];

    return {
      questionId: question.id,
      wrongAnswer: wrongOption,
      correctAnswer: correctOption,
      whyWrong: `The option "${wrongOption}" is incorrect because it misses a key aspect of the concept. ${question.explanation}`,
      whyCorrect: `"${correctOption}" is correct because it aligns with the fundamental principle explained in: ${question.explanation}`,
      examTip: `💡 When answering similar questions, focus on the core definition and avoid common misconceptions. Read each option carefully before deciding.`,
    };
  }

  private getDemoFacultyContent(topic: string, department: Department): FacultyContent {
    return {
      pptBullets: [
        `✓ Introduction to ${topic}`,
        `✓ Key concepts and definitions`,
        `✓ Real-world applications`,
        `✓ Common misconceptions`,
        `✓ Exam-focused summary`,
      ],
      blackboardExplanation: `Start with fundamentals of ${topic}. Define key terms. Use examples from [${department}] domain. Show step-by-step derivations. End with practice problems.`,
      vivaQuestions: [
        { question: `What is the fundamental concept of ${topic}?`, answer: 'Provide detailed explanation with examples' },
        { question: `How is ${topic} applied in industry?`, answer: 'Discuss practical applications and case studies' },
        { question: `What are common misconceptions about ${topic}?`, answer: 'Address typical student errors and clarify' },
      ],
      teacherNotes: `This topic requires hands-on demonstration. Students often confuse [concept1] with [concept2]. Use interactive examples.`,
    };
  }

  private getDemoVoiceExplanation(topic: string, department: Department): VoiceExplanation {
    return {
      text: `Today we're exploring ${topic} in [${department}]. Let's break this down into simple parts you can understand quickly. First, remember... [key concept]. Now, here's why it matters for your exam...`,
      keyPoints: [
        `Key Point 1: Understand the fundamental definition`,
        `Key Point 2: Know the formula and how to apply it`,
        `Key Point 3: Practice with real examples`,
        `Key Point 4: Identify common exam questions`,
      ],
      duration: 180, // 3 minutes
    };
  }

  // ============ Utility Methods ============

  setApiKey(key: string): void {
    this.openaiKey = key;
    this.demoMode = !key;
  }

  isDemoMode(): boolean {
    return this.demoMode;
  }

  getStatus(): string {
    return this.demoMode ? 'Demo Mode - No API Key' : 'API Connected';
  }
}

export const studyBuddyAPI = new StudyBuddyAPI();