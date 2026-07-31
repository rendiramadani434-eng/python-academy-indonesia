import React, { useState } from 'react';
import { 
  FolderKanban, 
  Clock, 
  Play, 
  CheckCircle2, 
  ChevronRight, 
  Code, 
  Sparkles, 
  X, 
  FileText,
  Copy,
  Check
} from 'lucide-react';
import { ProjectItem, Difficulty } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';
import { executePythonCode } from '../services/pyodideService';

interface ProjectsViewProps {
  onOpenPlaygroundWithCode: (code: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onOpenPlaygroundWithCode }) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Semua');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // Project code runner state
  const [codeMode, setCodeMode] = useState<'initial' | 'solution'>('solution');
  const [runnerCode, setRunnerCode] = useState('');
  const [runnerOutput, setRunnerOutput] = useState('');
  const [runnerError, setRunnerError] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [copied, setCopied] = useState(false);

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (selectedDifficulty === 'Semua') return true;
    return p.difficulty === selectedDifficulty;
  });

  const handleOpenModal = (project: ProjectItem) => {
    setActiveProject(project);
    setCodeMode('solution');
    setRunnerCode(project.solutionCode);
    setRunnerOutput('');
    setRunnerError(null);
  };

  const handleRunProjectCode = async () => {
    setIsExecuting(true);
    setRunnerOutput('');
    setRunnerError(null);

    const result = await executePythonCode(runnerCode);
    setIsExecuting(false);

    if (result.error) {
      setRunnerError(result.error);
    } else {
      setRunnerOutput(result.stdout || 'Program proyek selesai dieksekusi tanpa error.');
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-[#161b22] p-6 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2.5 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
              <FolderKanban className="w-6 h-6" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-white">
                Galeri Proyek Praktis Python
              </h1>
              <p className="text-xs text-slate-400">
                14 Proyek aplikasi dunia nyata untuk portofolio dan pemantapan skill Anda.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-[#0d1117] p-1 rounded-md border border-white/10 text-xs">
          {['Semua', 'Pemula', 'Menengah', 'Lanjutan'].map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                selectedDifficulty === diff
                  ? 'bg-blue-600 text-white font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            id={`project-card-${project.id}`}
            onClick={() => handleOpenModal(project)}
            className="bg-[#161b22] p-6 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="px-2.5 py-1 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20 font-semibold">
                  {project.category}
                </span>
                <span className="text-slate-400 flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" /> {project.timeEstimate}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-blue-400">
              <span>Lihat Detail & Jalankan →</span>
              <span className={`px-2 py-0.5 rounded text-[10px] ${
                project.difficulty === 'Pemula'
                  ? 'bg-blue-500/10 text-blue-400'
                  : project.difficulty === 'Menengah'
                  ? 'bg-amber-500/10 text-amber-400'
                  : 'bg-rose-500/10 text-rose-400'
              }`}>
                {project.difficulty}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 bg-[#0d1117]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#161b22] p-6 sm:p-8 rounded-2xl max-w-3xl w-full border border-white/10 space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
                  {activeProject.category}
                </span>
                <h2 className="text-2xl font-bold text-white mt-2">
                  {activeProject.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Estimasi waktu pengerjaan: {activeProject.timeEstimate} • Tingkat: {activeProject.difficulty}
                </p>
              </div>

              <button
                onClick={() => setActiveProject(null)}
                className="p-1.5 text-slate-500 hover:text-slate-200 rounded-md bg-white/5 border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description & Requirements */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-300">
              <p className="leading-relaxed">{activeProject.description}</p>

              <div className="bg-[#0d1117] p-4 rounded-xl border border-white/10 space-y-2">
                <h4 className="font-bold text-blue-400 uppercase tracking-wider text-xs">
                  Prasyarat & Konsep Kunci:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {activeProject.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Steps */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-200 text-xs uppercase tracking-wider">
                  Langkah Implementasi:
                </h4>
                <div className="space-y-1 text-xs text-slate-300">
                  {activeProject.stepByStep.map((step, idx) => (
                    <div key={idx} className="p-2.5 bg-[#0d1117] rounded-lg border border-white/10">
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Code Toggle & Runner */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 bg-[#0d1117] p-1 rounded-md border border-white/10 text-xs">
                  <button
                    onClick={() => {
                      setCodeMode('solution');
                      setRunnerCode(activeProject.solutionCode);
                    }}
                    className={`px-3 py-1 rounded-md font-medium transition-colors ${
                      codeMode === 'solution'
                        ? 'bg-blue-600 text-white font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    Kode Solusi Lengkap
                  </button>
                  <button
                    onClick={() => {
                      setCodeMode('initial');
                      setRunnerCode(activeProject.initialCode);
                    }}
                    className={`px-3 py-1 rounded-md font-medium transition-colors ${
                      codeMode === 'initial'
                        ? 'bg-blue-600 text-white font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    Starter Code (Latihan)
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(runnerCode)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-white/5 text-slate-300 rounded-md border border-white/10 text-xs"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Tersalin' : 'Salin'}</span>
                  </button>

                  <button
                    onClick={() => {
                      onOpenPlaygroundWithCode(runnerCode);
                      setActiveProject(null);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-md text-xs shadow-sm"
                  >
                    <Code className="w-3.5 h-3.5" /> Buka di Playground
                  </button>
                </div>
              </div>

              {/* Code Box */}
              <textarea
                value={runnerCode}
                onChange={(e) => setRunnerCode(e.target.value)}
                className="w-full h-44 bg-[#010409] text-blue-300 font-mono text-xs p-4 rounded-xl border border-white/10 focus:outline-none focus:border-blue-500/80 leading-relaxed"
              />

              {/* Run Button */}
              <div className="flex items-center justify-between">
                <button
                  onClick={handleRunProjectCode}
                  disabled={isExecuting}
                  className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all disabled:opacity-50"
                >
                  <Play className="w-4 h-4 fill-white" />
                  {isExecuting ? 'Mengeksekusi Proyek...' : 'Uji Eksekusi Proyek'}
                </button>
              </div>

              {/* Output Box */}
              {(runnerOutput || runnerError) && (
                <div className="p-4 bg-[#010409] rounded-xl border border-white/10 space-y-1 text-xs font-mono">
                  <span className="text-slate-400 block font-sans font-bold">Hasil Output Eksekusi:</span>
                  {runnerOutput && <pre className="text-blue-300 whitespace-pre-wrap">{runnerOutput}</pre>}
                  {runnerError && <pre className="text-rose-400 whitespace-pre-wrap">{runnerError}</pre>}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
