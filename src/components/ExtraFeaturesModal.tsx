import React, { useState } from 'react';
import { 
  Sparkles, 
  RotateCw, 
  Search, 
  BookOpen, 
  Key, 
  Terminal, 
  Code, 
  Zap, 
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';
import { 
  FLASHCARDS_DATA, 
  BUILTIN_FUNCTIONS, 
  STANDARD_LIB_MODULES, 
  CHEAT_SHEET_ITEMS, 
  GLOSSARY_TERMS, 
  KEYBOARD_SHORTCUTS 
} from '../data/extraData';

export const ExtraFeaturesView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<
    'flashcard' | 'cheatsheet' | 'builtins' | 'stdlib' | 'glossary' | 'shortcuts'
  >('flashcard');

  // Flashcards flipped state
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  // Search state for cheatsheet/glossary
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIndex(idx);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      
      {/* Sub-navigation Tabs */}
      <div className="bg-[#161b22] p-4 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
          <button
            onClick={() => setActiveSubTab('flashcard')}
            className={`px-3.5 py-2 rounded-md transition-colors ${
              activeSubTab === 'flashcard'
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white/5 text-slate-400 hover:text-slate-200 border border-white/10'
            }`}
          >
            Flashcard Sintaks
          </button>

          <button
            onClick={() => setActiveSubTab('cheatsheet')}
            className={`px-3.5 py-2 rounded-md transition-colors ${
              activeSubTab === 'cheatsheet'
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white/5 text-slate-400 hover:text-slate-200 border border-white/10'
            }`}
          >
            Python Cheat Sheet
          </button>

          <button
            onClick={() => setActiveSubTab('builtins')}
            className={`px-3.5 py-2 rounded-md transition-colors ${
              activeSubTab === 'builtins'
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white/5 text-slate-400 hover:text-slate-200 border border-white/10'
            }`}
          >
            Fungsi Bawaan (Built-in)
          </button>

          <button
            onClick={() => setActiveSubTab('stdlib')}
            className={`px-3.5 py-2 rounded-md transition-colors ${
              activeSubTab === 'stdlib'
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white/5 text-slate-400 hover:text-slate-200 border border-white/10'
            }`}
          >
            Standard Library
          </button>

          <button
            onClick={() => setActiveSubTab('glossary')}
            className={`px-3.5 py-2 rounded-md transition-colors ${
              activeSubTab === 'glossary'
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white/5 text-slate-400 hover:text-slate-200 border border-white/10'
            }`}
          >
            Glosarium Istilah
          </button>

          <button
            onClick={() => setActiveSubTab('shortcuts')}
            className={`px-3.5 py-2 rounded-md transition-colors ${
              activeSubTab === 'shortcuts'
                ? 'bg-blue-600 text-white font-bold'
                : 'bg-white/5 text-slate-400 hover:text-slate-200 border border-white/10'
            }`}
          >
            Keyboard Shortcut
          </button>
        </div>
      </div>

      {/* FLASHCARDS TAB */}
      {activeSubTab === 'flashcard' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Klik kartu di bawah untuk membalik kartu dan melihat kunci sintaks & penjelasan.</span>
            <span>{FLASHCARDS_DATA.length} Kartu Pembelajaran</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLASHCARDS_DATA.map((card) => {
              const isFlipped = flippedCards[card.id];
              return (
                <div
                  key={card.id}
                  onClick={() => toggleFlip(card.id)}
                  className="bg-[#161b22] p-6 rounded-2xl border border-white/10 hover:border-blue-500/50 min-h-[220px] flex flex-col justify-between cursor-pointer transition-all space-y-4 select-none relative overflow-hidden group"
                >
                  {!isFlipped ? (
                    <>
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20">
                          {card.category}
                        </span>
                        <h3 className="text-base font-bold text-white mt-2">
                          {card.frontTitle}
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {card.frontDesc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs text-blue-400 font-semibold pt-3 border-t border-white/10">
                        <span>Klik untuk Membalik Kartu</span>
                        <RotateCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-blue-400">
                          Jawaban Sintaks:
                        </span>
                        <pre className="bg-[#010409] p-3 rounded-xl border border-white/10 font-mono text-xs text-blue-300">
                          {card.backCode}
                        </pre>
                        <p className="text-xs text-slate-300 leading-relaxed pt-1">
                          {card.backExplanation}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-white/10">
                        <span>Klik untuk Kembali</span>
                        <RotateCw className="w-4 h-4" />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CHEAT SHEET TAB */}
      {activeSubTab === 'cheatsheet' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CHEAT_SHEET_ITEMS.map((item, idx) => (
              <div key={idx} className="bg-[#161b22] p-6 rounded-2xl border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-400">{item.category}</span>
                  <button
                    onClick={() => handleCopyCode(item.code, idx)}
                    className="p-1.5 text-slate-400 hover:text-slate-100 bg-white/5 rounded-md border border-white/10 text-xs flex items-center gap-1"
                  >
                    {copiedCodeIndex === idx ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <pre className="bg-[#010409] p-3.5 rounded-xl border border-white/10 font-mono text-xs text-blue-300 overflow-x-auto leading-relaxed">
                  {item.code}
                </pre>
                <p className="text-xs text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* BUILTINS TAB */}
      {activeSubTab === 'builtins' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BUILTIN_FUNCTIONS.map((fn, idx) => (
            <div key={idx} className="bg-[#161b22] p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-blue-400 font-mono">{fn.name}</span>
                <span className="text-xs px-2.5 py-0.5 bg-white/5 border border-white/10 text-slate-300 rounded">{fn.category}</span>
              </div>
              <p className="text-xs text-slate-300">{fn.description}</p>
              <div className="bg-[#010409] p-3 rounded-xl border border-white/10 font-mono text-xs text-slate-400">
                <strong>Sintaks:</strong> <span className="text-amber-300">{fn.syntax}</span>
              </div>
              <pre className="bg-[#010409] p-3 rounded-xl border border-white/10 font-mono text-xs text-blue-300">
                {fn.example}
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* STDLIB TAB */}
      {activeSubTab === 'stdlib' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STANDARD_LIB_MODULES.map((mod, idx) => (
            <div key={idx} className="bg-[#161b22] p-6 rounded-2xl border border-white/10 space-y-3">
              <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                <span className="text-blue-400">import</span> {mod.name}
              </h3>
              <p className="text-xs text-slate-300">{mod.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {mod.commonFunctions.map((f, i) => (
                  <span key={i} className="text-[11px] font-mono px-2 py-0.5 bg-[#010409] text-blue-400 rounded border border-white/10">
                    {f}
                  </span>
                ))}
              </div>
              <pre className="bg-[#010409] p-3.5 rounded-xl border border-white/10 font-mono text-xs text-blue-300 overflow-x-auto">
                {mod.example}
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* GLOSSARY TAB */}
      {activeSubTab === 'glossary' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GLOSSARY_TERMS.map((term, idx) => (
              <div key={idx} className="bg-[#161b22] p-5 rounded-2xl border border-white/10 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-white">{term.term}</h4>
                  <span className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 text-slate-400 rounded">{term.category}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{term.definition}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SHORTCUTS TAB */}
      {activeSubTab === 'shortcuts' && (
        <div className="bg-[#161b22] p-6 rounded-2xl border border-white/10 max-w-2xl mx-auto space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Key className="w-5 h-5 text-blue-400" /> Pintasan Cepat Keyboard (Keyboard Shortcuts)
          </h3>
          <div className="divide-y divide-white/10">
            {KEYBOARD_SHORTCUTS.map((sc, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                <span className="text-slate-300">{sc.action}</span>
                <kbd className="px-3 py-1 bg-[#010409] border border-white/10 text-blue-400 rounded-lg font-mono font-bold shadow">
                  {sc.key}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
