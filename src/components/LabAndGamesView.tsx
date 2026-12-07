import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  FlaskConical,
  Gamepad2,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Video,
  Volume2,
  XCircle,
} from 'lucide-react';
import { StudentProgressState } from '../types/mpi';
import { isSpeechSupported, speakIndonesian, stopSpeaking } from '../utils/speech';
import {
  BendaSvgIllustration,
  getBabImage,
  ResilientIllustration,
} from './IllustratedVisuals';

interface LabAndGamesViewProps {
  progress: StudentProgressState;
  onSaveGameScore: (
    game: keyof StudentProgressState['gameBestScores'],
    score: number
  ) => void;
  onMarkVideoWatched: (babNumber: number) => void;
}

type LabMode = 'spok_lab' | 'kapital_lab' | 'flowchart' | 'game_benda' | 'video_player';

// Data Lab 1: Transformasi Aktif <-> Pasif & SPOK
const SPOK_PRESETS = [
  {
    id: 'p1',
    s: 'Ayah',
    pAktif: 'membawa',
    pPasif: 'dibawa',
    o: 'tasku',
    k: 'ke sekolah',
  },
  {
    id: 'p2',
    s: 'Sella',
    pAktif: 'meminjam',
    pPasif: 'dipinjam',
    o: 'pensilku',
    k: 'di kelas',
  },
  {
    id: 'p3',
    s: 'Rio',
    pAktif: 'menanam',
    pPasif: 'ditanam',
    o: 'bunga mawar',
    k: 'di depan rumah',
  },
  {
    id: 'p4',
    s: 'Kakek',
    pAktif: 'mencangkul',
    pPasif: 'dicangkul',
    o: 'sawah',
    k: 'tadi pagi',
  },
  {
    id: 'p5',
    s: 'Diko',
    pAktif: 'mengantar',
    pPasif: 'diantar',
    o: 'buku',
    k: 'ke perpustakaan',
  },
];

// Data Lab 2: Detektor Huruf Kapital & Tanda Baca
const KAPITAL_CHALLENGES = [
  {
    id: 'k1',
    words: ['lina', 'bermain', 'petak', 'umpet', 'dengan', 'felix', 'dan', 'jingga'],
    capitalIndices: [0, 5, 7],
    punctuation: '.',
    explanation: 'Awal kalimat (Lina) dan nama orang (Felix, Jingga) harus kapital, diakhiri titik (.).',
  },
  {
    id: 'k2',
    words: ['aku', 'berasal', 'dari', 'kebumen'],
    capitalIndices: [0, 3],
    punctuation: '.',
    explanation: 'Awal kalimat (Aku) dan nama daerah/kota (Kebumen) memakai huruf kapital.',
  },
  {
    id: 'k3',
    words: ['di', 'mana', 'perpustakaan', 'sekolah'],
    capitalIndices: [0],
    punctuation: '?',
    explanation: 'Awal kalimat kapital (Di), dan karena kalimat tanya maka diakhiri tanda tanya (?).',
  },
  {
    id: 'k4',
    words: ['nina', 'tolong', 'buka', 'pintu'],
    capitalIndices: [0],
    punctuation: '!',
    explanation: 'Nama orang/awal kalimat (Nina) kapital, kalimat perintah diakhiri tanda seru (!).',
  },
];

// Data Flowchart Interaktif
const FLOWCHARTS = [
  {
    id: 'telepon',
    title: 'Alur 6 Langkah Menelepon Sopan (Bab 3 & 4 Hal. 60)',
    steps: [
      {
        title: '1. Tekan Nomor Tujuan',
        detail: 'Pastikan nomor telepon teman atau guru sudah benar sebelum memanggil.',
        checkQuestion: 'Apakah langsung berbicara sebelum tersambung?',
        checkAnswer: 'Tidak, tunggu sampai panggilan diangkat.',
      },
      {
        title: '2. Ucapkan Salam Pembuka',
        detail: 'Contoh: "Halo, selamat pagi/sore, Ibu/Teman."',
        checkQuestion: 'Mengapa perlu salam pembuka?',
        checkAnswer: 'Menunjukkan sopan santun saat memulai percakapan.',
      },
      {
        title: '3. Perkenalkan Diri',
        detail: 'Sebutkan namamu dengan jelas: "Saya Rina, teman sekelas Sella."',
        checkQuestion: 'Apa akibatnya jika tidak memperkenalkan diri?',
        checkAnswer: 'Penerima telepon tidak tahu siapa yang berbicara.',
      },
      {
        title: '4. Sampaikan Maksud Singkat & Jelas',
        detail: 'Contoh: "Saya ingin menanyakan halaman tugas Bahasa Indonesia hari ini."',
        checkQuestion: 'Bagaimana nada bicara yang baik?',
        checkAnswer: 'Singkat, jelas, ramah, dan tidak berteriak.',
      },
      {
        title: '5. Ucapkan Terima Kasih & 6. Tutup Pembicaraan',
        detail: 'Akhiri dengan "Terima kasih atas bantuannya. Selamat sore." sebelum menutup telepon.',
        checkQuestion: 'Kapan telepon boleh ditutup?',
        checkAnswer: 'Setelah mengucapkan terima kasih dan salam penutup.',
      },
    ],
  },
  {
    id: 'internet',
    title: 'Alur Mencari Informasi Aman di Internet (Bab 3 · IKTP 3.4.1)',
    steps: [
      {
        title: '1. Minta Izin Guru atau Orang Tua',
        detail: 'Anak kelas 3 selalu membuka internet bersama pendampingan orang dewasa.',
        checkQuestion: 'Bolehkah membuka situs asing diam-diam?',
        checkAnswer: 'Tidak boleh, harus dengan izin dan pendampingan.',
      },
      {
        title: '2. Tentukan Kata Kunci Singkat',
        detail: 'Contoh: ketik "cara merawat tanaman tomat" pada mesin pencari.',
        checkQuestion: 'Apakah menulis alamat rumah di kotak pencarian aman?',
        checkAnswer: 'Tidak aman! Jangan pernah menulis data pribadi.',
      },
      {
        title: '3. Pilih Sumber Edukasi & Cek Kebenaran',
        detail: 'Bandingkan informasi dengan buku pelajaran atau tanyakan kepada guru.',
        checkQuestion: 'Apakah semua tulisan di internet pasti fakta?',
        checkAnswer: 'Belum tentu, karena bisa ada kesalahan atau berita bohong.',
      },
      {
        title: '4. Catat Ide Pokok Informasi',
        detail: 'Ringkas hal terpenting yang kamu temukan ke buku catatanmu.',
        checkQuestion: 'Apa manfaat mencatat ide pokok?',
        checkAnswer: 'Membantu mengingat inti bacaan dengan mudah.',
      },
    ],
  },
  {
    id: 'pendapat',
    title: 'Alur Berpendapat & Menanggapi Teman (Bab 1 & 4)',
    steps: [
      {
        title: '1. Angkat Tangan Terlebih Dahulu',
        detail: 'Tunggu dipersilakan guru atau pemimpin diskusi sebelum berbicara.',
        checkQuestion: 'Bolehkah langsung berteriak saat teman bicara?',
        checkAnswer: 'Tidak, kita tidak boleh memotong pembicaraan teman.',
      },
      {
        title: '2. Sampaikan Gagasan dengan Sopan & Beralasan',
        detail: 'Contoh: "Menurut saya, sebaiknya kita kerja bakti dahulu supaya kelas nyaman."',
        checkQuestion: 'Apa yang memperkuat gagasanmu?',
        checkAnswer: 'Alasan atau argumen yang jelas dan masuk akal.',
      },
      {
        title: '3. Dengarkan & Hargai Pendapat Teman',
        detail: 'Jika pendapat teman berbeda, tetap saling menghargai dan cari kesepakatan bersama.',
        checkQuestion: 'Bagaimana sikap saat pendapat kita tidak dipilih?',
        checkAnswer: 'Tetap lapang dada dan mendukung keputusan bersama.',
      },
    ],
  },
];

// Data Game Sortir Benda
const BENDA_ITEMS = [
  { name: 'Sendok, garpu, dan pisau', room: 'Dapur' },
  { name: 'Bantal dan guling', room: 'Kamar' },
  { name: 'Pot bunga tanaman hias', room: 'Halaman' },
  { name: 'Handuk dan pasta gigi', room: 'Kamar Mandi' },
  { name: 'Meja, kursi, papan tulis', room: 'Sekolah' },
  { name: 'Selimut tidur', room: 'Kamar' },
  { name: 'Sabun mandi dan sampo', room: 'Kamar Mandi' },
  { name: 'Wajan dan piring', room: 'Dapur' },
];

// Data Video Pembelajaran Interaktif Bab 1-4
const VIDEO_LESSONS = [
  {
    bab: 1,
    title: 'Bab 1: Ayo, Main!',
    slides: [
      {
        heading: 'Mengelompokkan Benda & Benda Mati',
        body: 'Benda dikelompokkan sesuai tempatnya: bantal di kamar, sendok di dapur, pot bunga di halaman, handuk-sabun di kamar mandi, meja-kursi sebagai benda mati di kelas.',
        highlight: 'Contoh: Sendok -> Dapur · Bantal -> Kamar · Papan tulis -> Benda Mati',
      },
      {
        heading: 'Huruf Kapital & 4 Tanda Baca',
        body: 'Gunakan huruf kapital di awal kalimat, nama orang (Lina, Felix), nama tempat/kota (Kebumen, Jalan Madukoro). Gunakan tanda titik (.), koma (,), tanya (?), dan seru (!).',
        highlight: 'Benar: "Aku berasal dari Kebumen." · "Di mana perpustakaan sekolah?"',
      },
      {
        heading: 'Gagasan Sopan, Instruksi & Numerasi',
        body: 'Sampaikan gagasan dengan sopan dan alasan jelas. Lakukan pemanasan sebelum olahraga agar tidak cedera. Kevin (8 kelereng) + Juwan (6 kelereng) = 14 kelereng, selisih 2.',
        highlight: '8 + 6 = 14 kelereng · Selisih: 8 - 6 = 2 kelereng',
      },
    ],
  },
  {
    bab: 2,
    title: 'Bab 2: Kawan Seiring',
    slides: [
      {
        heading: 'Memahami Maksud Gambar & Kerja Sama',
        body: 'Amati siapa tokohnya, apa kegiatannya, dan di mana tempatnya. Contoh kerja sama di sekolah: piket membersihkan kelas dan menolong teman yang kesusahan.',
        highlight: 'Mulai pertemanan dengan senyum & ucapkan terima kasih.',
      },
      {
        heading: 'Kalimat Tunggal (S - P - O - K)',
        body: 'Kalimat tunggal memiliki satu Subjek dan satu Predikat serta satu informasi. Contoh: "Rina (S) membeli (P) buku (O) di toko buku (K)."',
        highlight: 'Hindari kata hubung dua kegiatan seperti "sementara" atau "kemudian".',
      },
      {
        heading: 'Fakta, Fiksi & Alur Cerita',
        body: 'Fakta bersifat nyata dan dapat dibuktikan (kambing makan rumput). Fiksi adalah khayalan/rekaan seperti fabel hewan berbicara. Cerita pengalaman disusun: Awal - Tengah - Akhir.',
        highlight: 'Pengalaman = hal-hal yang pernah kita alami.',
      },
    ],
  },
  {
    bab: 3,
    title: 'Bab 3: Pengobar Semangat',
    slides: [
      {
        heading: 'Ide Pokok & Paragraf Deduktif',
        body: 'Ide pokok adalah inti pembahasan paragraf. Jika ide pokok berada di awal paragraf, disebut paragraf deduktif.',
        highlight: 'Ingat: DEduktif = ide pokok ada di DEpan (awal paragraf).',
      },
      {
        heading: 'Tokoh, Penokohan & Konflik',
        body: 'Tokoh adalah pelaku cerita, protagonis adalah tokoh baik (seperti Kerin membantu temannya), penokohan adalah sifat tokoh (rajin, sombong), dan konflik adalah permasalahan tokoh.',
        highlight: 'Tokoh (pelaku) · Penokohan (watak) · Konflik (masalah).',
      },
      {
        heading: 'Berbicara Sopan & Informasi Internet',
        body: 'Gunakan kata depan "kepada" untuk hormat kepada orang tua. Saat menelepon, ucapkan salam dan perkenalkan diri. Saat mencari info di internet, minta dampingan orang tua/guru dan gunakan kata kunci jelas.',
        highlight: '6 Langkah Telepon · Kata Kunci Aman di Internet.',
      },
    ],
  },
  {
    bab: 4,
    title: 'Bab 4: Senyum di Sekitarku',
    slides: [
      {
        heading: 'Berpendapat & Ragam Ilustrasi',
        body: 'Angkat tangan sebelum berpendapat dan saling menghargai saat berbeda pendapat. Ragam ilustrasi meliputi kartun, komik, karikatur, pamflet, dan kover (bukan tabloid).',
        highlight: 'Silvia membantu ibu mengelap piring menunjukkan anak rajin.',
      },
      {
        heading: 'Kalimat Aktif (me-) & Pasif (di-)',
        body: 'Kalimat aktif: subjek melakukan tindakan ("Ayah membawa tasku"). Kalimat pasif: subjek dikenai tindakan ("Tasku dibawa oleh ayah").',
        highlight: 'Aktif (me-) <-> Pasif (di-) dengan menukar Subjek dan Objek.',
      },
      {
        heading: 'Puisi, Rima & Ide Pendukung',
        body: 'Puisi tersusun dalam bait-bait dengan persamaan bunyi di akhir baris disebut rima. Kalimat yang menjelaskan ide pokok disebut ide pendukung.',
        highlight: 'Bait · Rima · Ide Pokok + Ide Pendukung -> Kesimpulan.',
      },
    ],
  },
];

export const LabAndGamesView: React.FC<LabAndGamesViewProps> = ({
  progress,
  onSaveGameScore,
  onMarkVideoWatched,
}) => {
  const [activeTool, setActiveTool] = useState<LabMode>('spok_lab');

  // Lab 1 State (SPOK & Aktif/Pasif)
  const [presetIdx, setPresetIdx] = useState(0);
  const [isPassive, setIsPassive] = useState(false);
  const [showKeterangan, setShowKeterangan] = useState(true);
  const currentPreset = SPOK_PRESETS[presetIdx];

  // Lab 2 State (Kapital & Tanda Baca)
  const [capIdx, setCapIdx] = useState(0);
  const [selectedWordIndices, setSelectedWordIndices] = useState<number[]>([]);
  const [selectedPunct, setSelectedPunct] = useState<string>('.');
  const [capFeedback, setCapFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const currentCap = KAPITAL_CHALLENGES[capIdx];

  // Flowchart State
  const [flowId, setFlowId] = useState('telepon');
  const [flowStepIdx, setFlowStepIdx] = useState(0);
  const currentFlow = FLOWCHARTS.find((f) => f.id === flowId) || FLOWCHARTS[0];

  // Game Sortir Benda State
  const [gameIndex, setGameIndex] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [gameFeedback, setGameFeedback] = useState<string | null>(null);
  const [gameFinished, setGameFinished] = useState(false);

  // Video Player State
  const [videoBab, setVideoBab] = useState(1);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentVideo = VIDEO_LESSONS.find((v) => v.bab === videoBab) || VIDEO_LESSONS[0];
  const currentSlide = currentVideo.slides[slideIdx] || currentVideo.slides[0];

  useEffect(() => {
    if (!isPlaying || activeTool !== 'video_player') return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => {
        if (prev < currentVideo.slides.length - 1) {
          return prev + 1;
        }
        setIsPlaying(false);
        onMarkVideoWatched(videoBab);
        return prev;
      });
    }, 6500);
    return () => clearInterval(timer);
  }, [isPlaying, activeTool, videoBab, currentVideo.slides.length, onMarkVideoWatched]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const toggleWordCapital = (idx: number) => {
    setCapFeedback(null);
    setSelectedWordIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const checkCapitalChallenge = () => {
    const sortedSel = [...selectedWordIndices].sort((a, b) => a - b);
    const sortedKey = [...currentCap.capitalIndices].sort((a, b) => a - b);
    const wordsMatch =
      sortedSel.length === sortedKey.length &&
      sortedSel.every((v, i) => v === sortedKey[i]);
    const punctMatch = selectedPunct === currentCap.punctuation;
    if (wordsMatch && punctMatch) {
      setCapFeedback({ ok: true, msg: `Benar! ${currentCap.explanation}` });
      onSaveGameScore('kapitalDetector', 100);
    } else {
      setCapFeedback({
        ok: false,
        msg: `Belum tepat. ${currentCap.explanation}`,
      });
    }
  };

  const handleChooseRoom = (room: string) => {
    if (gameFinished) return;
    const item = BENDA_ITEMS[gameIndex];
    const isRight = item.room === room;
    const nextScore = isRight ? gameScore + 12.5 : gameScore;
    if (isRight) {
      setGameScore(nextScore);
      setGameFeedback(`Tepat! "${item.name}" berada di ${room}.`);
    } else {
      setGameFeedback(`Kurang tepat. "${item.name}" seharusnya berada di ${item.room}.`);
    }

    if (gameIndex < BENDA_ITEMS.length - 1) {
      setTimeout(() => {
        setGameIndex((i) => i + 1);
      }, 650);
    } else {
      setGameFinished(true);
      onSaveGameScore('bendaSorter', Math.round(nextScore));
    }
  };

  const resetBendaGame = () => {
    setGameIndex(0);
    setGameScore(0);
    setGameFeedback(null);
    setGameFinished(false);
  };

  const playSlideNarration = () => {
    speakIndonesian(`${currentSlide.heading}. ${currentSlide.body}`);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Lab Virtual, Flowchart Interaktif, Game & Video Pembelajaran
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Praktikkan langsung konsep kalimat, ejaan, alur komunikasi sopan, dan pengelompokan benda.
          </p>
        </div>
      </div>

      {/* Tool Switcher */}
      <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5 dark:bg-slate-900">
        {[
          { id: 'spok_lab', label: 'Lab S-P-O-K & Aktif-Pasif', icon: FlaskConical },
          { id: 'kapital_lab', label: 'Lab Kapital & Tanda Baca', icon: ArrowLeftRight },
          { id: 'flowchart', label: 'Flowchart Interaktif', icon: GitBranch },
          { id: 'game_benda', label: 'Game Sortir Benda', icon: Gamepad2 },
          { id: 'video_player', label: 'Video Pembelajaran Bab 1–4', icon: Video },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTool === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                stopSpeaking();
                setIsPlaying(false);
                setActiveTool(tab.id as LabMode);
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* LAB 1: SPOK & TRANSFORMASI AKTIF <-> PASIF */}
      {activeTool === 'spok_lab' && (
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                Papan Simulasi Kalimat · Bab 2 (IKTP 2.2.1) & Bab 4 (IKTP 4.3.1)
              </span>
              <span className="font-mono-num text-xs font-semibold text-slate-600 dark:text-slate-300">
                Mode: {isPassive ? 'Kalimat Pasif (di-)' : 'Kalimat Aktif (me-)'}
              </span>
            </div>

            {/* Interactive Sentence Stage */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                {!isPassive ? (
                  <>
                    <div className="rounded-xl border border-sky-200 bg-white p-4 text-center dark:border-sky-800 dark:bg-slate-900">
                      <span className="font-mono-num text-[11px] font-bold text-sky-700 dark:text-sky-400">
                        Subjek (Pelaku)
                      </span>
                      <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                        {currentPreset.s}
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-white p-4 text-center dark:border-emerald-800 dark:bg-slate-900">
                      <span className="font-mono-num text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        Predikat (me-)
                      </span>
                      <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                        {currentPreset.pAktif}
                      </p>
                    </div>
                    <div className="rounded-xl border border-amber-200 bg-white p-4 text-center dark:border-amber-800 dark:bg-slate-900">
                      <span className="font-mono-num text-[11px] font-bold text-amber-700 dark:text-amber-400">
                        Objek (Sasaran)
                      </span>
                      <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                        {currentPreset.o}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="rounded-xl border border-amber-200 bg-white p-4 text-center dark:border-amber-800 dark:bg-slate-900">
                      <span className="font-mono-num text-[11px] font-bold text-amber-700 dark:text-amber-400">
                        Subjek (Dikenai)
                      </span>
                      <p className="mt-1 text-lg font-bold capitalize text-slate-900 dark:text-white">
                        {currentPreset.o}
                      </p>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-white p-4 text-center dark:border-emerald-800 dark:bg-slate-900">
                      <span className="font-mono-num text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        Predikat (di-)
                      </span>
                      <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                        {currentPreset.pPasif}
                      </p>
                    </div>
                    <div className="rounded-xl border border-sky-200 bg-white p-4 text-center dark:border-sky-800 dark:bg-slate-900">
                      <span className="font-mono-num text-[11px] font-bold text-sky-700 dark:text-sky-400">
                        Pelaku (oleh)
                      </span>
                      <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                        oleh {currentPreset.s}
                      </p>
                    </div>
                  </>
                )}

                {showKeterangan && (
                  <div className="rounded-xl border border-slate-200 bg-white p-4 text-center dark:border-slate-700 dark:bg-slate-900">
                    <span className="font-mono-num text-[11px] font-bold text-slate-600 dark:text-slate-400">
                      Keterangan
                    </span>
                    <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                      {currentPreset.k}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 rounded-lg bg-white p-4 text-center dark:bg-slate-900">
                <p className="text-xs text-slate-500 dark:text-slate-400">Kalimat Utuh:</p>
                <p className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white">
                  {!isPassive
                    ? `${currentPreset.s} ${currentPreset.pAktif} ${currentPreset.o}${showKeterangan ? ` ${currentPreset.k}` : ''}.`
                    : `${currentPreset.o.charAt(0).toUpperCase() + currentPreset.o.slice(1)} ${currentPreset.pPasif} oleh ${currentPreset.s}${showKeterangan ? ` ${currentPreset.k}` : ''}.`}
                </p>
              </div>
            </div>
          </div>

          {/* Control Deck */}
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Panel Kontrol Lab Kalimat
            </h2>

            <div>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                1. Pilih Kalimat Contoh (Sumber Basindo)
              </p>
              <div className="mt-2 space-y-1.5">
                {SPOK_PRESETS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPresetIdx(idx);
                      onSaveGameScore('spokBuilder', 100);
                    }}
                    className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                      idx === presetIdx
                        ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {p.s} {p.pAktif} {p.o}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                2. Sakelar Transformasi Aktif ↔ Pasif
              </p>
              <button
                type="button"
                onClick={() => setIsPassive((v) => !v)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
              >
                <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isPassive ? 'Ubah ke Kalimat Aktif (me-)' : 'Ubah ke Kalimat Pasif (di-)'}
                </span>
              </button>
            </div>

            <label className="flex cursor-pointer items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Tampilkan Keterangan (K)
              </span>
              <input
                type="checkbox"
                checked={showKeterangan}
                onChange={() => setShowKeterangan((v) => !v)}
                className="h-4 w-4 accent-sky-600"
              />
            </label>
          </div>
        </section>
      )}

      {/* LAB 2: DETEKTOR KAPITAL & TANDA BACA */}
      {activeTool === 'kapital_lab' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                Lab Ejaan · Bab 1 (IKTP 1.2.1)
              </span>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Klik Kata yang Harus Diawali Huruf Kapital & Pilih Tanda Baca Akhir
              </h2>
            </div>
            <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
              Tantangan {capIdx + 1} / {KAPITAL_CHALLENGES.length}
            </span>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex flex-wrap items-center gap-2.5">
              {currentCap.words.map((word, wIdx) => {
                const isCapitalized = selectedWordIndices.includes(wIdx);
                const formatted = isCapitalized
                  ? word.charAt(0).toUpperCase() + word.slice(1)
                  : word;
                return (
                  <button
                    key={wIdx}
                    type="button"
                    onClick={() => toggleWordCapital(wIdx)}
                    className={`rounded-lg border px-3.5 py-2 text-base font-semibold transition-colors ${
                      isCapitalized
                        ? 'border-sky-600 bg-sky-700 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                        : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {formatted}
                  </button>
                );
              })}

              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-900">
                {['.', '?', '!'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setCapFeedback(null);
                      setSelectedPunct(p);
                    }}
                    className={`h-9 w-9 rounded-md font-mono-num text-base font-bold ${
                      selectedPunct === p
                        ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-700 dark:text-sky-300'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={checkCapitalChallenge}
                className="rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
              >
                Periksa Ejaan Kalimat
              </button>
              <button
                type="button"
                onClick={() => {
                  setCapIdx((i) => (i + 1) % KAPITAL_CHALLENGES.length);
                  setSelectedWordIndices([]);
                  setSelectedPunct('.');
                  setCapFeedback(null);
                }}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Kalimat Berikutnya
              </button>
            </div>

            {capFeedback && (
              <div
                className={`mt-4 flex items-start gap-2 rounded-lg p-3 text-xs ${
                  capFeedback.ok
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                }`}
              >
                {capFeedback.ok ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{capFeedback.msg}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FLOWCHART INTERAKTIF */}
      {activeTool === 'flowchart' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {currentFlow.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Klik setiap kotak langkah pada flowchart untuk melihat penjelasan dan uji pemahaman.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {FLOWCHARTS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFlowId(f.id);
                    setFlowStepIdx(0);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                    f.id === flowId
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {f.id === 'telepon'
                    ? 'Menelepon Sopan'
                    : f.id === 'internet'
                    ? 'Info Internet Aman'
                    : 'Berpendapat'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Flowchart Nodes */}
            <div className="space-y-3 lg:col-span-7">
              {currentFlow.steps.map((step, idx) => {
                const active = idx === flowStepIdx;
                return (
                  <div key={idx} className="space-y-2">
                    <button
                      type="button"
                      onClick={() => setFlowStepIdx(idx)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors ${
                        active
                          ? 'border-sky-600 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/40'
                          : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                      }`}
                    >
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {step.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {step.detail}
                      </p>
                    </button>
                    {idx < currentFlow.steps.length - 1 && (
                      <div className="flex justify-center text-slate-400" aria-hidden="true">
                        ↓
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Step Detail Card */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-800/40">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                Uji Langkah Terpilih
              </p>
              <h3 className="font-display mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {currentFlow.steps[flowStepIdx].title}
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                {currentFlow.steps[flowStepIdx].detail}
              </p>
              <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  Pertanyaan Cek: {currentFlow.steps[flowStepIdx].checkQuestion}
                </p>
                <p className="mt-1.5 text-xs text-emerald-700 dark:text-emerald-400">
                  Jawaban: {currentFlow.steps[flowStepIdx].checkAnswer}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* GAME EDUKASI: SORTIR BENDA */}
      {activeTool === 'game_benda' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                Game Edukasi · Bab 1 (IKTP 1.1.1)
              </span>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Kelompokkan Benda ke Ruangan yang Tepat!
              </h2>
            </div>
            <div className="font-mono-num text-xs text-slate-600 dark:text-slate-300">
              Skor: {Math.round(gameScore)} / 100 · Rekor Terbaik:{' '}
              {progress.gameBestScores.bendaSorter}
            </div>
          </div>

          {!gameFinished ? (
            <div className="mt-6 space-y-5">
              <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-800/40">
                <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  Benda {gameIndex + 1} dari {BENDA_ITEMS.length}
                </p>
                <BendaSvgIllustration
                  itemName={BENDA_ITEMS[gameIndex].name}
                  className="mt-3 h-24 w-24"
                />
                <p className="font-display mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                  {BENDA_ITEMS[gameIndex].name}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {['Kamar', 'Dapur', 'Kamar Mandi', 'Halaman', 'Sekolah'].map((room) => (
                  <button
                    key={room}
                    type="button"
                    onClick={() => handleChooseRoom(room)}
                    className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-600 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    {room}
                  </button>
                ))}
              </div>

              {gameFeedback && (
                <p className="text-center text-xs font-medium text-sky-700 dark:text-sky-400">
                  {gameFeedback}
                </p>
              )}
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/30">
              <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Permainan Selesai! Skor Kamu: {Math.round(gameScore)} / 100
              </p>
              <button
                type="button"
                onClick={resetBendaGame}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Main Lagi</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* VIDEO PEMBELAJARAN INTERAKTIF BAB 1-4 */}
      {activeTool === 'video_player' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Pemutar Presentasi Video Pembelajaran Offline (Bab 1–4)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Berjalan tanpa server video eksternal; mendukung pemutaran slide otomatis dan narasi suara Bahasa Indonesia.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              {VIDEO_LESSONS.map((v) => (
                <button
                  key={v.bab}
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setIsPlaying(false);
                    setVideoBab(v.bab);
                    setSlideIdx(0);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    v.bab === videoBab
                      ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-700 dark:text-sky-300'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Bab {v.bab}
                </button>
              ))}
            </div>
          </div>

          {/* Player Viewport */}
          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-white">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3 text-xs text-slate-300">
              <span>{currentVideo.title}</span>
              <span className="font-mono-num">
                Slide {slideIdx + 1} / {currentVideo.slides.length}
              </span>
            </div>

            <div className="grid min-h-[260px] grid-cols-1 items-center gap-6 p-6 sm:p-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h3 className="font-display text-2xl font-bold text-sky-300">
                  {currentSlide.heading}
                </h3>
                <p className="max-w-3xl text-base leading-relaxed text-slate-100">
                  {currentSlide.body}
                </p>
                <div className="rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 text-xs font-medium text-emerald-300">
                  Inti Ringkas: {currentSlide.highlight}
                </div>
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-700 lg:col-span-5">
                <ResilientIllustration
                  src={getBabImage(videoBab)}
                  alt={`Ilustrasi ${currentVideo.title}`}
                  fallbackTitle={currentVideo.title}
                />
              </div>
            </div>

            {/* Player Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-950 px-5 py-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                  disabled={slideIdx === 0}
                  aria-label="Slide sebelumnya"
                  className="rounded-md p-2 text-slate-300 hover:bg-slate-800 disabled:opacity-40"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextPlay = !isPlaying;
                    setIsPlaying(nextPlay);
                    if (nextPlay) {
                      playSlideNarration();
                    } else {
                      stopSpeaking();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-bold text-slate-950 hover:bg-sky-400"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isPlaying ? 'Jeda' : 'Putar Presentasi'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (slideIdx < currentVideo.slides.length - 1) {
                      setSlideIdx((i) => i + 1);
                    } else {
                      onMarkVideoWatched(videoBab);
                    }
                  }}
                  aria-label="Slide berikutnya"
                  className="rounded-md p-2 text-slate-300 hover:bg-slate-800"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              {isSpeechSupported() && (
                <button
                  type="button"
                  onClick={playSlideNarration}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                >
                  <Volume2 className="h-3.5 w-3.5 text-sky-400" />
                  <span>Bacakan Slide Ini</span>
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
