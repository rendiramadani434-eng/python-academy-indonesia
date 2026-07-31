import React, { useState } from 'react';
import { Settings, X, Moon, Sun, Volume2, VolumeX, RotateCcw, AlertTriangle, Check } from 'lucide-react';
import { UserProgress } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  progress: UserProgress;
  onUpdateSettings: (newSettings: Partial<UserProgress>) => void;
  onResetProgress: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  progress,
  onUpdateSettings,
  onResetProgress,
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  if (!isOpen) return null;

  const handleReset = () => {
    onResetProgress();
    setResetSuccess(true);
    setTimeout(() => {
      setResetSuccess(false);
      setShowConfirmReset(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-[#0d1117]/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-[#161b22] p-6 rounded-2xl max-w-md w-full border border-white/10 space-y-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <h3 className="font-bold text-white flex items-center gap-2 text-base">
            <Settings className="w-5 h-5 text-blue-400" /> Pengaturan Platform
          </h3>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-200 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Form */}
        <div className="space-y-4 text-xs sm:text-sm">
          
          {/* Theme Switch */}
          <div className="flex items-center justify-between p-3 bg-[#0d1117] rounded-xl border border-white/10">
            <div>
              <span className="font-bold text-slate-200 block">Tema Tampilan</span>
              <span className="text-[11px] text-slate-400">Pilih mode gelap atau terang</span>
            </div>
            <button
              onClick={() =>
                onUpdateSettings({ theme: progress.theme === 'dark' ? 'light' : 'dark' })
              }
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-xs font-semibold text-slate-300"
            >
              {progress.theme === 'dark' ? (
                <>
                  <Moon className="w-4 h-4 text-blue-400" /> Mode Gelap
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-400" /> Mode Terang
                </>
              )}
            </button>
          </div>

          {/* Font Size Selector */}
          <div className="p-3 bg-[#0d1117] rounded-xl border border-white/10 space-y-2">
            <div className="flex justify-between font-bold text-slate-200">
              <span>Ukuran Font Editor:</span>
              <span className="text-blue-400">{progress.fontSize || 14}px</span>
            </div>
            <div className="flex gap-2">
              {[12, 14, 16, 18].map((size) => (
                <button
                  key={size}
                  onClick={() => onUpdateSettings({ fontSize: size })}
                  className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-colors ${
                    (progress.fontSize || 14) === size
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/5 text-slate-400 hover:text-slate-200 border border-white/10'
                  }`}
                >
                  {size}px
                </button>
              ))}
            </div>
          </div>

          {/* Reset Section */}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <span className="font-bold text-rose-400 block text-xs uppercase tracking-wider">
              Zona Bahaya
            </span>

            {!showConfirmReset ? (
              <button
                onClick={() => setShowConfirmReset(true)}
                className="w-full py-2.5 bg-rose-950/30 hover:bg-rose-950/50 text-rose-400 border border-rose-500/30 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" /> Reset Seluruh Progres Belajar
              </button>
            ) : (
              <div className="p-4 bg-rose-950/40 border border-rose-500/40 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-rose-300 text-xs font-bold">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  Apakah Anda yakin? Seluruh riwayat belajar, XP, dan bookmark akan dihapus!
                </div>
                {resetSuccess ? (
                  <div className="p-2 bg-blue-950 text-blue-300 text-xs rounded text-center flex items-center justify-center gap-1 border border-blue-500/30">
                    <Check className="w-4 h-4" /> Progres berhasil direset!
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowConfirmReset(false)}
                      className="flex-1 py-1.5 bg-white/5 text-slate-300 border border-white/10 rounded-md text-xs font-semibold"
                    >
                      Batal
                    </button>
                    <button
                      onClick={handleReset}
                      className="flex-1 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-md text-xs font-bold"
                    >
                      Ya, Reset Total
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
