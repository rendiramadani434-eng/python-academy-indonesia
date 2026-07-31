import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Search, 
  Star, 
  Bookmark, 
  Filter, 
  ChevronRight, 
  X,
  Trophy,
  BarChart3,
  Sparkles
} from 'lucide-react';
import { Lesson, UserProgress, Category } from '../types';

interface SidebarProps {
  lessons: Lesson[];
  selectedLessonId: number;
  onSelectLesson: (id: number) => void;
  progress: UserProgress;
  onToggleBookmark: (id: number) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  lessons,
  selectedLessonId,
  onSelectLesson,
  progress,
  onToggleBookmark,
  isOpen,
  onCloseMobile,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'uncompleted' | 'bookmarked'>('all');

  const categories: (Category | 'Semua')[] = [
    'Semua',
    'Dasar',
    'Struktur Data',
    'Fungsi & Modul',
    'File & I/O',
    'OOP (Pemrograman Berbasis Objek)',
    'Pengembangan Lanjutan',
    'Sains Data & Otomasi',
    'Proyek & Karir',
  ];

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      // Search match
      const matchSearch =
        lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lesson.summary.toLowerCase().includes(searchTerm.toLowerCase());

      // Category match
      const matchCategory =
        selectedCategory === 'Semua' || lesson.category === selectedCategory;

      // Status match
      const isCompleted = progress.completedLessons.includes(lesson.id);
      const isBookmarked = progress.bookmarkedLessons.includes(lesson.id);

      let matchStatus = true;
      if (filterStatus === 'completed') matchStatus = isCompleted;
      if (filterStatus === 'uncompleted') matchStatus = !isCompleted;
      if (filterStatus === 'bookmarked') matchStatus = isBookmarked;

      return matchSearch && matchCategory && matchStatus;
    });
  }, [lessons, searchTerm, selectedCategory, filterStatus, progress]);

  const percentComplete = Math.round(
    (progress.completedLessons.length / lessons.length) * 100
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 md:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed md:sticky top-16 left-0 z-40 w-72 sm:w-80 h-[calc(100vh-4rem)] bg-[#0d1117] border-r border-white/10 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header & Overall Progress */}
        <div className="p-4 border-b border-white/10 space-y-3 bg-[#161b22]/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-blue-400" />
              <span className="font-bold text-sm text-white">
                Progres Kurikulum ({progress.completedLessons.length}/{lessons.length})
              </span>
            </div>
            <button
              onClick={onCloseMobile}
              className="p-1 text-slate-400 hover:text-slate-100 md:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span>Pencapaian Belajar</span>
              <span className="text-blue-400 font-bold">{percentComplete}%</span>
            </div>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${percentComplete}%` }}
              />
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
            <input
              id="sidebar-search-input"
              type="text"
              placeholder="Cari materi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#161b22] border border-white/10 rounded-md text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300 text-xs"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px] no-scrollbar">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors ${
                filterStatus === 'all'
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              Semua ({lessons.length})
            </button>
            <button
              onClick={() => setFilterStatus('completed')}
              className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors ${
                filterStatus === 'completed'
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 font-semibold'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              Selesai ({progress.completedLessons.length})
            </button>
            <button
              onClick={() => setFilterStatus('bookmarked')}
              className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors ${
                filterStatus === 'bookmarked'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold'
                  : 'bg-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              Bookmark ({progress.bookmarkedLessons.length})
            </button>
          </div>
        </div>

        {/* Categories Dropdown Filter */}
        <div className="px-4 py-2 bg-[#0d1117] border-b border-white/10 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
            <Filter className="w-3 h-3" /> Kategori:
          </span>
          <select
            id="sidebar-category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#161b22] border border-white/10 text-slate-200 text-xs rounded-md px-2 py-1 focus:outline-none focus:border-blue-500/50"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Lessons List Scrollable */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
          {filteredLessons.length === 0 ? (
            <div className="p-6 text-center text-slate-500 text-xs space-y-2">
              <Search className="w-6 h-6 mx-auto opacity-40" />
              <p>Materi tidak ditemukan.</p>
            </div>
          ) : (
            filteredLessons.map((lesson) => {
              const isSelected = lesson.id === selectedLessonId;
              const isDone = progress.completedLessons.includes(lesson.id);
              const isBookmarked = progress.bookmarkedLessons.includes(lesson.id);

              return (
                <div
                  key={lesson.id}
                  id={`lesson-item-${lesson.id}`}
                  onClick={() => {
                    onSelectLesson(lesson.id);
                    onCloseMobile();
                  }}
                  className={`group relative flex items-center justify-between px-3 py-2 rounded-md text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium'
                      : 'hover:bg-white/5 text-slate-300 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0 flex-1 pr-2">
                    {/* Status Checkbox */}
                    <button
                      type="button"
                      className="mt-0.5 text-slate-500 hover:text-blue-400 transition-colors"
                      title={isDone ? 'Materi telah selesai' : 'Tandai selesai'}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-blue-400 fill-blue-500/20" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
                      )}
                    </button>

                    {/* Title & Metadata */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono opacity-70">
                          {String(lesson.id).padStart(2, '0')}
                        </span>
                        <h4 className="text-sm tracking-tight truncate group-hover:text-blue-400 transition-colors">
                          {lesson.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                        <span className="truncate max-w-[120px]">{lesson.category}</span>
                        <span>•</span>
                        <span>{lesson.durationMinutes} mnt</span>
                      </div>
                    </div>
                  </div>

                  {/* Bookmark Action */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(lesson.id);
                    }}
                    className={`p-1.5 rounded-md hover:bg-white/10 text-slate-500 transition-colors ${
                      isBookmarked ? 'text-amber-400' : 'hover:text-slate-300'
                    }`}
                    title={isBookmarked ? 'Hapus Bookmark' : 'Simpan Bookmark'}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${
                        isBookmarked ? 'fill-amber-400 text-amber-400' : ''
                      }`}
                    />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-white/10 bg-[#161b22]/50 text-xs text-slate-400 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" /> 60 Kurikulum Standar
          </span>
          <span className="text-blue-400 font-mono">v2.5 ID</span>
        </div>
      </aside>
    </>
  );
};
