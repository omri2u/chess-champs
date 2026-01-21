import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import {
  Users,
  FileText,
  BarChart3,
  BookOpen,
  Plus,
  Settings,
  Globe,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';

export default function TeacherDashboard() {
  const router = useRouter();
  const { t, i18n } = useTranslation('common');
  const { classrooms, assessments, results } = useAppStore();

  const toggleLanguage = () => {
    const newLocale = i18n.language === 'en' ? 'he' : 'en';
    router.push(router.pathname, router.asPath, { locale: newLocale });
  };

  const stats = {
    totalClasses: classrooms.length,
    totalAssessments: assessments.length,
    totalStudents: classrooms.reduce((sum, c) => sum + c.students.length, 0),
    completedTests: results.length,
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${i18n.language === 'he' ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <div className="text-3xl mr-3">♟️</div>
              <h1 className="text-2xl font-bold text-gray-900">{t('appName')}</h1>
            </div>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Globe className="w-4 h-4" />
              {i18n.language === 'en' ? 'עברית' : 'English'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {t('teacher.dashboard')}
          </h2>
          <p className="text-gray-600">
            Manage your classrooms, create assessments, and track student progress
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('teacher.manageClasses')}</p>
                <p className="text-3xl font-bold text-primary-600">{stats.totalClasses}</p>
              </div>
              <Users className="w-12 h-12 text-primary-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-3xl font-bold text-secondary-600">{stats.totalStudents}</p>
              </div>
              <Users className="w-12 h-12 text-secondary-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Assessments</p>
                <p className="text-3xl font-bold text-blue-600">{stats.totalAssessments}</p>
              </div>
              <FileText className="w-12 h-12 text-blue-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed Tests</p>
                <p className="text-3xl font-bold text-purple-600">{stats.completedTests}</p>
              </div>
              <BarChart3 className="w-12 h-12 text-purple-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Manage Classrooms */}
          <button
            onClick={() => router.push('/teacher/classrooms')}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 text-left group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary-100 rounded-lg group-hover:bg-primary-200 transition-colors">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <Plus className="w-5 h-5 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {t('teacher.manageClasses')}
            </h3>
            <p className="text-gray-600 text-sm">
              Create and manage your classrooms and students
            </p>
          </button>

          {/* Create Assessment */}
          <button
            onClick={() => router.push('/teacher/assessments/create')}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 text-left group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <Plus className="w-5 h-5 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {t('teacher.createTest')}
            </h3>
            <p className="text-gray-600 text-sm">
              Build a new assessment with custom questions
            </p>
          </button>

          {/* View Results */}
          <button
            onClick={() => router.push('/teacher/results')}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 text-left group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                <BarChart3 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {t('teacher.viewResults')}
            </h3>
            <p className="text-gray-600 text-sm">
              View analytics and student performance data
            </p>
          </button>

          {/* Question Bank */}
          <button
            onClick={() => router.push('/teacher/questions')}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 text-left group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-secondary-100 rounded-lg group-hover:bg-secondary-200 transition-colors">
                <BookOpen className="w-6 h-6 text-secondary-600" />
              </div>
              <Plus className="w-5 h-5 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {t('teacher.questionBank')}
            </h3>
            <p className="text-gray-600 text-sm">
              Manage and generate questions for assessments
            </p>
          </button>

          {/* Settings */}
          <button
            onClick={() => router.push('/teacher/settings')}
            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 text-left group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gray-100 rounded-lg group-hover:bg-gray-200 transition-colors">
                <Settings className="w-6 h-6 text-gray-600" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Settings</h3>
            <p className="text-gray-600 text-sm">
              Configure scoring ratios and preferences
            </p>
          </button>
        </div>

        {/* Recent Activity */}
        {results.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {results.slice(0, 5).map((result) => (
                <div
                  key={result.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{result.studentName}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(result.completedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary-600">
                      {result.finalScore}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
