export type DifficultyLevel = 'easy' | 'hard'; // easy = 3 visual clues, hard = no visual clues

export type QuestionType = 'choice' | 'true_false' | 'reorder' | 'scenario' | 'globle_distance';

export interface QuestionOption {
  id: string;
  text: string;
  isCorrect?: boolean;
}

export interface Question {
  id: string;
  stage: 1 | 2 | 3; // Stage 1: Recognition (การจดจำ), Stage 2: Understanding (การทำความเข้าใจ), Stage 3: Application/Analysis (การประยุกต์ใช้)
  type: QuestionType;
  title: string;
  prompt: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  options?: QuestionOption[]; // for choice, scenario, true_false
  correctAnswer?: string | string[]; // id of correct option or ordered array of ids
  explanation: string;
  learningTip?: string;
  
  // Visual Clues for Level 1 (Easy) - max 3 clues
  visualClues?: {
    type: 'flag' | 'landmark' | 'map_outline' | 'text_hint';
    urlOrText: string;
    caption: string;
  }[];

  // Globle Specific (for globle_distance questions)
  targetCountryCode?: string;
  hintRegion?: string;
}

export interface PlayerInfo {
  id: string;
  fullName: string;
  studentId: string;
  classGroup: string;
  nickname: string;
  password?: string;
  avatarId: string;
  difficulty: DifficultyLevel;
  registeredAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  condition: string;
}

export interface GlobleGuess {
  countryCode: string;
  countryName: string;
  distanceKm: number;
  direction: string; // e.g., 'N', 'NE', 'SW', etc.
  temperatureColor: string; // hex or tailwind class
  percentageClose: number; // 0 to 100%
}

export interface GameRecord {
  id: string;
  playerId: string;
  fullName: string;
  studentId: string;
  classGroup: string;
  nickname: string;
  avatarId: string;
  difficulty: DifficultyLevel;
  startTime: string;
  endTime: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  wrongCount: number;
  durationSeconds: number;
  clearedStages: number[];
  unlockedBadges: string[];
  gameStatus: 'completed' | 'failed' | 'in_progress';
  timeSpentFormatted: string;
  performanceRank: string;
}

export interface DashboardStats {
  totalPlayers: number;
  avgScore: number;
  highestScore: number;
  lowestScore: number;
  avgTimeSeconds: number;
  passRate: number;
}
