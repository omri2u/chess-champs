import { useState } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { ArrowLeft, Plus, Trash2, Users as UsersIcon } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import type { Classroom, Student } from '@/types';

export default function ClassroomsPage() {
  const router = useRouter();
  const { t, i18n } = useTranslation('common');
  const { classrooms, addClassroom, updateClassroom, deleteClassroom } = useAppStore();

  const [isCreating, setIsCreating] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [selectedClassroom, setSelectedClassroom] = useState<string | null>(null);
  const [newStudentName, setNewStudentName] = useState('');

  const handleCreateClassroom = () => {
    if (!newClassName.trim()) return;

    const classroom: Classroom = {
      id: `classroom-${Date.now()}`,
      name: newClassName,
      teacherId: 'teacher-1',
      students: [],
      createdAt: new Date().toISOString(),
    };

    addClassroom(classroom);
    setNewClassName('');
    setIsCreating(false);
  };

  const handleAddStudent = (classroomId: string) => {
    if (!newStudentName.trim()) return;

    const classroom = classrooms.find((c) => c.id === classroomId);
    if (!classroom) return;

    const student: Student = {
      id: `student-${Date.now()}`,
      name: newStudentName,
      classroomId,
    };

    updateClassroom(classroomId, {
      students: [...classroom.students, student],
    });

    setNewStudentName('');
  };

  const handleRemoveStudent = (classroomId: string, studentId: string) => {
    const classroom = classrooms.find((c) => c.id === classroomId);
    if (!classroom) return;

    updateClassroom(classroomId, {
      students: classroom.students.filter((s) => s.id !== studentId),
    });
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
              {t('teacher.manageClasses')}
            </h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Create Classroom Button */}
        <div className="mb-6">
          {isCreating ? (
            <div className="bg-white rounded-lg shadow p-4 flex gap-3">
              <input
                type="text"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                placeholder="Enter classroom name"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                autoFocus
              />
              <button
                onClick={handleCreateClassroom}
                className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
              >
                {t('common.save')}
              </button>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setNewClassName('');
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                {t('common.cancel')}
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsCreating(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 shadow-md"
            >
              <Plus className="w-5 h-5" />
              {t('teacher.createClass')}
            </button>
          )}
        </div>

        {/* Classrooms List */}
        {classrooms.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <UsersIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No classrooms yet</p>
            <p className="text-gray-400 text-sm mt-2">
              Create your first classroom to get started
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {classrooms.map((classroom) => (
              <div key={classroom.id} className="bg-white rounded-lg shadow">
                {/* Classroom Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{classroom.name}</h3>
                    <button
                      onClick={() => deleteClassroom(classroom.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {classroom.students.length} students
                  </p>
                </div>

                {/* Students List */}
                <div className="p-6">
                  <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                    {classroom.students.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center py-4">
                        No students yet
                      </p>
                    ) : (
                      classroom.students.map((student) => (
                        <div
                          key={student.id}
                          className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                        >
                          <span className="text-sm text-gray-900">{student.name}</span>
                          <button
                            onClick={() => handleRemoveStudent(classroom.id, student.id)}
                            className="p-1 text-red-500 hover:bg-red-100 rounded"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add Student Form */}
                  {selectedClassroom === classroom.id ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newStudentName}
                        onChange={(e) => setNewStudentName(e.target.value)}
                        placeholder="Student name"
                        className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        autoFocus
                      />
                      <button
                        onClick={() => {
                          handleAddStudent(classroom.id);
                          setSelectedClassroom(null);
                        }}
                        className="px-3 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 text-sm"
                      >
                        {t('common.add')}
                      </button>
                      <button
                        onClick={() => {
                          setSelectedClassroom(null);
                          setNewStudentName('');
                        }}
                        className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm"
                      >
                        {t('common.cancel')}
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setSelectedClassroom(classroom.id)}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 text-gray-600 hover:text-primary-600 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add Student
                    </button>
                  )}
                </div>
              </div>
            ))}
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
