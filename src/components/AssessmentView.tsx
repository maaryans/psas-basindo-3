import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Flag,
  Lightbulb,
  Play,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ALL_IKTP } from '../data/curriculum';
import { UAS_CONFIG, UAS_QUESTIONS } from '../data/questions';
import { QuizAttemptRecord, UASQuestion } from '../types/mpi';
import { isSpeechSupported, speakIndonesian } from '../utils/speech';
import {
  QuestionSceneSticker,
  QuestionTypeBadgeIcon,
  ResilientIllustration,
  STORY_IMAGES,
} from './IllustratedVisuals';

interface AssessmentViewProps {
  onRecordAttempt: (attempt: QuizAttemptRecord) => void;
  onOpenRemedialUnit: (iktpId: string) => void;
}

type SessionPhase = 'lobby' | 'active' | 'result';
type AssessmentMode = 'latihan' | 'evaluasi';

function isQuestionCorrect(
  q: UASQuestion,
  userAnswer: string | number | boolean | undefined
): boolean {
  if (userAnswer === undefined || userAnswer === '') return false;
  if (q.type === 'pilihan_ganda') {
    return userAnswer === q.correctOptionIndex;
  }
  if (q.type === 'benar_salah') {
    return userAnswer === q.correctBoolean;
  }
  if (q.type === 'menjodohkan') {
    return userAnswer === q.correctMatchAnswer;
  }
  if (q.type === 'isian_singkat') {
    const normalized = String(userAnswer)
      .trim()
      .toLowerCase()
      .replace(/[.!?]+$/g, '')
      .replace(/\s+/g, ' ');
    return (q.acceptedAnswers || []).some((ans) => ans.toLowerCase() === normalized);
  }
  return false;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const AssessmentView: React.FC<AssessmentViewProps> = ({
  onRecordAttempt,
  onOpenRemedialUnit,
}) => {
  const [phase, setPhase] = useState<SessionPhase>('lobby');
  const [mode, setMode] = useState<AssessmentMode>('latihan');
  const [babFilter, setBabFilter] = useState<number | 'all'>('all');

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | number | boolean>>({});
  const [checkedLatihan, setCheckedLatihan] = useState<Record<number, boolean>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [consecutiveWrong, setConsecutiveWrong] = useState(0);

  const [remainingSeconds, setRemainingSeconds] = useState(UAS_CONFIG.durationSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [lastResult, setLastResult] = useState<QuizAttemptRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  const activeQuestions = useMemo(() => {
    if (mode === 'evaluasi' || babFilter === 'all') return UAS_QUESTIONS;
    return UAS_QUESTIONS.filter((q) => q.babNumber === babFilter);
  }, [mode, babFilter]);

  const currentQuestion = activeQuestions[currentIdx] || activeQuestions[0];

  useEffect(() => {
    if (phase !== 'active') return;
    const timer = setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      if (mode === 'evaluasi') {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, mode]);

  // Auto-submit when timer hits 0 in evaluation mode
  useEffect(() => {
    if (phase === 'active' && mode === 'evaluasi' && remainingSeconds === 0) {
      finishSession();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSeconds, phase, mode]);

  const startSession = (chosenMode: AssessmentMode) => {
    setMode(chosenMode);
    if (chosenMode === 'evaluasi') {
      setBabFilter('all');
    }
    setCurrentIdx(0);
    setAnswers({});
    setCheckedLatihan({});
    setFlagged({});
    setConsecutiveWrong(0);
    setRemainingSeconds(UAS_CONFIG.durationSeconds);
    setElapsedSeconds(0);
    setLastResult(null);
    setReviewFilter('all');
    setPhase('active');
  };

  const handleSetAnswer = (qNum: number, val: string | number | boolean) => {
    setAnswers((prev) => ({ ...prev, [qNum]: val }));
  };

  const handleCheckLatihanQuestion = (q: UASQuestion) => {
    const val = answers[q.number];
    if (val === undefined || val === '') return;
    setCheckedLatihan((prev) => ({ ...prev, [q.number]: true }));
    if (isQuestionCorrect(q, val)) {
      setConsecutiveWrong(0);
    } else {
      setConsecutiveWrong((c) => c + 1);
    }
  };

  const finishSession = () => {
    let rawScore = 0;
    const perIktpCorrect: Record<string, { correct: number; total: number }> = {};

    activeQuestions.forEach((q) => {
      if (!perIktpCorrect[q.iktpId]) {
        perIktpCorrect[q.iktpId] = { correct: 0, total: 0 };
      }
      perIktpCorrect[q.iktpId].total += 1;
      if (isQuestionCorrect(q, answers[q.number])) {
        rawScore += q.scoreWeight;
        perIktpCorrect[q.iktpId].correct += 1;
      }
    });

    const maxScore = activeQuestions.reduce((acc, q) => acc + q.scoreWeight, 0);
    const normalizedScore = maxScore > 0 ? Math.round((rawScore / maxScore) * 100) : 0;

    const record: QuizAttemptRecord = {
      id: `att-${Date.now()}`,
      mode,
      timestamp: new Date().toISOString(),
      rawScore,
      maxScore,
      normalizedScore,
      durationSeconds: elapsedSeconds,
      perIktpCorrect,
      answersSnapshot: answers,
    };

    setLastResult(record);
    onRecordAttempt(record);
    setPhase('result');
  };

  if (phase === 'lobby') {
    return (
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Asesmen Sumatif Akhir Semester</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">48 Soal Terpetakan ke 16 IKTP</span>
            <span aria-hidden="true">·</span>
            <span>Skala Nilai 0–100</span>
          </div>

          <h1 className="font-display mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Latihan Adaptif & Evaluasi UAS Bahasa Indonesia Kelas 3
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Seluruh 48 soal terdiri atas 16 Pilihan Ganda, 12 Benar/Salah, 12 Menjodohkan, dan 8 Isian Singkat.{' '}
            {UAS_CONFIG.scoringRule}
          </p>

          {/* Distribusi Final 48 Soal */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <QuestionTypeBadgeIcon type="pilihan_ganda" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Pilihan Ganda</p>
                <p className="font-mono-num mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                  16 Soal
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <QuestionTypeBadgeIcon type="benar_salah" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Benar / Salah</p>
                <p className="font-mono-num mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                  12 Soal
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <QuestionTypeBadgeIcon type="menjodohkan" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Menjodohkan</p>
                <p className="font-mono-num mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                  12 Soal
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <QuestionTypeBadgeIcon type="isian_singkat" />
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Isian Singkat</p>
                <p className="font-mono-num mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                  8 Soal
                </p>
              </div>
            </div>
          </div>

          {/* Pilihan Mode Pengerjaan */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Mode Latihan Adaptif
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Cek jawaban langsung di setiap soal dengan pembahasan benar/salah, petunjuk otomatis bila keliru berturut-turut, dan bisa difilter per Bab.
                </p>

                <div className="mt-4">
                  <label
                    htmlFor="bab-practice-filter"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Pilih Cakupan Latihan:
                  </label>
                  <select
                    id="bab-practice-filter"
                    value={babFilter}
                    onChange={(e) =>
                      setBabFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="all">Semua Bab (48 Soal Lengkap)</option>
                    <option value="1">Bab 1: Ayo, Main! (15 Soal)</option>
                    <option value="2">Bab 2: Kawan Seiring (12 Soal)</option>
                    <option value="3">Bab 3: Pengobar Semangat (11 Soal)</option>
                    <option value="4">Bab 4: Senyum di Sekitarku (10 Soal)</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => startSession('latihan')}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-sky-700 bg-white px-4 py-2.5 text-sm font-semibold text-sky-700 hover:bg-sky-50 dark:border-sky-500 dark:bg-slate-900 dark:text-sky-400 dark:hover:bg-slate-800"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>Mulai Mode Latihan</span>
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-sky-200 bg-sky-50/50 p-5 dark:border-sky-900 dark:bg-sky-950/20">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Mode Evaluasi UAS (55 Menit)
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Simulasi ulangan resmi: seluruh 48 soal dikerjakan dengan pengatur waktu mundur 55 menit. Pembahasan lengkap dan analisis IKTP tampil setelah dikumpulkan.
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-300">
                  <li>Timer otomatis 55:00 menit</li>
                  <li>Navigasi 48 nomor soal + penanda Ragu-ragu</li>
                  <li>Pengumpulan otomatis jika waktu habis</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => startSession('evaluasi')}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>Mulai Evaluasi 48 Soal (55 Menit)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'result' && lastResult) {
    const passed = lastResult.normalizedScore >= UAS_CONFIG.kktpMinimum;
    const weakIktps = Object.entries(lastResult.perIktpCorrect)
      .filter(([, stat]) => stat.correct / stat.total < 0.75)
      .map(([iktpId]) => iktpId);

    const reviewList =
      reviewFilter === 'wrong'
        ? activeQuestions.filter(
            (q) => !isQuestionCorrect(q, lastResult.answersSnapshot[q.number])
          )
        : activeQuestions;

    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* Result Summary Banner */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="hidden h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 sm:block dark:border-slate-700">
                <ResilientIllustration
                  src={STORY_IMAGES.trophy}
                  alt="Ilustrasi piala prestasi dan buku belajar"
                  fallbackTitle="Prestasi Belajar"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Hasil {lastResult.mode === 'evaluasi' ? 'Evaluasi UAS (55 Menit)' : 'Mode Latihan'} · Durasi{' '}
                  {formatTimer(lastResult.durationSeconds)}
                </p>
                <h1 className="font-display mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                  {passed
                    ? 'Selamat! Kamu Mencapai Kriteria Ketuntasan'
                    : 'Terus Semangat! Mari Perkuat Materi yang Belum Tuntas'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">Nilai Akhir (Skala 100)</p>
                <p
                  className={`font-mono-num text-4xl font-extrabold ${
                    passed
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {lastResult.normalizedScore}
                </p>
                <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  Skor Mentah: {lastResult.rawScore} / {lastResult.maxScore}
                </p>
              </div>
            </div>
          </div>

          {/* Remedial IKTP Linker */}
          {weakIktps.length > 0 && (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900 dark:bg-amber-950/25">
              <p className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Rekomendasi Remedial Tertaut IKTP (Skor &lt; 75%):
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {weakIktps.map((id) => {
                  const iktp = ALL_IKTP.find((i) => i.id === id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onOpenRemedialUnit(id)}
                      className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200"
                    >
                      Buka Remedial IKTP {id}: {iktp?.tpTitle}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setPhase('lobby')}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Kembali ke Pilihan Mode</span>
            </button>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  reviewFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Semua Pembahasan ({activeQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  reviewFilter === 'wrong'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Hanya yang Salah (
                {
                  activeQuestions.filter(
                    (q) => !isQuestionCorrect(q, lastResult.answersSnapshot[q.number])
                  ).length
                }
                )
              </button>
            </div>
          </div>
        </section>

        {/* Detailed Question-by-Question Review */}
        <section className="space-y-4">
          {reviewList.map((q) => {
            const userAns = lastResult.answersSnapshot[q.number];
            const ok = isQuestionCorrect(q, userAns);
            let userDisplay = 'Belum dijawab';
            if (userAns !== undefined && userAns !== '') {
              if (q.type === 'pilihan_ganda' && typeof userAns === 'number') {
                userDisplay = `${String.fromCharCode(65 + userAns)}. ${q.options?.[userAns]}`;
              } else if (q.type === 'benar_salah') {
                userDisplay = userAns ? 'Benar' : 'Salah';
              } else {
                userDisplay = String(userAns);
              }
            }

            return (
              <article
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
                    <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                      Soal #{q.number}
                    </span>
                    <span>·</span>
                    <span className="font-mono-num">IKTP {q.iktpId}</span>
                    <span>·</span>
                    <span>
                      {q.cognitive} · {q.difficulty}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      ok
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {ok ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Benar (+1)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        <span>Salah (0)</span>
                      </>
                    )}
                  </span>
                </div>

                {q.stimulus && (
                  <p className="mt-2 whitespace-pre-line rounded-lg bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    {q.stimulus}
                  </p>
                )}
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                  {q.prompt}
                </p>

                <div className="mt-2.5 grid gap-2 text-xs sm:grid-cols-2">
                  <p className="text-slate-600 dark:text-slate-300">
                    <strong>Jawabanmu:</strong> {userDisplay}
                  </p>
                  <p className="text-emerald-700 dark:text-emerald-400">
                    <strong>Kunci Jawaban:</strong> {q.displayAnswer}
                  </p>
                </div>

                <div
                  className={`mt-3 rounded-lg p-3 text-xs ${
                    ok
                      ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : 'bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                  }`}
                >
                  <strong>Pembahasan: </strong>
                  {ok ? q.explanationCorrect : q.explanationWrong}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  // ACTIVE SESSION UI
  const userAns = answers[currentQuestion.number];
  const isCheckedInLatihan =
    mode === 'latihan' && Boolean(checkedLatihan[currentQuestion.number]);
  const isLatihanCorrect = isQuestionCorrect(currentQuestion, userAns);
  const answeredTotal = activeQuestions.filter(
    (q) => answers[q.number] !== undefined && answers[q.number] !== ''
  ).length;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
      {/* Main Question Card */}
      <main className="space-y-5 lg:col-span-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          {/* Top Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono-num font-bold text-slate-900 dark:text-white">
                Soal {currentIdx + 1} / {activeQuestions.length} (No. {currentQuestion.number})
              </span>
              <span>·</span>
              <span className="font-mono-num">IKTP {currentQuestion.iktpId}</span>
              <span>·</span>
              <span>
                {currentQuestion.cognitive} · {currentQuestion.difficulty}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isSpeechSupported() && (
                <button
                  type="button"
                  onClick={() =>
                    speakIndonesian(
                      `${currentQuestion.stimulus || ''} ${currentQuestion.prompt}`
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  <Volume2 className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" />
                  <span>Bacakan</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({
                    ...prev,
                    [currentQuestion.number]: !prev[currentQuestion.number],
                  }))
                }
                className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium ${
                  flagged[currentQuestion.number]
                    ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>Ragu-ragu</span>
              </button>
            </div>
          </div>

          {/* Adaptive Support Banner in Practice Mode */}
          {mode === 'latihan' && consecutiveWrong >= 2 && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <Lightbulb className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <strong>Bantuan Adaptif:</strong> Kamu keliru pada beberapa soal terakhir. Gunakan petunjuk ini sebelum menjawab:{' '}
                <em>{currentQuestion.hint}</em>
              </div>
            </div>
          )}

          {/* Match Group Title */}
          {currentQuestion.matchGroupTitle && (
            <p className="mt-4 text-xs font-semibold text-sky-700 dark:text-sky-400">
              {currentQuestion.matchGroupTitle}
            </p>
          )}

          {/* Stimulus */}
          {currentQuestion.stimulus && (
            <div className="mt-4 whitespace-pre-line rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
              {currentQuestion.stimulus}
            </div>
          )}

          {/* Visual Scene Aid for Grade 3 */}
          <div className="mt-3">
            <QuestionSceneSticker
              iktpId={currentQuestion.iktpId}
              number={currentQuestion.number}
            />
          </div>

          {/* Question Prompt */}
          <h2 className="font-display mt-4 flex items-start gap-2.5 text-lg font-bold text-slate-900 dark:text-white">
            <span className="mt-1 shrink-0">
              <QuestionTypeBadgeIcon type={currentQuestion.type} />
            </span>
            <span>{currentQuestion.prompt}</span>
          </h2>

          {/* Answer Controls by Type */}
          <div className="mt-5">
            {currentQuestion.type === 'pilihan_ganda' && currentQuestion.options && (
              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const selected = userAns === idx;
                  const disabled = isCheckedInLatihan;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleSetAnswer(currentQuestion.number, idx)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                        selected
                          ? 'border-sky-600 bg-sky-50 font-semibold text-sky-950 dark:border-sky-400 dark:bg-sky-950/50 dark:text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span className="font-mono-num inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current text-xs font-bold">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentQuestion.type === 'benar_salah' && (
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Benar', value: true },
                  { label: 'Salah', value: false },
                ].map((choice) => {
                  const selected = userAns === choice.value;
                  return (
                    <button
                      key={choice.label}
                      type="button"
                      disabled={isCheckedInLatihan}
                      onClick={() => handleSetAnswer(currentQuestion.number, choice.value)}
                      className={`rounded-xl border px-4 py-4 text-center text-sm font-bold transition-colors ${
                        selected
                          ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/50 dark:text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
            )}

            {currentQuestion.type === 'menjodohkan' && currentQuestion.matchOptions && (
              <div className="space-y-2.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pilih pasangan jawaban yang paling sesuai dengan pernyataan di atas:
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {currentQuestion.matchOptions.map((opt) => {
                    const selected = userAns === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isCheckedInLatihan}
                        onClick={() => handleSetAnswer(currentQuestion.number, opt)}
                        className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                          selected
                            ? 'border-sky-600 bg-sky-50 font-semibold text-sky-950 dark:border-sky-400 dark:bg-sky-950/50 dark:text-white'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {currentQuestion.type === 'isian_singkat' && (
              <div>
                <label
                  htmlFor="isian-input"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-300"
                >
                  Ketik jawaban singkatmu di bawah ini:
                </label>
                <input
                  id="isian-input"
                  type="text"
                  disabled={isCheckedInLatihan}
                  value={typeof userAns === 'string' ? userAns : ''}
                  onChange={(e) => handleSetAnswer(currentQuestion.number, e.target.value)}
                  placeholder="Tulis jawabanmu di sini..."
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            )}
          </div>

          {/* Latihan Check & Explanation */}
          {mode === 'latihan' && (
            <div className="mt-5 space-y-3">
              {!isCheckedInLatihan ? (
                <button
                  type="button"
                  disabled={userAns === undefined || userAns === ''}
                  onClick={() => handleCheckLatihanQuestion(currentQuestion)}
                  className="rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-40 dark:bg-sky-500 dark:text-slate-950"
                >
                  Periksa Jawaban Ini
                </button>
              ) : (
                <div
                  className={`rounded-xl border p-4 text-xs ${
                    isLatihanCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                  }`}
                >
                  <p className="font-bold">
                    {isLatihanCorrect
                      ? 'Benar!'
                      : `Belum Tepat · Kunci Jawaban: ${currentQuestion.displayAnswer}`}
                  </p>
                  <p className="mt-1">
                    {isLatihanCorrect
                      ? currentQuestion.explanationCorrect
                      : currentQuestion.explanationWrong}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Sebelumnya
            </button>

            {currentIdx < activeQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
              >
                Soal Berikutnya
              </button>
            ) : (
              <button
                type="button"
                onClick={finishSession}
                className="rounded-lg bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950"
              >
                Selesai & Kumpulkan
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Sidebar Navigator & Timer */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {mode === 'evaluasi' ? 'Sisa Waktu UAS' : 'Waktu Latihan'}
            </span>
            <span
              className={`font-mono-num text-lg font-bold ${
                mode === 'evaluasi' && remainingSeconds < 300
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {mode === 'evaluasi'
                ? formatTimer(remainingSeconds)
                : formatTimer(elapsedSeconds)}
            </span>
          </div>

          <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
            Terjawab:{' '}
            <strong className="font-mono-num text-slate-900 dark:text-white">
              {answeredTotal} / {activeQuestions.length}
            </strong>
          </p>

          <div className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-6">
            {activeQuestions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isAnswered =
                answers[q.number] !== undefined && answers[q.number] !== '';
              const isFlag = flagged[q.number];
              return (
                <button
                  key={q.number}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`Buka soal nomor ${q.number}`}
                  className={`font-mono-num h-8 rounded-md text-xs font-bold transition-colors ${
                    isCurrent
                      ? 'ring-2 ring-sky-600 bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950'
                      : isFlag
                      ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200'
                      : isAnswered
                      ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span>Biru: Aktif</span>
            <span>·</span>
            <span>Hijau: Terjawab</span>
            <span>·</span>
            <span>Kuning: Ragu</span>
          </div>

          <button
            type="button"
            onClick={finishSession}
            className="mt-5 w-full rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950"
          >
            Selesai & Lihat Nilai
          </button>

          {answeredTotal < activeQuestions.length && (
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Masih ada soal yang belum diisi.</span>
            </p>
          )}
        </div>
      </aside>
    </div>
  );
};
