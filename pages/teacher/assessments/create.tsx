import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowLeft, Plus, Trash2, Save, CheckCircle } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { sampleQuestions } from '@/data/sampleQuestions';
import type { Question, Assessment } from '@/types';

export default function CreateAssessment() {
  const router = useRouter();
  const { t, i18n } = useTranslation('common');
  const { classrooms, addAssessment, questionBank, addQuestion } = useAppStore();

  const [title, setTitle] = useState('');
  const [selectedClassroom, setSelectedClassroom] = useState('');
  const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
  const [autoScoreWeight, setAutoScoreWeight] = useState(70);
  const [availableQuestions, setAvailableQuestions] = useState<Question[]>([]);
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');

  useEffect(() => {
    // Initialize question bank with sample questions if empty
    if (questionBank.length === 0) {
      sampleQuestions.forEach((q) => addQuestion(q));
      setAvailableQuestions(sampleQuestions);
    } else {
      setAvailableQuestions(questionBank);
    }
  }, [questionBank, addQuestion]);

  const filteredQuestions = availableQuestions.filter((q) =>
    filterDifficulty === 'all' ? true : q.difficulty === filterDifficulty
  );

  const toggleQuestionSelection = (question: Question) => {
    if (selectedQuestions.find((q) => q.id === question.id)) {
      setSelectedQuestions(selectedQuestions.filter((q) => q.id !== question.id));
    } else {
      if (selectedQuestions.length < 10) {
        setSelectedQuestions([...selectedQuestions, question]);
      }
    }
  };

  const moveQuestionUp = (index: number) => {
    if (index > 0) {
      const newQuestions = [...selectedQuestions];
      [newQuestions[index - 1], newQuestions[index]] = [
        newQuestions[index],
        newQuestions[index - 1],
      ];
      setSelectedQuestions(newQuestions);
    }
  };

  const moveQuestionDown = (index: number) => {
    if (index < selectedQuestions.length - 1) {
      const newQuestions = [...selectedQuestions];
      [newQuestions[index], newQuestions[index + 1]] = [
        newQuestions[index + 1],
        newQuestions[index],
      ];
      setSelectedQuestions(newQuestions);
    }
  };

  const handleSave = () => {
    if (!title || !selectedClassroom || selectedQuestions.length === 0) {
      alert('Please fill in all required fields');
      return;
    }

    const teacherScoreWeight = 100 - autoScoreWeight;

    const assessment: Assessment = {
      id: `assessment-${Date.now()}`,
      title,
      classroomId: selectedClassroom,
      questions: selectedQuestions,
      maxQuestions: 10,
      autoScoreWeight: autoScoreWeight / 100,
      teacherScoreWeight: teacherScoreWeight / 100,
      createdAt: new Date().toISOString(),
    };

    addAssessment(assessment);
    router.push('/teacher');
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
    <div className={`min-h-screen bg-gray-50 ${i18n.language === 'he' ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/teacher')}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              {t('teacher.createTest')}
            </h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Configuration */}
          <div className="lg:col-span-1 space-y-6">
            {/* Basic Info */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Assessment Details</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Mid-Year Chess Assessment"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Classroom
                  </label>
                  <select
                    value={selectedClassroom}
                    onChange={(e) => setSelectedClassroom(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Select a classroom</option>
                    {classrooms.map((classroom) => (
                      <option key={classroom.id} value={classroom.id}>
                        {classroom.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Scoring Ratio
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Automatic</span>
                      <span className="text-sm font-bold text-primary-600">
                        {autoScoreWeight}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={autoScoreWeight}
                      onChange={(e) => setAutoScoreWeight(Number(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Teacher Override</span>
                      <span className="text-sm font-bold text-secondary-600">
                        {100 - autoScoreWeight}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Selected Questions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Selected Questions ({selectedQuestions.length}/10)
              </h3>

              {selectedQuestions.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No questions selected yet
                </p>
              ) : (
                <div className="space-y-2">
                  {selectedQuestions.map((q, index) => (
                    <div
                      key={q.id}
                      className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
                    >
                      <span className="text-sm font-bold text-gray-500">{index + 1}.</span>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${getDifficultyColor(
                          q.difficulty
                        )}`}
                      >
                        {q.difficulty}
                      </span>
                      <button
                        onClick={() => toggleQuestionSelection(q)}
                        className="ml-auto p-1 hover:bg-gray-200 rounded"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() => moveQuestionUp(index)}
                          disabled={index === 0}
                          className="text-xs text-gray-500 hover:text-gray-700 disabled:opacity-30"
                        >
                          ▲
                        </button>
                        <button
                          onClick={() => moveQuestionDown(index)}
                          disabled={index === selectedQuestions.length - 1}
                          className="text-xs text-gray-500 hover:text-gray-700 disabled:opacity-30"
                        >
                          ▼
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={handleSave}
                disabled={
                  !title || !selectedClassroom || selectedQuestions.length === 0
                }
                className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg hover:from-primary-600 hover:to-secondary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold"
              >
                <Save className="w-5 h-5" />
                {t('common.save')} Assessment
              </button>
            </div>
          </div>

          {/* Right Column - Question Bank */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">
                  {t('teacher.questionBank')}
                </h3>

                <div className="flex gap-2">
                  <button
                    onClick={() => setFilterDifficulty('all')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium ${
                      filterDifficulty === 'all'
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilterDifficulty('easy')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium ${
                      filterDifficulty === 'easy'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Easy
                  </button>
                  <button
                    onClick={() => setFilterDifficulty('medium')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium ${
                      filterDifficulty === 'medium'
                        ? 'bg-yellow-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Medium
                  </button>
                  <button
                    onClick={() => setFilterDifficulty('hard')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium ${
                      filterDifficulty === 'hard'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Hard
                  </button>
                </div>
              </div>

              <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto">
                {filteredQuestions.map((question) => {
                  const isSelected = selectedQuestions.find((q) => q.id === question.id);
                  return (
                    <div
                      key={question.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        isSelected
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-primary-300'
                      }`}
                      onClick={() => toggleQuestionSelection(question)}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span
                              className={`px-2 py-1 rounded text-xs font-semibold ${getDifficultyColor(
                                question.difficulty
                              )}`}
                            >
                              {question.difficulty}
                            </span>
                            <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800">
                              {question.type === 'multipleChoice'
                                ? 'Multiple Choice'
                                : 'Chess Move'}
                            </span>
                            <span className="text-xs text-gray-500">
                              {question.points} pts
                            </span>
                          </div>
                          <p className="text-sm text-gray-800">{question.text}</p>
                        </div>
                        {isSelected && <CheckCircle className="w-5 h-5 text-primary-500" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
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
