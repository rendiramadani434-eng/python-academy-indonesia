import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Bookmark, 
  Star, 
  Play, 
  Copy, 
  Check, 
  AlertTriangle, 
  Lightbulb, 
  ChevronLeft, 
  ChevronRight, 
  Edit3, 
  Save, 
  Code, 
  Sparkles,
  HelpCircle,
  FileText
} from 'lucide-react';
import { Lesson, UserProgress } from '../types';
import { executePythonCode } from '../services/pyodideService';

interface LessonViewProps {
  lesson: Lesson;
  progress: UserProgress;
  onToggleComplete: (id: number) => void;
  onToggleBookmark: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onSaveNote: (id: number, note: string) => void;
  onPrevLesson: () => void;
  onNextLesson: () => void;
  onOpenPlaygroundWithCode: (code: string) => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  progress,
  onToggleComplete,
  onToggleBookmark,
  onToggleFavorite,
  onSaveNote,
  onPrevLesson,
  onNextLesson,
  onOpenPlaygroundWithCode,
  hasPrev,
  hasNext,
}) => {
  const isCompleted = progress.completedLessons.includes(lesson.id);
  const isBookmarked = progress.bookmarkedLessons.includes(lesson.id);
  const isFavorite = progress.favoriteLessons.includes(lesson.id);

  // Exercise state
  const [exerciseCode, setExerciseCode] = useState(lesson.exercise.initialCode);
  const [exerciseOutput, setExerciseOutput] = useState('');
  const [exerciseError, setExerciseError] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [exercisePassed, setExercisePassed] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // Notes state
  const [userNote, setUserNote] = useState(progress.userNotes[lesson.id] || '');
  const [isNoteSaved, setIsNoteSaved] = useState(false);

  // Copy code feedback
  const [copiedSnippetIndex, setCopiedSnippetIndex] = useState<number | null>(null);

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedSnippetIndex(index);
    setTimeout(() => setCopiedSnippetIndex(null), 2000);
  };

  const handleRunExercise = async () => {
    setIsExecuting(true);
    setExerciseOutput('');
    setExerciseError(null);
    setExercisePassed(null);

    const result = await executePythonCode(exerciseCode);
    setIsExecuting(false);

    if (result.error) {
      setExerciseError(result.error);
      setExercisePassed(false);
    } else {
      const outputClean = result.stdout.trim();
      setExerciseOutput(outputClean);

      const expected = lesson.exercise.expectedOutput.trim();
      if (expected === '' || outputClean === expected || outputClean.includes(expected)) {
        setExercisePassed(true);
        if (!isCompleted) {
          onToggleComplete(lesson.id);
        }
      } else {
        setExercisePassed(false);
      }
    }
  };

  const handleSaveNote = () => {
    onSaveNote(lesson.id, userNote);
    setIsNoteSaved(true);
    setTimeout(() => setIsNoteSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      
      {/* Lesson Header */}
      <div className="bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-md font-semibold">
              Modul #{lesson.id}
            </span>
            <span className="px-2.5 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-md font-medium">
              {lesson.category}
            </span>
            <span className={`px-2.5 py-1 rounded-md font-medium ${
              lesson.difficulty === 'Pemula'
                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                : lesson.difficulty === 'Menengah'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
            }`}>
              {lesson.difficulty}
            </span>
            <span className="text-slate-500">• {lesson.durationMinutes} Menit</span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(lesson.id)}
              className={`p-2 rounded-md border transition-all ${
                isFavorite
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  : 'bg-white/5 text-slate-400 border-white/10 hover:text-slate-200'
              }`}
              title={isFavorite ? 'Hapus dari Favorit' : 'Tambah ke Favorit'}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
            </button>

            <button
              onClick={() => onToggleBookmark(lesson.id)}
              className={`p-2 rounded-md border transition-all ${
                isBookmarked
                  ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                  : 'bg-white/5 text-slate-400 border-white/10 hover:text-slate-200'
              }`}
              title={isBookmarked ? 'Hapus Bookmark' : 'Simpan Bookmark'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-blue-400' : ''}`} />
            </button>

            <button
              onClick={() => onToggleComplete(lesson.id)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md border text-xs font-semibold transition-all ${
                isCompleted
                  ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-500/20'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Selesai Dipelajari
                </>
              ) : (
                <>
                  <Circle className="w-4 h-4" /> Tandai Selesai
                </>
              )}
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {lesson.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            {lesson.summary}
          </p>
        </div>

        {/* Objectives */}
        <div className="bg-[#0d1117] p-4 rounded-xl border border-white/10 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> Tujuan Pembelajaran:
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
            {lesson.objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Introduction & Core Concepts */}
      <section className="space-y-6">
        <div className="bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-400" /> Pendahuluan Materi
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {lesson.introduction}
          </p>

          <div className="space-y-6">
            {lesson.coreConcepts.map((concept, idx) => (
              <div key={idx} className="bg-[#0d1117] p-5 rounded-xl border border-white/10 space-y-3">
                <h3 className="text-base font-bold text-blue-400">
                  {idx + 1}. {concept.heading}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {concept.description}
                </p>

                <div className="bg-blue-500/10 p-3.5 rounded-lg border border-blue-500/20 text-xs text-blue-200">
                  <strong className="block text-blue-400 mb-1">
                    💡 Contoh Kasus Nyata di Indonesia:
                  </strong>
                  {concept.indonesianExample}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Snippets */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Code className="w-5 h-5 text-blue-400" /> Contoh Kode & Penjelasan
        </h2>

        {lesson.codeSnippets.map((snippet, sIdx) => (
          <div key={sIdx} className="bg-[#161b22] rounded-xl overflow-hidden border border-white/10 space-y-0">
            {/* Snippet Header */}
            <div className="bg-[#0d1117] px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                {snippet.title}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyCode(snippet.code, sIdx)}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 hover:bg-white/10 text-slate-300 rounded text-xs transition-colors border border-white/10"
                >
                  {copiedSnippetIndex === sIdx ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-400" /> Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Salin Kode
                    </>
                  )}
                </button>

                <button
                  onClick={() => onOpenPlaygroundWithCode(snippet.code)}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold shadow-sm transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-white" /> Buka di Playground
                </button>
              </div>
            </div>

            {/* Code Block */}
            <div className="bg-[#010409] p-4 font-mono text-xs sm:text-sm text-blue-300 overflow-x-auto leading-relaxed border-b border-white/5">
              <pre>{snippet.code}</pre>
            </div>

            {/* Explanation List */}
            <div className="p-4 bg-[#161b22] space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Penjelasan Baris Kode:
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {snippet.explanation.map((exp, eIdx) => (
                  <li key={eIdx} className="flex items-start gap-2">
                    <span className="text-blue-400 font-bold">•</span>
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Common Errors & Tips */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Errors */}
        <div className="bg-[#161b22] p-5 rounded-2xl border border-rose-500/20 space-y-3">
          <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Kesalahan yang Sering Dilakukan
          </h3>
          {lesson.commonErrors.map((err, idx) => (
            <div key={idx} className="bg-[#0d1117] p-3 rounded-xl border border-rose-500/20 text-xs space-y-1">
              <span className="font-bold text-rose-300 block">{err.error}</span>
              <p className="text-slate-300">Penyebab: {err.cause}</p>
              <p className="text-blue-400 font-medium">Solusi: {err.fix}</p>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="bg-[#161b22] p-5 rounded-2xl border border-amber-500/20 space-y-3">
          <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" /> Tips Instruktur Python
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {lesson.tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-[#0d1117] p-3 rounded-xl border border-amber-500/20">
                <span className="text-amber-400 font-bold">✓</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Interactive Exercise */}
      <section className="bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-400" /> Latihan Pemahaman Interaktif
          </h2>
          <span className="text-xs font-semibold px-2.5 py-1 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
            Pyodide Test Runner
          </span>
        </div>

        <p className="text-sm text-slate-300 bg-[#0d1117] p-4 rounded-xl border border-white/10">
          <strong>Soal:</strong> {lesson.exercise.question}
        </p>

        {/* Editor Code Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Ketik Kode Python Anda:</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowHint(!showHint)}
                className="text-amber-400 hover:underline"
              >
                {showHint ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk'}
              </button>
              <span>•</span>
              <button
                onClick={() => setShowSolution(!showSolution)}
                className="text-blue-400 hover:underline"
              >
                {showSolution ? 'Sembunyikan Solusi' : 'Lihat Kunci Jawaban'}
              </button>
            </div>
          </div>

          {showHint && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs rounded-lg">
              <strong>Petunjuk:</strong> {lesson.exercise.hint}
            </div>
          )}

          {showSolution && (
            <div className="p-3 bg-[#010409] border border-white/10 text-xs rounded-lg font-mono space-y-1">
              <span className="text-blue-400 font-bold block font-sans">Kunci Jawaban:</span>
              <pre className="text-blue-300">{lesson.exercise.solutionCode}</pre>
              <p className="text-slate-400 font-sans mt-2">{lesson.exercise.explanation}</p>
            </div>
          )}

          <textarea
            value={exerciseCode}
            onChange={(e) => setExerciseCode(e.target.value)}
            className="w-full h-36 bg-[#010409] text-blue-300 font-mono text-xs sm:text-sm p-4 rounded-xl border border-white/10 focus:outline-none focus:border-blue-500/80 leading-relaxed"
            placeholder="Tulis kode Python di sini..."
          />

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => setExerciseCode(lesson.exercise.initialCode)}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-400 rounded-md text-xs border border-white/10"
            >
              Reset Kode
            </button>

            <button
              onClick={handleRunExercise}
              disabled={isExecuting}
              className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all disabled:opacity-50"
            >
              <Play className="w-4 h-4 fill-white" />
              {isExecuting ? 'Mengeksekusi Kode...' : 'Uji Jawaban Anda'}
            </button>
          </div>
        </div>

        {/* Test Result Feedback */}
        {exercisePassed !== null && (
          <div className={`p-4 rounded-xl border text-xs sm:text-sm space-y-2 ${
            exercisePassed
              ? 'bg-blue-500/10 border-blue-500/40 text-blue-200'
              : 'bg-rose-950/30 border-rose-500/40 text-rose-200'
          }`}>
            <div className="flex items-center gap-2 font-bold text-base">
              {exercisePassed ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-blue-400" />
                  Jawaban Anda Benar! (+50 XP)
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                  Jawaban Belum Sesuai
                </>
              )}
            </div>

            {exerciseOutput && (
              <div>
                <span className="font-bold text-slate-400 text-xs block">Output Program:</span>
                <pre className="bg-[#010409] p-3 rounded-lg font-mono text-xs text-blue-300 mt-1 border border-white/10">
                  {exerciseOutput}
                </pre>
              </div>
            )}

            {exerciseError && (
              <div>
                <span className="font-bold text-rose-400 text-xs block">Pesan Kesalahan:</span>
                <pre className="bg-[#010409] p-3 rounded-lg font-mono text-xs text-rose-300 mt-1 overflow-x-auto whitespace-pre-wrap border border-white/10">
                  {exerciseError}
                </pre>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Student Personal Notes Drawer */}
      <section className="bg-[#161b22] p-6 rounded-2xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-blue-400" /> Catatan Pribadi Siswa
          </h3>
          {isNoteSaved && (
            <span className="text-xs text-blue-400 flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Catatan Tersimpan
            </span>
          )}
        </div>

        <textarea
          value={userNote}
          onChange={(e) => setUserNote(e.target.value)}
          placeholder="Tulis ringkasan atau catatan penting Anda di sini (otomatis tersimpan secara lokal)..."
          className="w-full h-24 bg-[#010409] text-slate-200 text-xs p-3.5 rounded-xl border border-white/10 focus:outline-none focus:border-blue-500/60 resize-none font-mono"
        />

        <div className="flex justify-end">
          <button
            onClick={handleSaveNote}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-white/5 hover:bg-white/10 text-slate-200 rounded-md text-xs font-medium border border-white/10 transition-colors"
          >
            <Save className="w-3.5 h-3.5" /> Simpan Catatan
          </button>
        </div>
      </section>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
        <button
          onClick={onPrevLesson}
          disabled={!hasPrev}
          className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 disabled:opacity-30 text-slate-300 rounded-md text-xs sm:text-sm font-semibold border border-white/10 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Materi Sebelumnya
        </button>

        <button
          onClick={onNextLesson}
          disabled={!hasNext}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-white rounded-md text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 transition-all"
        >
          Materi Selanjutnya <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
