export enum ModuleType {
  PRETEST = 'PRETEST',
  MATERI = 'MATERI',
  LKPD = 'LKPD',
  QUIZ = 'QUIZ',
  LEADERBOARD = 'LEADERBOARD',
  HOME = 'HOME'
}

export interface UserStats {
  name: string;
  pretestScore: number | null;
  lkpdScore: number | null;
  quizScore: number | null;
  totalScore: number;
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // Index
  explanation?: string;
}

export interface LKPDQuestion {
  id: number;
  question: string;
  maxScore: number;
}

export interface LKPDResponse {
  questionId: number;
  studentAnswer: string;
  score?: number;
  feedback?: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  avatar: string;
}