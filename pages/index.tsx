import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { GraduationCap, Users, Globe } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { t, i18n } = useTranslation('common');

  const toggleLanguage = () => {
    const newLocale = i18n.language === 'en' ? 'he' : 'en';
    router.push(router.pathname, router.asPath, { locale: newLocale });
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 ${
        i18n.language === 'he' ? 'rtl' : 'ltr'
      }`}
    >
      {/* Header */}
      <header className="absolute top-0 right-0 p-6">
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm hover:bg-white rounded-lg transition-colors shadow-md"
        >
          <Globe className="w-4 h-4" />
          {i18n.language === 'en' ? 'עברית' : 'English'}
        </button>
      </header>

      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8">
            <div className="text-8xl mb-4">♟️</div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              {t('appName')}
            </h1>
            <p className="text-xl text-gray-600">
              {t('welcome')}
            </p>
          </div>

          {/* Description */}
          <div className="mb-12 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl">
            <p className="text-lg text-gray-700">
              A fun and engaging chess assessment platform for young learners.
              <br />
              Track progress, evaluate skills, and inspire the next generation of chess champions!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Teacher Portal */}
            <button
              onClick={() => router.push('/teacher')}
              className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all p-8 text-left transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-4 bg-primary-100 rounded-xl group-hover:bg-primary-200 transition-colors">
                  <GraduationCap className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-3xl">👨‍🏫</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Teacher Portal</h3>
              <p className="text-gray-600">
                Create classrooms, build assessments, and track student progress
              </p>
            </button>

            {/* Student Portal */}
            <button
              onClick={() => alert('Please get assessment link from your teacher')}
              className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all p-8 text-left transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-4 bg-secondary-100 rounded-xl group-hover:bg-secondary-200 transition-colors">
                  <Users className="w-8 h-8 text-secondary-600" />
                </div>
                <div className="text-3xl">🎓</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Student Portal</h3>
              <p className="text-gray-600">
                Take assessments and show your chess knowledge!
              </p>
            </button>
          </div>

          {/* Features */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="p-4 bg-white/60 backdrop-blur-sm rounded-lg">
              🎯 Interactive chess board questions
            </div>
            <div className="p-4 bg-white/60 backdrop-blur-sm rounded-lg">
              📊 Detailed analytics & insights
            </div>
            <div className="p-4 bg-white/60 backdrop-blur-sm rounded-lg">
              🌐 English & Hebrew support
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
