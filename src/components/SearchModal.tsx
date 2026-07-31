import React, { useState, useEffect } from 'react';
import { Search, X, BookOpen, FolderKanban, Code, ChevronRight } from 'lucide-react';
import { Lesson } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  lessons: Lesson[];
  onSelectLesson: (id: number) => void;
  onSelectTab: (tab: 'lessons' | 'playground' | 'quiz' | 'projects' | 'certificate' | 'extra') => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  lessons,
  onSelectLesson,
  onSelectTab,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger handled parent side
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedLessons = query.trim()
    ? lessons.filter(
        (l) =>
          l.title.toLowerCase().includes(query.toLowerCase()) ||
          l.summary.toLowerCase().includes(query.toLowerCase()) ||
          l.category.toLowerCase().includes(query.toLowerCase())
      )
    : lessons.slice(0, 5);

  const matchedProjects = query.trim()
    ? PROJECTS_DATA.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 bg-[#0d1117]/80 backdrop-blur-md z-50 flex items-start justify-center pt-20 p-4">
      <div className="bg-[#161b22] p-6 rounded-2xl max-w-2xl w-full border border-white/10 space-y-4 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        
        {/* Search Input Bar */}
        <div className="relative flex items-center">
          <Search className="w-5 h-5 absolute left-4 text-blue-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik kata kunci pencarian (misal: variabel, list, kasir, loop)..."
            className="w-full pl-12 pr-10 py-3.5 bg-[#0d1117] border border-white/10 text-white text-sm rounded-xl focus:outline-none focus:border-blue-500/80 font-medium placeholder-slate-500"
          />
          <button
            onClick={onClose}
            className="absolute right-3 text-slate-500 hover:text-slate-300 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto space-y-4 pr-1">
          {/* Lessons Results */}
          <div className="space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Materi Pembelajaran ({matchedLessons.length})
            </h4>

            {matchedLessons.length === 0 ? (
              <p className="text-xs text-slate-500 px-1 py-2">Tidak ada materi yang sesuai.</p>
            ) : (
              matchedLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  onClick={() => {
                    onSelectLesson(lesson.id);
                    onSelectTab('lessons');
                    onClose();
                  }}
                  className="p-3 bg-[#0d1117] hover:bg-white/5 rounded-xl border border-white/10 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-blue-400">#{lesson.id}</span>
                      <h5 className="text-xs font-bold text-slate-200 group-hover:text-blue-300">
                        {lesson.title}
                      </h5>
                      <span className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 text-slate-400 rounded">
                        {lesson.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                      {lesson.summary}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 transition-colors" />
                </div>
              ))
            )}
          </div>

          {/* Projects Results */}
          {matchedProjects.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-white/10">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1 flex items-center gap-1.5">
                <FolderKanban className="w-3.5 h-3.5 text-amber-400" /> Proyek Praktis ({matchedProjects.length})
              </h4>
              {matchedProjects.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectTab('projects');
                    onClose();
                  }}
                  className="p-3 bg-[#0d1117] hover:bg-white/5 rounded-xl border border-white/10 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div>
                    <h5 className="text-xs font-bold text-slate-200 group-hover:text-blue-300">
                      {p.title}
                    </h5>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{p.description}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-2 border-t border-white/10 text-[11px] text-slate-500 flex items-center justify-between">
          <span>Tekan <kbd className="px-1.5 py-0.5 bg-[#0d1117] border border-white/10 rounded">Esc</kbd> untuk menutup</span>
          <span>Pencarian Otomatis Bahasa Indonesia</span>
        </div>

      </div>
    </div>
  );
};
