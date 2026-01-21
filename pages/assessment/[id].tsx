import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ChevronLeft, ChevronRight, Trophy, Sparkles } from 'lucide-react';
import QuestionCard from '@/components/QuestionCard';
import { useAppStore } from '@/store/appStore';
import type { StudentAnswer, StudentResult } from '@/types';

export default function AssessmentPage() {
  const router = useRouter();
  const { id } = router.query;
  const { t } = useTranslation('common');

  const { getAssessment, addResult } = useAppStore();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<StudentAnswer[]>([]);
  const [studentName, setStudentName] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const assessment = id ? getAssessment(id as string) : undefined;

  useEffect(() => {
    if (!assessment) {
      // Redirect if assessment not found
      // In a real app, you'd handle this better
      console.error('Assessment not found');
    }
  }, [assessment]);

  if (!assessment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-xl text-gray-600">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  const currentQuestion = assessment.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / assessment.questions.length) * 100;

  const handleStart = () => {
    if (studentName.trim()) {
      setIsStarted(true);
    }
  };

  const handleAnswer = (answer: StudentAnswer) => {
    const updatedAnswers = [...answers];
    const existingIndex = updatedAnswers.findIndex(
      (a) => a.questionId === answer.questionId
    );

    if (existingIndex >= 0) {
      updatedAnswers[existingIndex] = answer;
    } else {
      updatedAnswers.push(answer);
    }

    setAnswers(updatedAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < assessment.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    // Calculate score
    const totalPoints = assessment.questions.reduce((sum, q) => sum + q.points, 0);
    const earnedPoints = answers.reduce((sum, a) => sum + a.pointsEarned, 0);
    const automaticScore = Math.round((earnedPoints / totalPoints) * 100);

    const result: StudentResult = {
      id: `result-${Date.now()}`,
      assessmentId: assessment.id,
      studentId: `student-${Date.now()}`,
      studentName,
      answers,
      automaticScore,
      finalScore: automaticScore, // Will be recalculated when teacher adds their score
      completedAt: new Date().toISOString(),
    };

    addResult(result);
    setFinalScore(automaticScore);
    setIsCompleted(true);
  };

  const getEncouragementMessage = (score: number) => {
    if (score >= 90) return t('results.excellent');
    if (score >= 75) return t('results.great');
    if (score >= 60) return t('results.good');
    return t('results.keepPracticing');
  };

  // Welcome Screen
  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <Sparkles className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {t('student.welcome')}
            </h1>
            <p className="text-gray-600">{assessment.title}</p>
          </div>

          <div className="mb-6">
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder={t('student.enterName')}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none text-center text-lg"
            />
          </div>

          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-700">
              📝 {assessment.questions.length} {t('assessment.question')}s
            </p>
            <p className="text-sm text-gray-700 mt-1">⏱️ Take your time!</p>
            <p className="text-sm text-gray-700 mt-1">🎯 Do your best!</p>
          </div>

          <button
            onClick={handleStart}
            disabled={!studentName.trim()}
            className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold py-3 px-6 rounded-lg hover:from-primary-600 hover:to-secondary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
          >
            {t('student.startTest')} 🚀
          </button>
        </div>
      </div>
    );
  }

  // Results Screen
  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <Trophy className="w-20 h-20 mx-auto text-yellow-500 mb-4" />
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {t('results.title')}
          </h1>
          <p className="text-xl text-gray-600 mb-6">{getEncouragementMessage(finalScore)}</p>

          <div className="mb-6 p-6 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-lg">
            <div className="text-6xl font-bold text-primary-600 mb-2">
              {finalScore}%
            </div>
            <p className="text-gray-600">{t('results.score')}</p>
          </div>

          <div className="space-y-2 mb-6">
            <p className="text-sm text-gray-600">
              ✅ Correct: {answers.filter((a) => a.isCorrect).length} / {answers.length}
            </p>
            <p className="text-sm text-gray-600">
              ⭐ Points: {answers.reduce((sum, a) => sum + a.pointsEarned, 0)} /{' '}
              {assessment.questions.reduce((sum, q) => sum + q.points, 0)}
            </p>
          </div>

          <button
            onClick={() => router.push('/')}
            className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold py-3 px-6 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all"
          >
            {t('common.back')} 🏠
          </button>
        </div>
      </div>
    );
  }

  // Assessment Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="bg-white rounded-full h-4 shadow-inner overflow-hidden">
            <div
              className="bg-gradient-to-r from-primary-500 to-secondary-500 h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-center text-sm text-gray-600">
            {currentQuestionIndex + 1} / {assessment.questions.length}
          </div>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={assessment.questions.length}
          onAnswer={handleAnswer}
          existingAnswer={answers.find((a) => a.questionId === currentQuestion.id)}
        />

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6 max-w-3xl mx-auto">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-lg shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            {t('assessment.previous')}
          </button>

          {currentQuestionIndex === assessment.questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={answers.length !== assessment.questions.length}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold"
            >
              {t('assessment.submit')} 🎉
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all font-bold"
            >
              {t('assessment.next')}
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}

export async function getStaticPaths() {
  return {
    paths: [],
    fallback: 'blocking',
  };
}
