import React, { useState, useEffect } from 'react';
import { Department, StudentProgress, StudySession } from './types';
import { getDemoData } from './demoData';
import { studyBuddyAPI } from './api';

export default function App() {
  const [activeTab, setActiveTab] = useState('summary');
  const [department, setDepartment] = useState<Department>('CSE');
  const [notes, setNotes] = useState('');
  const [demoMode, setDemoMode] = useState(studyBuddyAPI.isDemoMode());
  const [loading, setLoading] = useState(false);

  const [studySession, setStudySession] = useState<StudySession | null>(null);
  const [progress, setProgress] = useState<StudentProgress>({
    department: 'CSE',
    topics: [],
    overallScore: 0,
    quizzesTaken: 0,
    lastSession: 0,
    adaptiveDifficulty: 'medium',
  });

  // Load session from localStorage
  useEffect(() => {
    const savedSession = localStorage.getItem('studySession');
    if (savedSession) {
      try {
        setStudySession(JSON.parse(savedSession));
      } catch (error) {
        console.error('Error loading session:', error);
      }
    }
  }, []);

  // Auto-save session
  useEffect(() => {
    if (studySession) {
      localStorage.setItem('studySession', JSON.stringify(studySession));
    }
  }, [studySession]);

  const handleDepartmentChange = (newDept: Department) => {
    setDepartment(newDept);
    setProgress((prev: StudentProgress) => ({ ...prev, department: newDept }));
  };

  const handleGenerateMaterials = async () => {
    if (!notes.trim()) {
      // Use demo data
      const demoData = getDemoData(department);
      setStudySession({
        id: Date.now().toString(),
        department,
        notes: 'Using demo data',
        startTime: Date.now(),
        materials: {
          flashcards: demoData.flashcards,
          quizzes: demoData.quizzes,
          guides: [demoData.guide],
          challenge: demoData.challenge,
        },
      });
      setActiveTab('summary');
      return;
    }

    setLoading(true);
    try {
      const [guide, flashcards, quizzes, challenge] = await Promise.all([
        studyBuddyAPI.generateStudyGuide(notes, department),
        studyBuddyAPI.generateFlashcards(notes, department),
        studyBuddyAPI.generateQuiz(notes, department, progress.adaptiveDifficulty),
        studyBuddyAPI.generateDailyChallenge(notes, department),
      ]);

      setStudySession({
        id: Date.now().toString(),
        department,
        notes,
        startTime: Date.now(),
        materials: {
          flashcards,
          quizzes,
          guides: [guide],
          challenge,
        },
      });

      setActiveTab('summary');
    } catch (error) {
      console.error('Error generating materials:', error);
      // Fallback to demo data
      const demoData = getDemoData(department);
      setStudySession({
        id: Date.now().toString(),
        department,
        notes,
        startTime: Date.now(),
        materials: {
          flashcards: demoData.flashcards,
          quizzes: demoData.quizzes,
          guides: [demoData.guide],
          challenge: demoData.challenge,
        },
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNotesChange = (newNotes: string) => {
    setNotes(newNotes);
  };

  const handleFileUpload = (file: File) => {
    console.log('File uploaded:', file.name);
    // File upload logic will be implemented later
  };

  const handleStatusChange = (topic: string, status: string) => {
    console.log(`Topic "${topic}" status changed to "${status}"`);
    // Status change logic will be implemented later
  };

  const handleQuizComplete = (
    responses: Array<{ questionId: string; selectedAnswer: number; isCorrect: boolean; timestamp: number }>
  ) => {
    const correct = responses.filter((r) => r.isCorrect).length;
    setProgress((prev: StudentProgress) => ({
      ...prev,
      quizzesTaken: prev.quizzesTaken + 1,
      overallScore: Math.round(
        (prev.overallScore * prev.quizzesTaken + (correct / responses.length) * 100) /
          (prev.quizzesTaken + 1)
      ),
    }));
  };

  const tabs = ['summary', 'flashcards', 'quiz', 'progress', 'challenge', 'planner'];

  // ✅ JSX return
  return (
    <div className="app-container">
      <h1>Smart Study Buddy 🚀</h1>

      <div className="controls">
        <textarea
          value={notes}
          onChange={(e) => handleNotesChange(e.target.value)}
          placeholder="Enter your study notes..."
        />
        <button onClick={handleGenerateMaterials} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Study Materials'}
        </button>
      </div>

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="content">
        {activeTab === 'summary' && <p>Session summary will appear here.</p>}
        {activeTab === 'flashcards' && <p>Flashcards go here.</p>}
        {activeTab === 'quiz' && <p>Quiz section goes here.</p>}
        {activeTab === 'progress' && (
          <p>
            Progress: {progress.overallScore}% | Quizzes Taken: {progress.quizzesTaken}
          </p>
        )}
        {activeTab === 'challenge' && <p>Daily challenge goes here.</p>}
        {activeTab === 'planner' && <p>Study planner goes here.</p>}
      </div>
    </div>
  );
}