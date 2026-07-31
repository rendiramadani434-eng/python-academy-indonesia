import React from 'react';
import { 
  Play, 
  BookOpen, 
  Code, 
  HelpCircle, 
  FolderKanban, 
  Award, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  ArrowRight,
  Flame,
  ShieldCheck
} from 'lucide-react';
import { UserProgress } from '../types';

interface HomeHeroProps {
  progress: UserProgress;
  totalLessons: number;
  onStartLearning: () => void;
  onOpenPlayground: () => void;
  onOpenProjects: () => void;
  onOpenQuiz: () => void;
  onOpenCertificate: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  progress,
  totalLessons,
  onStartLearning,
  onOpenPlayground,
  onOpenProjects,
  onOpenQuiz,
  onOpenCertificate,
}) => {
  const completedCount = progress.completedLessons.length;
  const percent = Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Hero Banner Container */}
      <div className="relative overflow-hidden p-8 sm:p-12 rounded-2xl border border-white/10 bg-[#161b22] shadow-2xl">
        
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-4 h-4" /> Platform Belajar Python #1 Indonesia
          </div>

          {/* Titles */}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Belajar Python dari <span className="text-blue-400">Nol hingga Profesional</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            Belajar secara interaktif melalui 60 materi terstruktur, latihan coding langsung di browser (Pyodide WebAssembly), kuis evaluasi, 14 proyek riil, dan sertifikat digital resmi.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onStartLearning}
              className="flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md text-sm shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-white" />
              {completedCount > 0 ? 'Lanjutkan Belajar' : 'Mulai Belajar Sekarang'}
            </button>

            <button
              onClick={onOpenPlayground}
              className="flex items-center gap-2 px-5 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-md text-sm border border-white/10 transition-colors"
            >
              <Code className="w-4 h-4 text-blue-400" /> Code Playground
            </button>

            <button
              onClick={onOpenProjects}
              className="flex items-center gap-2 px-5 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-md text-sm border border-white/10 transition-colors"
            >
              <FolderKanban className="w-4 h-4 text-amber-400" /> Explore 14 Proyek
            </button>
          </div>

          {/* User Progress Highlight */}
          {completedCount > 0 && (
            <div className="pt-4 border-t border-white/10 flex items-center gap-4">
              <div className="flex-1 space-y-1">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Progres Belajar Anda</span>
                  <span className="text-blue-400 font-bold">{completedCount} dari {totalLessons} Selesai ({percent}%)</span>
                </div>
                <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden border border-white/10">
                  <div
                    className="bg-blue-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Platform Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-[#161b22] p-5 rounded-xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-white">60</span>
            <span className="text-xs text-slate-400 block font-semibold">Materi Terstruktur</span>
          </div>
        </div>

        <div className="bg-[#161b22] p-5 rounded-xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
            <Code className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-white">60+</span>
            <span className="text-xs text-slate-400 block font-semibold">Latihan Interaktif</span>
          </div>
        </div>

        <div className="bg-[#161b22] p-5 rounded-xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-white">60+</span>
            <span className="text-xs text-slate-400 block font-semibold">Soal Kuis Evaluasi</span>
          </div>
        </div>

        <div className="bg-[#161b22] p-5 rounded-xl border border-white/10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <FolderKanban className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-white">14</span>
            <span className="text-xs text-slate-400 block font-semibold">Proyek Portofolio</span>
          </div>
        </div>

      </div>

      {/* Structured Roadmap Journey Cards */}
      <div className="bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-400" /> Peta Jalan Pembelajaran (Roadmap)
          </h2>
          <span className="text-xs text-slate-400">
            Diurutkan secara terstruktur dari tingkat dasar hingga profesional
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20">
              Tingkat 1 • Dasar (Modul 1 - 20)
            </span>
            <h3 className="font-bold text-white text-sm">Dasar Pemrograman Python</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Sintaks, Variabel, Tipe Data, Operator, Input Output, Percabangan (If-Else), dan Looping.
            </p>
          </div>

          <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 bg-amber-500/10 text-amber-400 rounded border border-amber-500/20">
              Tingkat 2 • Menengah (Modul 21 - 45)
            </span>
            <h3 className="font-bold text-white text-sm">Struktur Data & OOP</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              List, Dictionary, Fungsi, Modul, File I/O, JSON, Exception Handling, dan Pemrograman Berbasis Objek (OOP).
            </p>
          </div>

          <div className="bg-[#0d1117] p-5 rounded-xl border border-white/10 space-y-2">
            <span className="text-xs font-bold px-2 py-0.5 bg-purple-500/10 text-purple-400 rounded border border-purple-500/20">
              Tingkat 3 • Lanjutan (Modul 46 - 60)
            </span>
            <h3 className="font-bold text-white text-sm">Sains Data & Karir</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              NumPy, Pandas, Web Scraping, Otomasi, Database SQLite, Persiapan Interview & Karir Python.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
