import { useEffect, useState } from 'react';
import { LocalLeaderboardEntry, QuizAttemptRecord, StudentProgressState } from '../types/mpi';

const STORAGE_KEY = 'mpi_sdnp01_bindo3_uas_v1';

const DEFAULT_STATE: StudentProgressState = {
  studentName: 'Murid Kelas 3',
  customLogoDataUrl: null,
  completedUnits: [],
  unitScores: {},
  reflections: {},
  gameBestScores: {
    bendaSorter: 0,
    kelerengNumerasi: 0,
    spokBuilder: 0,
    kapitalDetector: 0,
  },
  watchedVideos: [],
  attempts: [],
  leaderboard: [],
  badges: [],
  theme: 'light',
  textScale: 'normal',
  dyslexiaSpacing: false,
};

function computeBadges(state: StudentProgressState): string[] {
  const badges = new Set<string>(state.badges);
  if (state.completedUnits.length >= 4) badges.add('Penjelajah 1 Bab');
  if (state.completedUnits.length >= 8) badges.add('Sahabat Belajar');
  if (state.completedUnits.length >= 16) badges.add('Tuntas 16 IKTP');
  if (state.watchedVideos.length >= 4) badges.add('Penyimak Audio-Visual');
  if (
    state.gameBestScores.bendaSorter >= 80 ||
    state.gameBestScores.kelerengNumerasi >= 80 ||
    state.gameBestScores.spokBuilder >= 80
  ) {
    badges.add('Juara Lab & Game');
  }
  if (state.attempts.some((a) => a.normalizedScore >= 75)) {
    badges.add('Siap Ulangan Akhir Semester');
  }
  if (state.attempts.some((a) => a.normalizedScore >= 90)) {
    badges.add('Bintang Bahasa Indonesia');
  }
  return Array.from(badges);
}

export function useLocalProgress() {
  const [progress, setProgress] = useState<StudentProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
      return {
        ...DEFAULT_STATE,
        ...parsed,
        gameBestScores: {
          ...DEFAULT_STATE.gameBestScores,
          ...(parsed.gameBestScores || {}),
        },
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota error
    }
  }, [progress]);

  // Sync theme and accessibility classes on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.classList.remove('text-scale-lg', 'text-scale-xl');
    if (progress.textScale === 'lg') root.classList.add('text-scale-lg');
    if (progress.textScale === 'xl') root.classList.add('text-scale-xl');

    if (progress.dyslexiaSpacing) {
      root.classList.add('dyslexia-spacing');
    } else {
      root.classList.remove('dyslexia-spacing');
    }
  }, [progress.theme, progress.textScale, progress.dyslexiaSpacing]);

  const setStudentName = (studentName: string) => {
    setProgress((prev) => ({
      ...prev,
      studentName: studentName.trim() || 'Murid Kelas 3',
    }));
  };

  const setCustomLogoDataUrl = (customLogoDataUrl: string | null) => {
    setProgress((prev) => ({ ...prev, customLogoDataUrl }));
  };

  const toggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  const setTextScale = (textScale: 'normal' | 'lg' | 'xl') => {
    setProgress((prev) => ({ ...prev, textScale }));
  };

  const toggleDyslexiaSpacing = () => {
    setProgress((prev) => ({
      ...prev,
      dyslexiaSpacing: !prev.dyslexiaSpacing,
    }));
  };

  const markUnitCompleted = (iktpId: string, score: number) => {
    setProgress((prev) => {
      const completedUnits = prev.completedUnits.includes(iktpId)
        ? prev.completedUnits
        : [...prev.completedUnits, iktpId];
      const unitScores = {
        ...prev.unitScores,
        [iktpId]: Math.max(prev.unitScores[iktpId] ?? 0, score),
      };
      const next = { ...prev, completedUnits, unitScores };
      return { ...next, badges: computeBadges(next) };
    });
  };

  const setReflection = (iktpId: string, index: number, value: 'ya' | 'belum') => {
    setProgress((prev) => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [iktpId]: {
          ...(prev.reflections[iktpId] || {}),
          [index]: value,
        },
      },
    }));
  };

  const updateGameScore = (
    game: keyof StudentProgressState['gameBestScores'],
    score: number
  ) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        gameBestScores: {
          ...prev.gameBestScores,
          [game]: Math.max(prev.gameBestScores[game], score),
        },
      };
      return { ...next, badges: computeBadges(next) };
    });
  };

  const markVideoWatched = (babNumber: number) => {
    setProgress((prev) => {
      if (prev.watchedVideos.includes(babNumber)) return prev;
      const next = {
        ...prev,
        watchedVideos: [...prev.watchedVideos, babNumber],
      };
      return { ...next, badges: computeBadges(next) };
    });
  };

  const recordQuizAttempt = (attempt: QuizAttemptRecord) => {
    setProgress((prev) => {
      const stars =
        attempt.normalizedScore >= 90
          ? 3
          : attempt.normalizedScore >= 75
          ? 2
          : attempt.normalizedScore >= 50
          ? 1
          : 0;
      const entry: LocalLeaderboardEntry = {
        id: attempt.id,
        studentName: prev.studentName || 'Murid Kelas 3',
        score: attempt.normalizedScore,
        mode: attempt.mode,
        date: attempt.timestamp,
        stars,
      };
      const leaderboard = [...prev.leaderboard, entry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 15);
      const next = {
        ...prev,
        attempts: [attempt, ...prev.attempts].slice(0, 25),
        leaderboard,
      };
      return { ...next, badges: computeBadges(next) };
    });
  };

  const resetProgress = () => {
    setProgress((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
      customLogoDataUrl: prev.customLogoDataUrl,
    }));
  };

  return {
    progress,
    setStudentName,
    setCustomLogoDataUrl,
    toggleTheme,
    setTextScale,
    toggleDyslexiaSpacing,
    markUnitCompleted,
    setReflection,
    updateGameScore,
    markVideoWatched,
    recordQuizAttempt,
    resetProgress,
  };
}
