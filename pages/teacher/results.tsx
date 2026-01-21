import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowLeft, Edit2, Save, X } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useAppStore } from '@/store/appStore';
import type { StudentResult } from '@/types';

export default function ResultsPage() {
  const router = useRouter();
  const { t, i18n } = useTranslation('common');
  const { results, assessments, updateResult } = useAppStore();

  const [selectedAssessment, setSelectedAssessment] = useState('');
  const [editingResult, setEditingResult] = useState<string | null>(null);
  const [teacherScoreInput, setTeacherScoreInput] = useState<number>(0);

  const filteredResults = selectedAssessment
    ? results.filter((r) => r.assessmentId === selectedAssessment)
    : results;

  const assessment = selectedAssessment
    ? assessments.find((a) => a.id === selectedAssessment)
    : null;

  const handleSaveTeacherScore = (result: StudentResult) => {
    if (!assessment) return;

    const finalScore = Math.round(
      result.automaticScore * assessment.autoScoreWeight +
        teacherScoreInput * assessment.teacherScoreWeight
    );

    updateResult(result.id, {
      teacherScore: teacherScoreInput,
      finalScore,
    });

    setEditingResult(null);
    setTeacherScoreInput(0);
  };

  // Prepare data for charts
  const scoreDistribution = [
    {
      range: '0-59',
      count: filteredResults.filter((r) => r.finalScore < 60).length,
    },
    {
      range: '60-74',
      count: filteredResults.filter((r) => r.finalScore >= 60 && r.finalScore < 75).length,
    },
    {
      range: '75-89',
      count: filteredResults.filter((r) => r.finalScore >= 75 && r.finalScore < 90).length,
    },
    {
      range: '90-100',
      count: filteredResults.filter((r) => r.finalScore >= 90).length,
    },
  ];

  const averageScore =
    filteredResults.length > 0
      ? Math.round(
          filteredResults.reduce((sum, r) => sum + r.finalScore, 0) / filteredResults.length
        )
      : 0;

  const COLORS = ['#f87171', '#fbbf24', '#60a5fa', '#34d399'];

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
              {t('analytics.title')}
            </h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Assessment Filter */}
        <div className="mb-6 bg-white rounded-lg shadow p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Assessment
          </label>
          <select
            value={selectedAssessment}
            onChange={(e) => setSelectedAssessment(e.target.value)}
            className="w-full md:w-96 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">All Assessments</option>
            {assessments.map((assessment) => (
              <option key={assessment.id} value={assessment.id}>
                {assessment.title}
              </option>
            ))}
          </select>
        </div>

        {filteredResults.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 text-lg">No results yet</p>
            <p className="text-gray-400 text-sm mt-2">
              Results will appear here once students complete assessments
            </p>
          </div>
        ) : (
          <>
            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm text-gray-600 mb-1">
                  {t('analytics.studentsCompleted')}
                </p>
                <p className="text-4xl font-bold text-primary-600">
                  {filteredResults.length}
                </p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm text-gray-600 mb-1">
                  {t('analytics.averageScore')}
                </p>
                <p className="text-4xl font-bold text-secondary-600">{averageScore}%</p>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm text-gray-600 mb-1">Success Rate (≥75%)</p>
                <p className="text-4xl font-bold text-blue-600">
                  {filteredResults.length > 0
                    ? Math.round(
                        (filteredResults.filter((r) => r.finalScore >= 75).length /
                          filteredResults.length) *
                          100
                      )
                    : 0}
                  %
                </p>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Score Distribution Bar Chart */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  {t('analytics.distribution')}
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={scoreDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="range" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#f97316" name="Students" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Score Distribution Pie Chart */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Distribution by Range
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={scoreDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ range, count }) => `${range}: ${count}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {scoreDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Student Results Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">Student Results</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Student
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('results.automaticScore')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('results.teacherScore')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('results.finalScore')}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredResults.map((result) => (
                      <tr key={result.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {result.studentName}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">
                            {new Date(result.completedAt).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">
                            {result.automaticScore}%
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {editingResult === result.id ? (
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={teacherScoreInput}
                              onChange={(e) =>
                                setTeacherScoreInput(Number(e.target.value))
                              }
                              className="w-20 px-2 py-1 border border-gray-300 rounded"
                            />
                          ) : (
                            <div className="text-sm font-semibold text-gray-900">
                              {result.teacherScore !== undefined
                                ? `${result.teacherScore}%`
                                : '-'}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-3 py-1 inline-flex text-sm leading-5 font-bold rounded-full ${
                              result.finalScore >= 90
                                ? 'bg-green-100 text-green-800'
                                : result.finalScore >= 75
                                ? 'bg-blue-100 text-blue-800'
                                : result.finalScore >= 60
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {result.finalScore}%
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {editingResult === result.id ? (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleSaveTeacherScore(result)}
                                className="text-green-600 hover:text-green-900"
                              >
                                <Save className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  setEditingResult(null);
                                  setTeacherScoreInput(0);
                                }}
                                className="text-red-600 hover:text-red-900"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingResult(result.id);
                                setTeacherScoreInput(result.teacherScore || 0);
                              }}
                              className="text-primary-600 hover:text-primary-900 flex items-center gap-1"
                            >
                              <Edit2 className="w-4 h-4" />
                              Edit
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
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
