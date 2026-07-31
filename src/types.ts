export type Difficulty = 'Pemula' | 'Menengah' | 'Lanjutan';

export type Category = 
  | 'Dasar'
  | 'Struktur Data'
  | 'Fungsi & Modul'
  | 'File & I/O'
  | 'OOP (Pemrograman Berbasis Objek)'
  | 'Pengembangan Lanjutan'
  | 'Sains Data & Otomasi'
  | 'Proyek & Karir';

export interface CodeSnippet {
  title: string;
  code: string;
  explanation: string[];
}

export interface Exercise {
  question: string;
  hint: string;
  initialCode: string;
  expectedOutput: string;
  solutionCode: string;
  explanation: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: number;
  slug: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  durationMinutes: number;
  summary: string;
  objectives: string[];
  introduction: string;
  coreConcepts: {
    heading: string;
    description: string;
    indonesianExample: string;
  }[];
  codeSnippets: CodeSnippet[];
  commonErrors: {
    error: string;
    cause: string;
    fix: string;
  }[];
  tips: string[];
  summaryPoints: string[];
  exercise: Exercise;
  quizQuestions: QuizQuestion[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  difficulty: Difficulty;
  timeEstimate: string;
  description: string;
  requirements: string[];
  stepByStep: string[];
  initialCode: string;
  solutionCode: string;
  previewDescription: string;
}

export interface UserProgress {
  completedLessons: number[]; // Array of lesson IDs
  bookmarkedLessons: number[];
  favoriteLessons: number[];
  completedProjects: string[];
  quizScores: Record<number, number>; // lessonId -> percentage score
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  totalXp: number;
  userLevel: number;
  userNotes: Record<number, string>; // lessonId -> markdown note
  savedPlaygroundCodes: Array<{ id: string; name: string; code: string; date: string }>;
  studentName: string;
  theme: 'dark' | 'light';
  fontSize: number; // e.g. 14, 16, 18
  soundEnabled: boolean;
}

export interface Flashcard {
  id: string;
  category: string;
  frontTitle: string;
  frontDesc: string;
  backCode: string;
  backExplanation: string;
}

export interface BuiltinFunction {
  name: string;
  category: string;
  syntax: string;
  description: string;
  example: string;
}

export interface StandardLibModule {
  name: string;
  description: string;
  commonFunctions: string[];
  example: string;
}

export interface CheatSheetItem {
  category: string;
  title: string;
  code: string;
  description: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}
