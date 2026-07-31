import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Award, 
  Zap, 
  ChevronRight, 
  Sparkles,
  Trophy
} from 'lucide-react';
import { Lesson, QuizQuestion } from '../types';

interface QuizViewProps {
  lessons: Lesson[];
  onAddXp: (amount: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ lessons, onAddXp }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  // Initialize random quiz pool of 10 questions
  const startNewQuiz = () => {
    const allQuizQuestions: QuizQuestion[] = [];
    lessons.forEach((l) => {
      l.quizQuestions.forEach((q) => allQuizQuestions.push(q));
    });

    // Shuffle
    const shuffled = [...allQuizQuestions].sort(() => 0.5 - Math.random()).slice(0, 10);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setTimeLeft(30);
  };

  useEffect(() => {
    startNewQuiz();
  }, [lessons]);

  // Timer per question
  useEffect(() => {
    if (quizFinished || isAnswered || questions.length === 0) return;

    if (timeLeft <= 0) {
      // Auto submit time out
      setIsAnswered(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAnswered, quizFinished, questions]);

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const currentQ = questions[currentIndex];
    if (idx === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(30);
    } else {
      setQuizFinished(true);
      const earnedXp = score * 20; // 20 XP per correct question
      if (earnedXp > 0) {
        onAddXp(earnedXp);
      }
    }
  };

  if (questions.length === 0) {
    return (
      <div className="p-12 text-center text-slate-400">
        Memuat kuis interaktif...
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16">
      
      {/* Quiz Header */}
      <div className="bg-[#161b22] p-6 rounded-2xl border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">
              Kuis Evaluasi Python
            </h1>
            <p className="text-xs text-slate-400">
              Uji pemahaman Anda dengan 10 soal acak dari seluruh kurikulum.
            </p>
          </div>
        </div>

        {!quizFinished && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#0d1117] border border-white/10 rounded-md text-xs font-mono font-bold text-blue-400">
            <Clock className="w-4 h-4 text-blue-400 animate-spin" />
            <span>{timeLeft}s</span>
          </div>
        )}
      </div>

      {!quizFinished ? (
        <div className="bg-[#161b22] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
          
          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-400 font-medium">
              <span>Soal Nomor {currentIndex + 1} dari {questions.length}</span>
              <span>Skor Sementara: {score}</span>
            </div>
            <div className="w-full bg-[#0d1117] h-2 rounded-full overflow-hidden border border-white/10">
              <div
                className="bg-blue-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Title */}
          <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
            {currentQ.question}
          </h2>

          {/* Options List */}
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              let optionStyle = 'bg-[#0d1117] border-white/10 text-slate-300 hover:bg-white/5';
              
              if (isAnswered) {
                if (idx === currentQ.correctIndex) {
                  optionStyle = 'bg-blue-500/10 border-blue-500/80 text-blue-300 font-bold';
                } else if (idx === selectedOption) {
                  optionStyle = 'bg-rose-950/40 border-rose-500/80 text-rose-300';
                } else {
                  optionStyle = 'bg-[#0d1117]/40 border-white/5 text-slate-600 opacity-50';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${optionStyle}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-md bg-[#161b22] flex items-center justify-center font-bold text-xs border border-white/10">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </span>

                  {isAnswered && idx === currentQ.correctIndex && (
                    <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                  )}

                  {isAnswered && idx === selectedOption && idx !== currentQ.correctIndex && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Banner */}
          {isAnswered && (
            <div className="p-4 bg-[#0d1117] rounded-xl border border-white/10 text-xs space-y-1">
              <span className="font-bold text-blue-400 block">Penjelasan Jawaban:</span>
              <p className="text-slate-300 leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          {isAnswered && (
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNextQuestion}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all"
              >
                {currentIndex + 1 === questions.length ? 'Lihat Hasil Kuis' : 'Soal Selanjutnya'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      ) : (
        /* Quiz Summary Screen */
        <div className="bg-[#161b22] p-8 rounded-2xl border border-white/10 text-center space-y-6">
          <div className="w-16 h-16 bg-blue-500/10 text-blue-400 rounded-2xl border border-blue-500/20 flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">
              Kuis Selesai!
            </h2>
            <p className="text-xs text-slate-400">
              Berikut adalah hasil evaluasi dari 10 soal yang telah dikerjakan:
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            <div className="bg-[#0d1117] p-4 rounded-xl border border-white/10">
              <span className="text-2xl font-extrabold text-blue-400">{score * 10}%</span>
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">Skor Akhir</span>
            </div>

            <div className="bg-[#0d1117] p-4 rounded-xl border border-white/10">
              <span className="text-2xl font-extrabold text-slate-200">{score}/10</span>
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">Benar</span>
            </div>

            <div className="bg-[#0d1117] p-4 rounded-xl border border-white/10">
              <span className="text-2xl font-extrabold text-amber-400">+{score * 20}</span>
              <span className="text-[10px] text-slate-500 block uppercase font-semibold">XP Didapat</span>
            </div>
          </div>

          <button
            onClick={startNewQuiz}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md text-sm mx-auto shadow-md shadow-blue-500/20 transition-all"
          >
            <RotateCcw className="w-4 h-4" /> Ulangi Kuis Soal Baru
          </button>
        </div>
      )}

    </div>
  );
};
