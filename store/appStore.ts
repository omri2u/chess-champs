import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Classroom, Assessment, StudentResult, Question } from '@/types';

interface AppState {
  // Classrooms
  classrooms: Classroom[];
  addClassroom: (classroom: Classroom) => void;
  updateClassroom: (id: string, classroom: Partial<Classroom>) => void;
  deleteClassroom: (id: string) => void;
  getClassroom: (id: string) => Classroom | undefined;

  // Assessments
  assessments: Assessment[];
  addAssessment: (assessment: Assessment) => void;
  updateAssessment: (id: string, assessment: Partial<Assessment>) => void;
  deleteAssessment: (id: string) => void;
  getAssessment: (id: string) => Assessment | undefined;

  // Results
  results: StudentResult[];
  addResult: (result: StudentResult) => void;
  updateResult: (id: string, result: Partial<StudentResult>) => void;
  getResultsByAssessment: (assessmentId: string) => StudentResult[];
  getResultsByStudent: (studentId: string) => StudentResult[];

  // Question Bank
  questionBank: Question[];
  addQuestion: (question: Question) => void;
  updateQuestion: (id: string, question: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  getQuestionsByDifficulty: (difficulty: string) => Question[];
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Classrooms
      classrooms: [],
      addClassroom: (classroom) =>
        set((state) => ({ classrooms: [...state.classrooms, classroom] })),
      updateClassroom: (id, updates) =>
        set((state) => ({
          classrooms: state.classrooms.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        })),
      deleteClassroom: (id) =>
        set((state) => ({
          classrooms: state.classrooms.filter((c) => c.id !== id),
        })),
      getClassroom: (id) => get().classrooms.find((c) => c.id === id),

      // Assessments
      assessments: [],
      addAssessment: (assessment) =>
        set((state) => ({ assessments: [...state.assessments, assessment] })),
      updateAssessment: (id, updates) =>
        set((state) => ({
          assessments: state.assessments.map((a) =>
            a.id === id ? { ...a, ...updates } : a
          ),
        })),
      deleteAssessment: (id) =>
        set((state) => ({
          assessments: state.assessments.filter((a) => a.id !== id),
        })),
      getAssessment: (id) => get().assessments.find((a) => a.id === id),

      // Results
      results: [],
      addResult: (result) =>
        set((state) => ({ results: [...state.results, result] })),
      updateResult: (id, updates) =>
        set((state) => ({
          results: state.results.map((r) =>
            r.id === id ? { ...r, ...updates } : r
          ),
        })),
      getResultsByAssessment: (assessmentId) =>
        get().results.filter((r) => r.assessmentId === assessmentId),
      getResultsByStudent: (studentId) =>
        get().results.filter((r) => r.studentId === studentId),

      // Question Bank
      questionBank: [],
      addQuestion: (question) =>
        set((state) => ({ questionBank: [...state.questionBank, question] })),
      updateQuestion: (id, updates) =>
        set((state) => ({
          questionBank: state.questionBank.map((q) =>
            q.id === id ? { ...q, ...updates } : q
          ),
        })),
      deleteQuestion: (id) =>
        set((state) => ({
          questionBank: state.questionBank.filter((q) => q.id !== id),
        })),
      getQuestionsByDifficulty: (difficulty) =>
        get().questionBank.filter((q) => q.difficulty === difficulty),
    }),
    {
      name: 'chess-champs-storage',
    }
  )
);
