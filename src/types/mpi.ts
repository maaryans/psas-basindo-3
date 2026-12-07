export type TabKey = 'beranda' | 'materi' | 'lab' | 'evaluasi' | 'analitik';

export type CognitiveLevel = 'C1' | 'C2' | 'C3' | 'C4';
export type DifficultyLevel = 'Mudah' | 'Sedang' | 'Sulit';

export type QuestionType =
  | 'pilihan_ganda'
  | 'benar_salah'
  | 'menjodohkan'
  | 'isian_singkat';

export interface IKTPItem {
  id: string; // e.g., '1.1.1'
  subbabNumber: string; // e.g., '1.1'
  tpTitle: string;
  tpFormulation: string;
  iktpFormulation: string;
  sourceStatus: 'Sumber Lampiran' | 'Sumber ASAS & Pelengkap Kurikulum';
  sourcePages: string;
  prerequisites: string;
  coreMaterial: string;
  contextExample: string;
  understandActivity: string;
  applyActivity: string;
  reflectActivity: string;
  assessmentFormat: string;
  questionNumbers: string;
  successCriteria: string;
  remedialStrategy: string;
  enrichmentStrategy: string;
}

export interface ChapterCP {
  id: string; // 'bab-1' .. 'bab-4'
  number: number;
  title: string;
  cpLabel: string;
  cpCompetencies: string[];
  summary: string;
  subbabs: IKTPItem[];
}

export interface FormativeItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationCorrect: string;
  explanationWrong: string;
  cognitive: CognitiveLevel;
}

export interface UnitLesson {
  iktpId: string;
  apersepsi: string;
  pemantik: string;
  tujuan: string;
  prasyarat: string;
  konsepInti: string[];
  contohKonkret: {
    judul: string;
    isi: string;
    catatan?: string;
  }[];
  visualNote: {
    title: string;
    diagramType:
      | 'benda_kelompok'
      | 'kapital_tanda_baca'
      | 'gagasan_pohon'
      | 'instruksi_urutan'
      | 'maksud_gambar'
      | 'spok_tunggal'
      | 'fakta_fiksi'
      | 'alur_cerita'
      | 'ide_pokok_deduktif'
      | 'konflik_tokoh'
      | 'telepon_sopan'
      | 'info_internet'
      | 'tanggap_pendapat'
      | 'ragam_ilustrasi'
      | 'aktif_pasif'
      | 'puisi_kesimpulan';
    caption: string;
  };
  miskonsepsi: {
    keliru: string;
    pelurusan: string;
  }[];
  aktivitasInteraktif: {
    instruksi: string;
    items: {
      label: string;
      jawabanBenar: string;
      pilihan: string[];
      alasan: string;
    }[];
  };
  latihanFormatif: FormativeItem[];
  penerapanKontekstual: string;
  refleksiPertanyaan: string[];
  rangkuman: string[];
  remedialKonten: string;
  pengayaanKonten: string;
}

export interface UASQuestion {
  number: number; // 1..48
  id: string;
  type: QuestionType;
  iktpId: string;
  babNumber: number;
  cognitive: CognitiveLevel;
  difficulty: DifficultyLevel;
  indicator: string;
  stimulus?: string;
  prompt: string;
  // For pilihan_ganda
  options?: string[];
  correctOptionIndex?: number;
  // For benar_salah
  correctBoolean?: boolean;
  // For menjodohkan (item individual yang dipasangkan dengan daftar pilihan pasangan per kelompok)
  matchGroupId?: string;
  matchGroupTitle?: string;
  matchOptions?: string[];
  correctMatchAnswer?: string;
  // For isian_singkat
  acceptedAnswers?: string[];
  displayAnswer: string;
  // Feedback & scoring
  scoreWeight: number; // 1 poin per butir (total 48 -> dinormalisasi ke 100)
  explanationCorrect: string;
  explanationWrong: string;
  hint: string;
}

export interface QuizAttemptRecord {
  id: string;
  mode: 'latihan' | 'evaluasi';
  timestamp: string;
  rawScore: number;
  maxScore: number;
  normalizedScore: number;
  durationSeconds: number;
  perIktpCorrect: Record<string, { correct: number; total: number }>;
  answersSnapshot: Record<number, string | number | boolean>;
}

export interface LocalLeaderboardEntry {
  id: string;
  studentName: string;
  score: number;
  mode: 'latihan' | 'evaluasi';
  date: string;
  stars: number;
}

export interface StudentProgressState {
  studentName: string;
  customLogoDataUrl: string | null;
  completedUnits: string[]; // iktpId[]
  unitScores: Record<string, number>; // iktpId -> 0..2
  reflections: Record<string, Record<number, 'ya' | 'belum'>>;
  gameBestScores: {
    bendaSorter: number;
    kelerengNumerasi: number;
    spokBuilder: number;
    kapitalDetector: number;
  };
  watchedVideos: number[]; // bab numbers 1..4
  attempts: QuizAttemptRecord[];
  leaderboard: LocalLeaderboardEntry[];
  badges: string[];
  theme: 'light' | 'dark';
  textScale: 'normal' | 'lg' | 'xl';
  dyslexiaSpacing: boolean;
}
