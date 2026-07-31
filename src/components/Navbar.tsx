import React from 'react';
import { 
  BookOpen, 
  Code, 
  Award, 
  Search, 
  Zap, 
  Flame, 
  Sun, 
  Moon, 
  Menu, 
  FolderKanban, 
  HelpCircle, 
  Settings,
  Sparkles
} from 'lucide-react';
import { UserProgress } from '../types';

interface NavbarProps {
  progress: UserProgress;
  activeTab: 'lessons' | 'playground' | 'quiz' | 'projects' | 'certificate' | 'extra';
  setActiveTab: (tab: 'lessons' | 'playground' | 'quiz' | 'projects' | 'certificate' | 'extra') => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
  onToggleSidebar: () => void;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  progress,
  activeTab,
  setActiveTab,
  onOpenSearch,
  onOpenSettings,
  onToggleSidebar,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#161b22] border-b border-white/10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2 flex items-center justify-between gap-2 lg:gap-4 flex-nowrap">
        
        {/* Left: Brand & Mobile Sidebar Toggle */}
        <div className="flex items-center gap-3 flex-shrink-0 min-w-0">
          <button
            id="btn-toggle-sidebar"
            onClick={onToggleSidebar}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors md:hidden shrink-0"
            title="Buka Menu Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div 
            className="flex items-center gap-2.5 cursor-pointer group select-none"
            onClick={() => setActiveTab('lessons')}
          >
            <div className="w-8 h-8 shrink-0 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              P
            </div>
            <div className="hidden sm:flex flex-col justify-center leading-none shrink-0">
              <span className="block text-sm font-bold tracking-tight text-white whitespace-nowrap">
                Python Academy
              </span>
              <span className="block mt-1 text-[10px] font-semibold tracking-wider text-blue-400 whitespace-nowrap">
                INDONESIA
              </span>
            </div>
          </div>
        </div>

        {/* Center: Desktop Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-black/20 p-1 rounded-xl border border-white/5 overflow-x-auto min-w-0">
          <button
            id="nav-btn-materi"
            onClick={() => setActiveTab('lessons')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'lessons'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Materi
          </button>

          <button
            id="nav-btn-playground"
            onClick={() => setActiveTab('playground')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'playground'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Code className="w-4 h-4" />
            Playground
          </button>

          <button
            id="nav-btn-proyek"
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'projects'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <FolderKanban className="w-4 h-4" />
            Proyek
          </button>

          <button
            id="nav-btn-kuis"
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'quiz'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            Kuis
          </button>

          <button
            id="nav-btn-sertifikat"
            onClick={() => setActiveTab('certificate')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'certificate'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Award className="w-4 h-4" />
            Sertifikat
          </button>

          <button
            id="nav-btn-fitur"
            onClick={() => setActiveTab('extra')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'extra'
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Fitur
          </button>
        </nav>

        {/* Right Actions: Search, Streak, XP, Theme, Settings */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          
          {/* Quick Search Button */}
          <button
            id="btn-open-search"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-2.5 xl:px-3 py-1.5 bg-black/30 hover:bg-white/5 text-slate-400 hover:text-white rounded-md text-xs font-medium border border-white/10 transition-colors whitespace-nowrap"
            title="Cari materi, fungsi, atau istilah (Ctrl+F)"
          >
            <Search className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="hidden xl:inline">Cari materi...</span>
            <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] bg-white/10 text-slate-400 rounded border border-white/10">
              Ctrl+F
            </kbd>
          </button>

          {/* Learning Streak */}
          <div 
            className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-md text-xs font-semibold whitespace-nowrap"
            title="Jumlah hari berturut-turut belajar Python"
          >
            <Flame className="w-4 h-4 flex-shrink-0 text-amber-500 fill-amber-500/30 animate-pulse" />
            <span className="hidden sm:inline">{progress.streakDays} Hari</span>
            <span className="sm:hidden">{progress.streakDays}</span>
          </div>

          {/* XP & Level Badge */}
          <div 
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-md text-xs font-semibold whitespace-nowrap"
            title="Total Poin XP dan Level Anda"
          >
            <Zap className="w-4 h-4 flex-shrink-0 text-blue-400 fill-blue-400/30" />
            <span>{progress.totalXp} XP</span>
            <span className="text-slate-600">•</span>
            <span className="text-blue-300">Lvl {progress.userLevel}</span>
          </div>

          {/* Theme Toggle */}
          <button
            id="btn-toggle-theme"
            onClick={onToggleTheme}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 transition-colors flex-shrink-0"
            title={progress.theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
          >
            {progress.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-400" />
            )}
          </button>

          {/* Settings Modal Toggle */}
          <button
            id="btn-open-settings"
            onClick={onOpenSettings}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 transition-colors flex-shrink-0"
            title="Pengaturan Aplikasi"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
};
