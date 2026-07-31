import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { HomeHero } from './components/HomeHero';
import { LessonView } from './components/LessonView';
import { CodePlayground } from './components/CodePlayground';
import { QuizView } from './components/QuizView';
import { ProjectsView } from './components/ProjectsView';
import { CertificateView } from './components/CertificateView';
import { ExtraFeaturesView } from './components/ExtraFeaturesModal';
import { SearchModal } from './components/SearchModal';
import { SettingsModal } from './components/SettingsModal';

import { LESSONS_DATA } from './data/lessonsData';
import { UserProgress } from './types';
import { 
  getProgress, 
  saveProgress, 
  updateStreak, 
  addXp, 
  toggleCompletedLesson, 
  toggleBookmarkLesson, 
  toggleFavoriteLesson, 
  saveUserNote, 
  resetAllProgress 
} from './services/storageService';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(getProgress());
  const [activeTab, setActiveTab] = useState<
    'home' | 'lessons' | 'playground' | 'quiz' | 'projects' | 'certificate' | 'extra'
  >('home');
  const [selectedLessonId, setSelectedLessonId] = useState<number>(1);
  const [playgroundCode, setPlaygroundCode] = useState<string>('');

  // Modals & Sidebar states
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Initialize streak on load
  useEffect(() => {
    const updated = updateStreak(progress);
    setProgress(updated);
  }, []);

  // Sync dark/light theme to document root
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [progress.theme]);

  // Current selected lesson object
  const currentLesson = LESSONS_DATA.find((l) => l.id === selectedLessonId) || LESSONS_DATA[0];

  // Actions
  const handleToggleComplete = (id: number) => {
    const updated = toggleCompletedLesson(id);
    setProgress(updated);
  };

  const handleToggleBookmark = (id: number) => {
    const updated = toggleBookmarkLesson(id);
    setProgress(updated);
  };

  const handleToggleFavorite = (id: number) => {
    const updated = toggleFavoriteLesson(id);
    setProgress(updated);
  };

  const handleSaveNote = (id: number, note: string) => {
    const updated = saveUserNote(id, note);
    setProgress(updated);
  };

  const handleAddXp = (amount: number) => {
    const updated = addXp(progress, amount);
    setProgress(updated);
  };

  const handleOpenPlaygroundWithCode = (code: string) => {
    setPlaygroundCode(code);
    setActiveTab('playground');
  };

  const handleSavePlaygroundSnippet = (name: string, code: string) => {
    const newSnippet = {
      id: `snip-${Date.now()}`,
      name,
      code,
      date: new Date().toLocaleDateString('id-ID'),
    };
    const updated = {
      ...progress,
      savedPlaygroundCodes: [newSnippet, ...progress.savedPlaygroundCodes],
    };
    saveProgress(updated);
    setProgress(updated);
  };

  const handleUpdateStudentName = (name: string) => {
    const updated = { ...progress, studentName: name };
    saveProgress(updated);
    setProgress(updated);
  };

  const handleUpdateSettings = (newSettings: Partial<UserProgress>) => {
    const updated = { ...progress, ...newSettings };
    saveProgress(updated);
    setProgress(updated);
  };

  const handleResetProgress = () => {
    const reset = resetAllProgress();
    setProgress(reset);
    setSelectedLessonId(1);
  };

  const handleToggleTheme = () => {
    const newTheme = progress.theme === 'dark' ? 'light' : 'dark';
    handleUpdateSettings({ theme: newTheme });
  };

  // Lesson navigation
  const hasPrev = selectedLessonId > 1;
  const hasNext = selectedLessonId < LESSONS_DATA.length;

  const handlePrevLesson = () => {
    if (hasPrev) setSelectedLessonId((prev) => prev - 1);
  };

  const handleNextLesson = () => {
    if (hasNext) setSelectedLessonId((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-blue-500 selection:text-white flex flex-col">
      
      {/* Navigation Header */}
      <Navbar
        progress={progress}
        activeTab={activeTab === 'home' ? 'lessons' : activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'lessons') {
            // Keep selected lesson
          }
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Layout */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Sidebar (Shown when viewing lessons or toggle mobile) */}
        {(activeTab === 'lessons' || activeTab === 'home') && (
          <Sidebar
            lessons={LESSONS_DATA}
            selectedLessonId={selectedLessonId}
            onSelectLesson={(id) => {
              setSelectedLessonId(id);
              setActiveTab('lessons');
            }}
            progress={progress}
            onToggleBookmark={handleToggleBookmark}
            isOpen={isSidebarOpen}
            onCloseMobile={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Dynamic View Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          
          {activeTab === 'home' && (
            <HomeHero
              progress={progress}
              totalLessons={LESSONS_DATA.length}
              onStartLearning={() => setActiveTab('lessons')}
              onOpenPlayground={() => setActiveTab('playground')}
              onOpenProjects={() => setActiveTab('projects')}
              onOpenQuiz={() => setActiveTab('quiz')}
              onOpenCertificate={() => setActiveTab('certificate')}
            />
          )}

          {activeTab === 'lessons' && (
            <LessonView
              lesson={currentLesson}
              progress={progress}
              onToggleComplete={handleToggleComplete}
              onToggleBookmark={handleToggleBookmark}
              onToggleFavorite={handleToggleFavorite}
              onSaveNote={handleSaveNote}
              onPrevLesson={handlePrevLesson}
              onNextLesson={handleNextLesson}
              onOpenPlaygroundWithCode={handleOpenPlaygroundWithCode}
              hasPrev={hasPrev}
              hasNext={hasNext}
            />
          )}

          {activeTab === 'playground' && (
            <CodePlayground
              initialCode={playgroundCode}
              progress={progress}
              onSaveSnippet={handleSavePlaygroundSnippet}
            />
          )}

          {activeTab === 'quiz' && (
            <QuizView
              lessons={LESSONS_DATA}
              onAddXp={handleAddXp}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsView
              onOpenPlaygroundWithCode={handleOpenPlaygroundWithCode}
            />
          )}

          {activeTab === 'certificate' && (
            <CertificateView
              progress={progress}
              totalLessons={LESSONS_DATA.length}
              onUpdateStudentName={handleUpdateStudentName}
            />
          )}

          {activeTab === 'extra' && (
            <ExtraFeaturesView />
          )}

        </main>
      </div>

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        lessons={LESSONS_DATA}
        onSelectLesson={(id) => {
          setSelectedLessonId(id);
        }}
        onSelectTab={(tab) => setActiveTab(tab)}
      />

      {/* Global Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        progress={progress}
        onUpdateSettings={handleUpdateSettings}
        onResetProgress={handleResetProgress}
      />

    </div>
  );
}
