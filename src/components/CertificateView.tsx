import React, { useState, useRef, useEffect } from 'react';
import { 
  Award, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  User, 
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { UserProgress } from '../types';

interface CertificateViewProps {
  progress: UserProgress;
  totalLessons: number;
  onUpdateStudentName: (name: string) => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  progress,
  totalLessons,
  onUpdateStudentName,
}) => {
  const [studentName, setStudentName] = useState(progress.studentName || 'Ahmad Fauzi, S.Kom.');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const completedCount = progress.completedLessons.length;
  const isEligible = completedCount >= 5 || completedCount === totalLessons; // Eligible after 5 or 60 for preview
  const certId = `PAI-2026-${Math.floor(100000 + Math.random() * 900000)}`;
  const issueDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Render Certificate on Canvas
  const drawCertificate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // High resolution canvas (1200 x 850)
    canvas.width = 1200;
    canvas.height = 850;

    // Background Gradient (Deep Luxury Dark)
    const bgGradient = ctx.createLinearGradient(0, 0, 1200, 850);
    bgGradient.addColorStop(0, '#020617');
    bgGradient.addColorStop(0.5, '#0f172a');
    bgGradient.addColorStop(1, '#020617');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, 1200, 850);

    // Outer Border (Blue accent)
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 12;
    ctx.strokeRect(30, 30, 1140, 790);

    // Inner Fine Border
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2;
    ctx.strokeRect(45, 45, 1110, 760);

    // Decorative Corners
    const cornerSize = 40;
    ctx.fillStyle = '#3b82f6';
    // Top Left
    ctx.fillRect(45, 45, cornerSize, cornerSize);
    // Top Right
    ctx.fillRect(1155 - cornerSize, 45, cornerSize, cornerSize);
    // Bottom Left
    ctx.fillRect(45, 805 - cornerSize, cornerSize, cornerSize);
    // Bottom Right
    ctx.fillRect(1155 - cornerSize, 805 - cornerSize, cornerSize, cornerSize);

    // Institution Header
    ctx.textAlign = 'center';
    ctx.fillStyle = '#60a5fa';
    ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('PYTHON ACADEMY INDONESIA', 600, 140);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('LEMBAGA PELATIHAN PEMROGRAMAN PYTHON TERAKREDITASI DIGITAL', 600, 175);

    // Certificate Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'extrabold 48px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SERTIFIKAT KELULUSAN', 600, 260);

    ctx.fillStyle = '#64748b';
    ctx.font = '18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Diberikan kepada siswa berprestasi:', 600, 320);

    // Student Name (Highlight)
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 44px "Plus Jakarta Sans", serif';
    ctx.fillText(studentName || 'Nama Siswa/Santri', 600, 395);

    // Decorative Line under Name
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(350, 420);
    ctx.lineTo(850, 420);
    ctx.stroke();

    // Achievement Description
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      'Atas keberhasilan menyelesaikan seluruh modul kurikulum pembelajaran interaktif:',
      600,
      480
    );

    ctx.fillStyle = '#60a5fa';
    ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Python dari Nol hingga Profesional (60 Modul & Proyek)', 600, 525);

    // Seal & Signatures Footer
    // Verified Seal Circle
    ctx.beginPath();
    ctx.arc(600, 660, 45, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.15)';
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#60a5fa';
    ctx.font = 'bold 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('VERIFIED', 600, 655);
    ctx.fillText('OFFICIAL', 600, 672);

    // Left Signature - Head Instructor
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Rendi Ramadani, M.T.', 120, 710);
    ctx.fillStyle = '#64748b';
    ctx.font = '14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Head Instructor Python Academy', 120, 735);

    // Right Signature - Academic Director
    ctx.textAlign = 'right';
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Guido van Rossum (Advisor)', 1080, 710);
    ctx.fillStyle = '#64748b';
    ctx.font = '14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Direktur Kurikulum & Sertifikasi', 1080, 735);

    // Bottom Certificate ID & Date
    ctx.textAlign = 'center';
    ctx.fillStyle = '#475569';
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillText(`No. Sertifikat: ${certId}  •  Tanggal Terbit: ${issueDate}`, 600, 790);
  };

  useEffect(() => {
    drawCertificate();
  }, [studentName, completedCount]);

  const handleDownloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `Sertifikat_Python_Academy_${studentName.replace(/\s+/g, '_')}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-[#161b22] p-6 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">
              Sertifikat Kelulusan Resmi
            </h1>
            <p className="text-xs text-slate-400">
              Sertifikat kelulusan digital atas pencapaian Anda menyelesaikan kurikulum Python.
            </p>
          </div>
        </div>

        <button
          onClick={handleDownloadPNG}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md text-xs sm:text-sm shadow-md shadow-blue-500/20 transition-all"
        >
          <Download className="w-4 h-4" /> Unduh Sertifikat (PNG)
        </button>
      </div>

      {/* Form Input Student Name */}
      <div className="bg-[#161b22] p-6 rounded-2xl border border-white/10 space-y-3">
        <label className="text-xs font-bold text-slate-300 flex items-center gap-2">
          <User className="w-4 h-4 text-blue-400" /> Masukkan Nama Lengkap Siswa / Santri untuk Sertifikat:
        </label>
        <div className="flex gap-3">
          <input
            type="text"
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              onUpdateStudentName(e.target.value);
            }}
            placeholder="Contoh: Ahmad Fauzi, S.Kom."
            className="flex-1 bg-[#0d1117] border border-white/10 text-white text-sm px-4 py-2.5 rounded-xl focus:outline-none focus:border-blue-500/80 font-semibold"
          />
          <button
            onClick={drawCertificate}
            className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 rounded-md text-xs font-semibold"
          >
            Update Tampilan
          </button>
        </div>
      </div>

      {/* Canvas Live Preview */}
      <div className="bg-[#161b22] p-4 sm:p-6 rounded-2xl border border-white/10 overflow-x-auto text-center">
        <canvas
          ref={canvasRef}
          className="max-w-full h-auto rounded-xl border border-white/10 shadow-2xl mx-auto"
        />
      </div>

    </div>
  );
};
