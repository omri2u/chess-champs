import { useState } from 'react';
import { useTranslation } from 'next-i18next';
import ChessBoard from './ChessBoard';
import type { Question, StudentAnswer } from '@/types';
import { Chess } from 'chess.js';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: StudentAnswer) => void;
  existingAnswer?: StudentAnswer;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  existingAnswer,
}: QuestionCardProps) {
  const { t } = useTranslation('common');
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    existingAnswer?.selectedOptionId
  );
  const [chessMoveAnswer, setChessMoveAnswer] = useState<
    { from: string; to: string; promotion?: string } | undefined
  >(existingAnswer?.move);

  const handleMultipleChoiceSelect = (optionId: string) => {
    setSelectedOption(optionId);
    const isCorrect = question.options?.find((opt) => opt.id === optionId)?.isCorrect || false;

    const answer: StudentAnswer = {
      questionId: question.id,
      selectedOptionId: optionId,
      isCorrect,
      pointsEarned: isCorrect ? question.points : 0,
    };

    onAnswer(answer);
  };

  const handleChessMoveAnswer = (move: { from: string; to: string; promotion?: string }) => {
    setChessMoveAnswer(move);

    if (!question.chessSetup) return;

    const isCorrect =
      move.from === question.chessSetup.correctMove.from &&
      move.to === question.chessSetup.correctMove.to;

    const answer: StudentAnswer = {
      questionId: question.id,
      move,
      isCorrect,
      pointsEarned: isCorrect ? question.points : 0,
    };

    onAnswer(answer);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-medium text-gray-500">
          {t('assessment.question')} {questionNumber} {t('assessment.of')} {totalQuestions}
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(
            question.difficulty
          )}`}
        >
          {t(`questions.difficulty.${question.difficulty}`)}
        </span>
      </div>

      {/* Question Text */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
          {question.text}
        </h3>
      </div>

      {/* Multiple Choice Questions */}
      {question.type === 'multipleChoice' && question.options && (
        <div className="space-y-3">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {t('assessment.selectAnswer')}
          </p>
          {question.options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleMultipleChoiceSelect(option.id)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedOption === option.id
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 hover:border-primary-300 dark:border-gray-700'
              }`}
            >
              <div className="flex items-center">
                <div
                  className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                    selectedOption === option.id
                      ? 'border-primary-500 bg-primary-500'
                      : 'border-gray-300'
                  }`}
                >
                  {selectedOption === option.id && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                <span className="text-gray-800 dark:text-white">{option.text}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Chess Move Questions */}
      {question.type === 'chessMove' && question.chessSetup && (
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {t('assessment.makeYourMove')}
          </p>
          <div className="flex justify-center">
            <ChessBoard
              initialPosition={question.chessSetup.fen}
              onMove={handleChessMoveAnswer}
              interactive={true}
              boardWidth={Math.min(window.innerWidth - 100, 500)}
              showHint={true}
            />
          </div>
          {chessMoveAnswer && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                {t('assessment.yourAnswer')}: {chessMoveAnswer.from.toUpperCase()} →{' '}
                {chessMoveAnswer.to.toUpperCase()}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
