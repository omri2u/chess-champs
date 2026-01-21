import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowLeft, Plus, Trash2, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import type { Question, Difficulty, QuestionType } from '@/types';

export default function QuestionsPage() {
  const router = useRouter();
  const { t, i18n } = useTranslation('common');
  const { questionBank, addQuestion, deleteQuestion } = useAppStore();

  const [isGenerating, setIsGenerating] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [questionType, setQuestionType] = useState<QuestionType>('multipleChoice');
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState([
    { text: '', isCorrect: false },
    { text: '', isCorrect: false },
    { text: '', isCorrect: false },
    { text: '', isCorrect: false },
  ]);
  const [chessFen, setChessFen] = useState('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
  const [correctMove, setCorrectMove] = useState({ from: '', to: '' });

  const generateAIQuestion = () => {
    // This is a simplified version - in a real app, you'd use an AI API
    const templates = {
      easy: [
        {
          text: 'Which piece moves in a straight line (horizontally or vertically)?',
          options: [
            { text: 'Bishop', isCorrect: false },
            { text: 'Rook', isCorrect: true },
            { text: 'Knight', isCorrect: false },
            { text: 'King', isCorrect: false },
          ],
        },
        {
          text: 'What do we call it when the king is attacked?',
          options: [
            { text: 'Checkmate', isCorrect: false },
            { text: 'Check', isCorrect: true },
            { text: 'Stalemate', isCorrect: false },
            { text: 'Capture', isCorrect: false },
          ],
        },
      ],
      medium: [
        {
          text: 'Can the king move into check?',
          options: [
            { text: 'Yes, always', isCorrect: false },
            { text: 'No, never', isCorrect: true },
            { text: 'Only if forced', isCorrect: false },
            { text: 'Only in endgame', isCorrect: false },
          ],
        },
        {
          text: 'What is the special move where the king and rook move together?',
          options: [
            { text: 'En Passant', isCorrect: false },
            { text: 'Castling', isCorrect: true },
            { text: 'Promotion', isCorrect: false },
            { text: 'Fork', isCorrect: false },
          ],
        },
      ],
      hard: [
        {
          text: 'What is a "pin" in chess?',
          options: [
            { text: 'When a piece cannot move without exposing a more valuable piece', isCorrect: true },
            { text: 'When you attack two pieces at once', isCorrect: false },
            { text: 'When you protect your king', isCorrect: false },
            { text: 'When you trade pieces', isCorrect: false },
          ],
        },
        {
          text: 'What is zugzwang?',
          options: [
            { text: 'A winning position', isCorrect: false },
            { text: 'A position where any move worsens your situation', isCorrect: true },
            { text: 'A type of opening', isCorrect: false },
            { text: 'A chess variant', isCorrect: false },
          ],
        },
      ],
    };

    const template = templates[difficulty][Math.floor(Math.random() * templates[difficulty].length)];
    setQuestionText(template.text);
    setOptions(template.options);
  };

  const handleSaveQuestion = () => {
    if (!questionText) {
      alert('Please enter a question');
      return;
    }

    const question: Question = {
      id: `q-${Date.now()}`,
      type: questionType,
      difficulty,
      text: questionText,
      points: difficulty === 'easy' ? 10 : difficulty === 'medium' ? 15 : 20,
    };

    if (questionType === 'multipleChoice') {
      if (options.some((opt) => !opt.text)) {
        alert('Please fill in all options');
        return;
      }
      if (!options.some((opt) => opt.isCorrect)) {
        alert('Please mark at least one correct answer');
        return;
      }
      question.options = options.map((opt, idx) => ({
        id: `opt-${Date.now()}-${idx}`,
        text: opt.text,
        isCorrect: opt.isCorrect,
      }));
    } else {
      if (!correctMove.from || !correctMove.to) {
        alert('Please specify the correct move');
        return;
      }
      question.chessSetup = {
        fen: chessFen,
        correctMove,
      };
    }

    addQuestion(question);
    resetForm();
  };

  const resetForm = () => {
    setQuestionText('');
    setOptions([
      { text: '', isCorrect: false },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false },
      { text: '', isCorrect: false },
    ]);
    setCorrectMove({ from: '', to: '' });
    setIsGenerating(false);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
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
              {t('teacher.questionBank')}
            </h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Create Question */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                {isGenerating ? 'Generate Question' : 'Create Question'}
              </h3>

              {!isGenerating ? (
                <button
                  onClick={() => setIsGenerating(true)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 font-bold mb-4"
                >
                  <Sparkles className="w-5 h-5" />
                  {t('teacher.generateQuestions')}
                </button>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Difficulty
                    </label>
                    <select
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type
                    </label>
                    <select
                      value={questionType}
                      onChange={(e) => setQuestionType(e.target.value as QuestionType)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="multipleChoice">Multiple Choice</option>
                      <option value="chessMove">Chess Move</option>
                    </select>
                  </div>

                  {questionType === 'multipleChoice' && (
                    <button
                      onClick={generateAIQuestion}
                      className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
                    >
                      Generate AI Question
                    </button>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Text
                    </label>
                    <textarea
                      value={questionText}
                      onChange={(e) => setQuestionText(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="Enter your question..."
                    />
                  </div>

                  {questionType === 'multipleChoice' ? (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Options
                      </label>
                      {options.map((opt, idx) => (
                        <div key={idx} className="flex items-center gap-2 mb-2">
                          <input
                            type="checkbox"
                            checked={opt.isCorrect}
                            onChange={(e) => {
                              const newOptions = [...options];
                              newOptions[idx].isCorrect = e.target.checked;
                              setOptions(newOptions);
                            }}
                            className="w-4 h-4"
                          />
                          <input
                            type="text"
                            value={opt.text}
                            onChange={(e) => {
                              const newOptions = [...options];
                              newOptions[idx].text = e.target.value;
                              setOptions(newOptions);
                            }}
                            className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded"
                            placeholder={`Option ${idx + 1}`}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Correct Move
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={correctMove.from}
                          onChange={(e) =>
                            setCorrectMove({ ...correctMove, from: e.target.value })
                          }
                          placeholder="From (e.g., e2)"
                          className="px-3 py-2 border border-gray-300 rounded-lg"
                        />
                        <input
                          type="text"
                          value={correctMove.to}
                          onChange={(e) =>
                            setCorrectMove({ ...correctMove, to: e.target.value })
                          }
                          placeholder="To (e.g., e4)"
                          className="px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveQuestion}
                      className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
                    >
                      {t('common.save')}
                    </button>
                    <button
                      onClick={resetForm}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                    >
                      {t('common.cancel')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Question List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                All Questions ({questionBank.length})
              </h3>

              {questionBank.length === 0 ? (
                <p className="text-gray-500 text-center py-12">
                  No questions yet. Create your first question!
                </p>
              ) : (
                <div className="space-y-3">
                  {questionBank.map((question) => (
                    <div
                      key={question.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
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
                            <span className="text-xs text-gray-500">{question.points} pts</span>
                          </div>
                          <p className="text-gray-800">{question.text}</p>
                        </div>
                        <button
                          onClick={() => deleteQuestion(question.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
