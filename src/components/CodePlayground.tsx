import React, { useState, useEffect } from 'react';
import { 
  Play, 
  RotateCcw, 
  Trash2, 
  Download, 
  Save, 
  FolderOpen, 
  Terminal, 
  Clock, 
  Code, 
  Sparkles,
  Plus,
  X,
  Check,
  AlertTriangle
} from 'lucide-react';
import { executePythonCode } from '../services/pyodideService';
import { UserProgress } from '../types';

interface CodePlaygroundProps {
  initialCode?: string;
  progress: UserProgress;
  onSaveSnippet: (name: string, code: string) => void;
}

export const CodePlayground: React.FC<CodePlaygroundProps> = ({
  initialCode,
  progress,
  onSaveSnippet,
}) => {
  const [code, setCode] = useState<string>(
    initialCode ||
      `# Python Playground - Python Academy Indonesia
# Tulis dan jalankan kode Python secara nyata di browser Anda

def hitung_kembalian(total_belanja, uang_dibayar):
    if uang_dibayar < total_belanja:
        return "Uang Anda tidak cukup!"
    kembalian = uang_dibayar - total_belanja
    return f"Kembalian: Rp{kembalian:,.0f}"

print("=== PROGRAM KASIR TOKO BERKAH ===")
hasil = hitung_kembalian(75000, 100000)
print(hasil)
`
  );

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
    }
  }, [initialCode]);

  const [inputData, setInputData] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [execTime, setExecTime] = useState<number | null>(null);

  // Save Modal
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [snippetName, setSnippetName] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Load Saved Modal
  const [isLoadModalOpen, setIsLoadModalOpen] = useState(false);

  // Presets
  const presets = [
    {
      name: '1. Hello Indonesia',
      code: `print("Halo Indonesia! Selamat belajar Python.")`,
    },
    {
      name: '2. Nilai Siswa & Predikat',
      code: `nilai = 88
if nilai >= 85:
    predikat = "A (Sangat Memuaskan)"
elif nilai >= 75:
    predikat = "B (Bagus)"
else:
    predikat = "C (Perlu Belajar)"

print(f"Nilai: {nilai} | Predikat: {predikat}")`,
    },
    {
      name: '3. Perulangan Kasir Minimarket',
      code: `item_belanja = ["Beras 5kg", "Minyak 2L", "Gula Pasir", "Telur Ayam"]
print("--- DAFTAR STRUK BELANJA ---")
for no, item in enumerate(item_belanja, 1):
    print(f"{no}. {item}")`,
    },
    {
      name: '4. Class & OOP Rekening',
      code: `class Tabungan:
    def __init__(self, nama, saldo_awal):
        self.nama = nama
        self.saldo = saldo_awal

    def setor(self, jumlah):
        self.saldo += jumlah
        print(f"Setor Rp{jumlah:,.0f} sukses! Saldo sekarang: Rp{self.saldo:,.0f}")

tab = Tabungan("Ahmad", 250000)
tab.setor(100000)`,
    },
  ];

  const handleRun = async () => {
    setIsExecuting(true);
    setOutput('');
    setErrorMsg(null);
    setExecTime(null);

    // Split input values line by line
    const inputsList = inputData
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const result = await executePythonCode(code, inputsList);
    setIsExecuting(false);
    setExecTime(result.executionTimeMs);

    if (result.error) {
      setErrorMsg(result.error);
    } else {
      setOutput(result.stdout || 'Program selesai dieksekusi tanpa output.');
    }
  };

  const handleDownloadCode = () => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = snippetName ? `${snippetName}.py` : 'python_script.py';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSnippet = () => {
    if (!snippetName.trim()) return;
    onSaveSnippet(snippetName, code);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setIsSaveModalOpen(false);
      setSnippetName('');
    }, 1500);
  };

  // Line numbers calculation
  const lineNumbers = code.split('\n').map((_, i) => i + 1);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      {/* Playground Header */}
      <div className="bg-[#161b22] p-6 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
              <Code className="w-5 h-5" />
            </span>
            <div>
              <h1 className="text-xl font-bold text-white">
                Pyodide Code Playground
              </h1>
              <p className="text-xs text-slate-400">
                Tulis & jalankan script Python secara interaktif menggunakan Pyodide WebAssembly.
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Presets dropdown */}
          <select
            id="playground-preset-select"
            onChange={(e) => {
              if (e.target.value) setCode(e.target.value);
            }}
            className="bg-[#0d1117] border border-white/10 text-slate-200 text-xs rounded-md px-3 py-2 focus:outline-none focus:border-blue-500/50"
          >
            <option value="">-- Contoh Program --</option>
            {presets.map((p, idx) => (
              <option key={idx} value={p.code}>
                {p.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsLoadModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-md text-xs font-semibold border border-white/10 transition-colors"
          >
            <FolderOpen className="w-4 h-4 text-amber-400" /> Kode Tersimpan ({progress.savedPlaygroundCodes.length})
          </button>

          <button
            onClick={() => setIsSaveModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-md text-xs font-semibold border border-white/10 transition-colors"
          >
            <Save className="w-4 h-4 text-blue-400" /> Simpan
          </button>

          <button
            onClick={handleDownloadCode}
            className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-md text-xs font-semibold border border-white/10 transition-colors"
            title="Unduh file .py"
          >
            <Download className="w-4 h-4 text-blue-400" /> Download .py
          </button>

          <button
            onClick={handleRun}
            disabled={isExecuting}
            className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-white" />
            {isExecuting ? 'Jalankan...' : 'Jalankan Kode'}
          </button>
        </div>
      </div>

      {/* Editor & Console Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left / Top: Code Editor */}
        <div className="bg-[#161b22] rounded-2xl border border-white/10 overflow-hidden flex flex-col h-[520px]">
          <div className="bg-[#0d1117] px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse"></span>
              Editor Kode (Python 3.11 WASM)
            </span>

            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => setCode('')}
                className="text-slate-500 hover:text-slate-300 flex items-center gap-1"
                title="Bersihkan Editor"
              >
                <Trash2 className="w-3.5 h-3.5" /> Bersihkan
              </button>
              <span className="text-slate-700">|</span>
              <button
                onClick={() => setCode(initialCode || presets[0].code)}
                className="text-slate-500 hover:text-slate-300 flex items-center gap-1"
                title="Reset ke Kode Default"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

          {/* Editor Area with Line Numbers */}
          <div className="flex-1 bg-[#010409] flex overflow-hidden font-mono text-xs sm:text-sm">
            {/* Line Numbers */}
            <div className="w-10 bg-[#0d1117] text-slate-600 py-3 text-right pr-3 select-none border-r border-white/10 leading-relaxed font-mono">
              {lineNumbers.map((n) => (
                <div key={n}>{n}</div>
              ))}
            </div>

            {/* Textarea */}
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{ fontSize: `${progress.fontSize || 14}px` }}
              className="flex-1 bg-[#010409] text-blue-300 p-3 focus:outline-none leading-relaxed resize-none font-mono selection:bg-blue-500/30 selection:text-white"
              spellCheck={false}
            />
          </div>

          {/* Optional Input Simulation Section */}
          <div className="border-t border-white/10 bg-[#0d1117] p-3 space-y-1">
            <label className="text-[11px] font-bold text-slate-400 block">
              Input Simulasi (untuk fungsi input() - satu nilai per baris):
            </label>
            <textarea
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
              placeholder="Contoh:\nBudi\n17"
              rows={2}
              className="w-full bg-[#010409] text-slate-200 text-xs p-2 rounded-lg border border-white/10 focus:outline-none focus:border-blue-500/50 font-mono resize-none"
            />
          </div>
        </div>

        {/* Right / Bottom: Console Output & Error Window */}
        <div className="bg-[#161b22] rounded-2xl border border-white/10 overflow-hidden flex flex-col h-[520px]">
          <div className="bg-[#0d1117] px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-blue-400" />
              Konsol Output Pyodide
            </span>

            {execTime !== null && (
              <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3 text-blue-400" /> {execTime} ms
              </span>
            )}
          </div>

          {/* Console Content */}
          <div className="flex-1 bg-[#010409] p-4 font-mono text-xs sm:text-sm overflow-y-auto leading-relaxed">
            {isExecuting ? (
              <div className="flex items-center justify-center h-full text-slate-400 gap-3">
                <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                <span>Mengeksekusi kode Python di WebAssembly...</span>
              </div>
            ) : errorMsg ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-bold">
                  <AlertTriangle className="w-4 h-4" /> Kesalahan Eksekusi Python:
                </div>
                <pre className="bg-rose-950/30 p-3 rounded-xl border border-rose-500/30 text-rose-300 whitespace-pre-wrap overflow-x-auto text-xs">
                  {errorMsg}
                </pre>
              </div>
            ) : output ? (
              <pre className="text-blue-300 whitespace-pre-wrap">{output}</pre>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-600 space-y-2">
                <Terminal className="w-8 h-8 opacity-40" />
                <p className="text-xs">Klik tombol "Jalankan Kode" untuk melihat hasil di sini.</p>
              </div>
            )}
          </div>

          {/* Console Footer */}
          <div className="p-3 bg-[#0d1117] border-t border-white/10 flex items-center justify-between text-[11px] text-slate-500">
            <span>Status: {isExecuting ? 'Mengeksekusi...' : 'Siap'}</span>
            <button
              onClick={() => {
                setOutput('');
                setErrorMsg(null);
              }}
              className="hover:text-slate-300"
            >
              Bersihkan Konsol
            </button>
          </div>
        </div>

      </div>

      {/* Save Modal */}
      {isSaveModalOpen && (
        <div className="fixed inset-0 bg-[#0d1117]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#161b22] p-6 rounded-2xl max-w-md w-full border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center gap-2 text-base">
                <Save className="w-5 h-5 text-blue-400" /> Simpan Snippet Kode
              </h3>
              <button
                onClick={() => setIsSaveModalOpen(false)}
                className="text-slate-500 hover:text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 block">
                Nama File / Program:
              </label>
              <input
                type="text"
                value={snippetName}
                onChange={(e) => setSnippetName(e.target.value)}
                placeholder="Contoh: Program Kasir Baru.py"
                className="w-full bg-[#0d1117] border border-white/10 text-white text-xs p-3 rounded-xl focus:outline-none focus:border-blue-500/80"
              />
            </div>

            {saveSuccess && (
              <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs rounded-xl flex items-center gap-2">
                <Check className="w-4 h-4" /> Berhasil disimpan ke LocalStorage!
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setIsSaveModalOpen(false)}
                className="px-4 py-2 bg-white/5 text-slate-400 hover:text-slate-200 border border-white/10 rounded-md text-xs"
              >
                Batal
              </button>
              <button
                onClick={handleSaveSnippet}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md text-xs shadow-md shadow-blue-500/20"
              >
                Simpan Kode
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Load Modal */}
      {isLoadModalOpen && (
        <div className="fixed inset-0 bg-[#0d1117]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#161b22] p-6 rounded-2xl max-w-lg w-full border border-white/10 space-y-4 max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center gap-2 text-base">
                <FolderOpen className="w-5 h-5 text-amber-400" /> Daftar Kode Tersimpan
              </h3>
              <button
                onClick={() => setIsLoadModalOpen(false)}
                className="text-slate-500 hover:text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {progress.savedPlaygroundCodes.length === 0 ? (
                <p className="text-slate-500 text-xs text-center py-8">
                  Belum ada kode tersimpan.
                </p>
              ) : (
                progress.savedPlaygroundCodes.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setCode(item.code);
                      setIsLoadModalOpen(false);
                    }}
                    className="p-3 bg-[#0d1117] hover:bg-white/5 rounded-xl border border-white/10 cursor-pointer transition-colors flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{item.name}</h4>
                      <p className="text-[10px] text-slate-500">Disimpan tanggal {item.date}</p>
                    </div>
                    <span className="text-xs text-blue-400 font-semibold">Muat Kode →</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
