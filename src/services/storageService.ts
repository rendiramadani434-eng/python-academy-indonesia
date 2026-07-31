import { UserProgress } from '../types';

const STORAGE_KEY = 'python_academy_id_progress_v1';

const defaultProgress: UserProgress = {
  completedLessons: [],
  bookmarkedLessons: [],
  favoriteLessons: [],
  completedProjects: [],
  quizScores: {},
  streakDays: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  totalXp: 150,
  userLevel: 1,
  userNotes: {},
  savedPlaygroundCodes: [
    {
      id: 'demo-1',
      name: 'Program Halo Indonesia.py',
      code: `# Program Pertama Saya di Python Academy Indonesia
nama = "Budi Santoso"
asal_kota = "Bandung"
materi_selesai = 12

print("----------------------------------------")
print(f"Halo {nama} dari {asal_kota}!")
print(f"Selamat datang di Python Academy Indonesia.")
print(f"Status Belajar: {materi_selesai} materi telah dipelajari.")
print("----------------------------------------")

# Menghitung total nilai ujian sederhana
nilai_tugas = 85
nilai_uts = 90
nilai_uas = 88
nilai_akhir = (nilai_tugas * 0.2) + (nilai_uts * 0.3) + (nilai_uas * 0.5)

print(f"Nilai Akhir: {nilai_akhir:.2f}")
if nilai_akhir >= 85:
    print("Predikat: A (Sangat Memuaskan)")
else:
    print("Predikat: B (Bagus)")
`,
      date: new Date().toLocaleDateString('id-ID'),
    },
  ],
  studentName: '',
  theme: 'dark',
  fontSize: 14,
  soundEnabled: true,
};

export function getProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveProgress(defaultProgress);
      return defaultProgress;
    }
    const parsed = JSON.parse(raw);
    return { ...defaultProgress, ...parsed };
  } catch (err) {
    console.error('Gagal membaca LocalStorage:', err);
    return defaultProgress;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Gagal menyimpan ke LocalStorage:', err);
  }
}

export function updateStreak(progress: UserProgress): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  const lastActive = progress.lastActiveDate;

  if (lastActive === today) {
    return progress;
  }

  const todayDate = new Date(today);
  const lastDate = new Date(lastActive);
  const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

  let newStreak = progress.streakDays;
  if (diffDays === 1) {
    newStreak += 1;
  } else if (diffDays > 1) {
    newStreak = 1;
  }

  const updated = {
    ...progress,
    streakDays: newStreak,
    lastActiveDate: today,
  };
  saveProgress(updated);
  return updated;
}

export function addXp(progress: UserProgress, amount: number): UserProgress {
  const newXp = progress.totalXp + amount;
  const newLevel = Math.floor(newXp / 300) + 1;
  const updated = {
    ...progress,
    totalXp: newXp,
    userLevel: newLevel,
  };
  saveProgress(updated);
  return updated;
}

export function toggleCompletedLesson(lessonId: number): UserProgress {
  const current = getProgress();
  const exists = current.completedLessons.includes(lessonId);
  
  let updatedLessons: number[];
  let xpGain = 0;

  if (exists) {
    updatedLessons = current.completedLessons.filter((id) => id !== lessonId);
  } else {
    updatedLessons = [...current.completedLessons, lessonId];
    xpGain = 100;
  }

  let updated = {
    ...current,
    completedLessons: updatedLessons,
  };

  if (xpGain > 0) {
    updated = addXp(updated, xpGain);
  } else {
    saveProgress(updated);
  }

  return updated;
}

export function toggleBookmarkLesson(lessonId: number): UserProgress {
  const current = getProgress();
  const exists = current.bookmarkedLessons.includes(lessonId);
  const updatedBookmarks = exists
    ? current.bookmarkedLessons.filter((id) => id !== lessonId)
    : [...current.bookmarkedLessons, lessonId];

  const updated = {
    ...current,
    bookmarkedLessons: updatedBookmarks,
  };
  saveProgress(updated);
  return updated;
}

export function toggleFavoriteLesson(lessonId: number): UserProgress {
  const current = getProgress();
  const exists = current.favoriteLessons.includes(lessonId);
  const updatedFavorites = exists
    ? current.favoriteLessons.filter((id) => id !== lessonId)
    : [...current.favoriteLessons, lessonId];

  const updated = {
    ...current,
    favoriteLessons: updatedFavorites,
  };
  saveProgress(updated);
  return updated;
}

export function saveUserNote(lessonId: number, note: string): UserProgress {
  const current = getProgress();
  const updatedNotes = {
    ...current.userNotes,
    [lessonId]: note,
  };
  const updated = {
    ...current,
    userNotes: updatedNotes,
  };
  saveProgress(updated);
  return updated;
}

export function resetAllProgress(): UserProgress {
  saveProgress(defaultProgress);
  return defaultProgress;
}
