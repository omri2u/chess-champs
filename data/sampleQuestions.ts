import type { Question } from '@/types';

export const sampleQuestions: Question[] = [
  // EASY QUESTIONS
  {
    id: 'q1',
    type: 'multipleChoice',
    difficulty: 'easy',
    text: 'How many squares are on a chess board?',
    options: [
      { id: 'q1a', text: '32', isCorrect: false },
      { id: 'q1b', text: '64', isCorrect: true },
      { id: 'q1c', text: '100', isCorrect: false },
      { id: 'q1d', text: '48', isCorrect: false },
    ],
    points: 10,
  },
  {
    id: 'q2',
    type: 'multipleChoice',
    difficulty: 'easy',
    text: 'Which piece can move in an L-shape?',
    options: [
      { id: 'q2a', text: 'Bishop', isCorrect: false },
      { id: 'q2b', text: 'Knight', isCorrect: true },
      { id: 'q2c', text: 'Rook', isCorrect: false },
      { id: 'q2d', text: 'Pawn', isCorrect: false },
    ],
    points: 10,
  },
  {
    id: 'q3',
    type: 'multipleChoice',
    difficulty: 'easy',
    text: 'How many pawns does each player start with?',
    options: [
      { id: 'q3a', text: '6', isCorrect: false },
      { id: 'q3b', text: '8', isCorrect: true },
      { id: 'q3c', text: '10', isCorrect: false },
      { id: 'q3d', text: '4', isCorrect: false },
    ],
    points: 10,
  },
  {
    id: 'q4',
    type: 'chessMove',
    difficulty: 'easy',
    text: 'Move the white pawn forward one square.',
    chessSetup: {
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
      correctMove: {
        from: 'e2',
        to: 'e3',
      },
      explanation: 'Pawns can move forward one square on any turn.',
    },
    points: 10,
  },
  {
    id: 'q5',
    type: 'multipleChoice',
    difficulty: 'easy',
    text: 'Which piece is the most powerful on the board?',
    options: [
      { id: 'q5a', text: 'King', isCorrect: false },
      { id: 'q5b', text: 'Queen', isCorrect: true },
      { id: 'q5c', text: 'Rook', isCorrect: false },
      { id: 'q5d', text: 'Knight', isCorrect: false },
    ],
    points: 10,
  },

  // MEDIUM QUESTIONS
  {
    id: 'q6',
    type: 'multipleChoice',
    difficulty: 'medium',
    text: 'What is it called when a pawn reaches the other end of the board?',
    options: [
      { id: 'q6a', text: 'Checkmate', isCorrect: false },
      { id: 'q6b', text: 'Promotion', isCorrect: true },
      { id: 'q6c', text: 'Castling', isCorrect: false },
      { id: 'q6d', text: 'En Passant', isCorrect: false },
    ],
    points: 15,
  },
  {
    id: 'q7',
    type: 'chessMove',
    difficulty: 'medium',
    text: 'Capture the black pawn with your white pawn!',
    chessSetup: {
      fen: '8/8/8/3p4/4P3/8/8/8 w - - 0 1',
      correctMove: {
        from: 'e4',
        to: 'd5',
      },
      explanation: 'Pawns capture diagonally one square.',
    },
    points: 15,
  },
  {
    id: 'q8',
    type: 'multipleChoice',
    difficulty: 'medium',
    text: 'Which piece can jump over other pieces?',
    options: [
      { id: 'q8a', text: 'Bishop', isCorrect: false },
      { id: 'q8b', text: 'Knight', isCorrect: true },
      { id: 'q8c', text: 'Queen', isCorrect: false },
      { id: 'q8d', text: 'Rook', isCorrect: false },
    ],
    points: 15,
  },
  {
    id: 'q9',
    type: 'chessMove',
    difficulty: 'medium',
    text: 'Move the knight to capture the black pawn.',
    chessSetup: {
      fen: '8/8/8/3p4/8/2N5/8/8 w - - 0 1',
      correctMove: {
        from: 'c3',
        to: 'd5',
      },
      explanation: 'Knights move in an L-shape and can jump over pieces.',
    },
    points: 15,
  },
  {
    id: 'q10',
    type: 'multipleChoice',
    difficulty: 'medium',
    text: 'How does a bishop move?',
    options: [
      { id: 'q10a', text: 'Straight lines only', isCorrect: false },
      { id: 'q10b', text: 'Diagonally only', isCorrect: true },
      { id: 'q10c', text: 'In an L-shape', isCorrect: false },
      { id: 'q10d', text: 'One square in any direction', isCorrect: false },
    ],
    points: 15,
  },

  // HARD QUESTIONS
  {
    id: 'q11',
    type: 'chessMove',
    difficulty: 'hard',
    text: 'Checkmate the black king! Find the winning move.',
    chessSetup: {
      fen: '6k1/5ppp/8/8/8/8/5PPP/5RK1 w - - 0 1',
      correctMove: {
        from: 'f1',
        to: 'f8',
      },
      explanation: 'The rook delivers checkmate on f8!',
    },
    points: 20,
  },
  {
    id: 'q12',
    type: 'multipleChoice',
    difficulty: 'hard',
    text: 'What is a "fork" in chess?',
    options: [
      { id: 'q12a', text: 'When you attack two pieces at once', isCorrect: true },
      { id: 'q12b', text: 'When you castle', isCorrect: false },
      { id: 'q12c', text: 'When you promote a pawn', isCorrect: false },
      { id: 'q12d', text: 'When you trade pieces', isCorrect: false },
    ],
    points: 20,
  },
  {
    id: 'q13',
    type: 'chessMove',
    difficulty: 'hard',
    text: 'Use your queen to fork the king and rook!',
    chessSetup: {
      fen: '6k1/8/8/8/8/r7/8/3Q2K1 w - - 0 1',
      correctMove: {
        from: 'd1',
        to: 'd8',
      },
      explanation: 'Qd8+ forks the king and rook!',
    },
    points: 20,
  },
  {
    id: 'q14',
    type: 'multipleChoice',
    difficulty: 'hard',
    text: 'What happens when the king is in check and has no legal moves?',
    options: [
      { id: 'q14a', text: 'Stalemate', isCorrect: false },
      { id: 'q14b', text: 'Checkmate', isCorrect: true },
      { id: 'q14c', text: 'Draw', isCorrect: false },
      { id: 'q14d', text: 'Nothing', isCorrect: false },
    ],
    points: 20,
  },
  {
    id: 'q15',
    type: 'chessMove',
    difficulty: 'hard',
    text: 'Find the back rank checkmate!',
    chessSetup: {
      fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
      correctMove: {
        from: 'a1',
        to: 'a8',
      },
      explanation: 'Ra8# is checkmate - the king cannot escape!',
    },
    points: 20,
  },

  // Additional questions for variety
  {
    id: 'q16',
    type: 'multipleChoice',
    difficulty: 'easy',
    text: 'At the start of the game, which pieces are in the corners?',
    options: [
      { id: 'q16a', text: 'Knights', isCorrect: false },
      { id: 'q16b', text: 'Rooks', isCorrect: true },
      { id: 'q16c', text: 'Bishops', isCorrect: false },
      { id: 'q16d', text: 'Pawns', isCorrect: false },
    ],
    points: 10,
  },
  {
    id: 'q17',
    type: 'chessMove',
    difficulty: 'medium',
    text: 'Move the rook to attack the black king (check)!',
    chessSetup: {
      fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1',
      correctMove: {
        from: 'a1',
        to: 'a8',
      },
      explanation: 'Ra8+ puts the king in check!',
    },
    points: 15,
  },
  {
    id: 'q18',
    type: 'multipleChoice',
    difficulty: 'medium',
    text: 'Can a pawn move backwards?',
    options: [
      { id: 'q18a', text: 'Yes, always', isCorrect: false },
      { id: 'q18b', text: 'No, never', isCorrect: true },
      { id: 'q18c', text: 'Only when capturing', isCorrect: false },
      { id: 'q18d', text: 'Only on the first move', isCorrect: false },
    ],
    points: 15,
  },
  {
    id: 'q19',
    type: 'chessMove',
    difficulty: 'easy',
    text: 'Move the white king one square forward.',
    chessSetup: {
      fen: '8/8/8/8/8/8/4K3/8 w - - 0 1',
      correctMove: {
        from: 'e2',
        to: 'e3',
      },
      explanation: 'The king can move one square in any direction.',
    },
    points: 10,
  },
  {
    id: 'q20',
    type: 'multipleChoice',
    difficulty: 'hard',
    text: 'What is the goal of chess?',
    options: [
      { id: 'q20a', text: 'Capture all opponent pieces', isCorrect: false },
      { id: 'q20b', text: 'Checkmate the opponent king', isCorrect: true },
      { id: 'q20c', text: 'Get a pawn to the other side', isCorrect: false },
      { id: 'q20d', text: 'Capture the queen', isCorrect: false },
    ],
    points: 20,
  },
];
