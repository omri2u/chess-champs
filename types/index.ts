export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionType = 'multipleChoice' | 'chessMove';

export interface MultipleChoiceOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface ChessMoveQuestion {
  fen: string; // Chess board position in FEN notation
  correctMove: {
    from: string;
    to: string;
    promotion?: string;
  };
  explanation?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  text: string;

  // For multiple choice questions
  options?: MultipleChoiceOption[];

  // For chess move questions
  chessSetup?: ChessMoveQuestion;

  points: number;
}

export interface StudentAnswer {
  questionId: string;

  // For multiple choice
  selectedOptionId?: string;

  // For chess moves
  move?: {
    from: string;
    to: string;
    promotion?: string;
  };

  isCorrect: boolean;
  pointsEarned: number;
}

export interface Assessment {
  id: string;
  title: string;
  classroomId: string;
  questions: Question[];
  maxQuestions: number; // Up to 10
  autoScoreWeight: number; // 0-1, e.g., 0.7 means 70% auto, 30% teacher
  teacherScoreWeight: number; // 0-1, complement of autoScoreWeight
  createdAt: string;
}

export interface StudentResult {
  id: string;
  assessmentId: string;
  studentId: string;
  studentName: string;
  answers: StudentAnswer[];
  automaticScore: number; // 0-100
  teacherScore?: number; // 0-100, optional teacher override
  finalScore: number; // Calculated based on weights
  completedAt: string;
}

export interface Classroom {
  id: string;
  name: string;
  teacherId: string;
  students: Student[];
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  classroomId: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
}
