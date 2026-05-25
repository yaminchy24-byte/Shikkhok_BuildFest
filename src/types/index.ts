export type Grade = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10';

export interface StudentProfile {
  name: string;
  grade: Grade;
  language: 'bn' | 'en';
  avatar: string; // Avatar identifier (e.g. 'tiger', 'lion', 'owl')
  xp: number;
}

export interface MCQ {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index (0 to 3)
  explanation: string;
}

export interface ConceptCard {
  id: string;
  title: string;
  description: string;
  illustrationType?: 'math' | 'science' | 'book' | 'globe' | 'atom' | 'computer';
}

export interface Chapter {
  id: string;
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  highlights: string[];
  highlightsBn: string[];
  formulas: string[]; // LaTeX strings
  mcqs: MCQ[];
  conceptCards: ConceptCard[];
  revisionTips: string[];
  revisionTipsBn: string[];
}

export interface Subject {
  id: string;
  name: string;
  nameBn: string;
  icon: string; // Lucide icon name
  color: string; // CSS color tokens
  accentColor: string;
  progress: number; // 0 to 100
  chapters: Chapter[];
}

export interface Syllabus {
  [grade: string]: Subject[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChapterNote {
  chapterId: string;
  content: string;
  updatedAt: string;
}

export interface RevisionDay {
  date: string; // YYYY-MM-DD
  topics: {
    subjectName: string;
    chapterName: string;
    chapterId: string;
  }[];
  summary: string;
  summaryBn: string;
  completed: boolean;
}

export interface StudyActivity {
  date: string; // YYYY-MM-DD
  minutes: number;
  mcqsSolved: number;
}
