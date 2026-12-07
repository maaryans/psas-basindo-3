import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileSpreadsheet,
  Gamepad2,
  Image as ImageIcon,
  Info,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  ALL_IKTP,
  CURRICULUM_CHAPTERS,
  SCHOOL_IDENTITY,
  SOURCE_TRANSPARENCY,
} from '../data/curriculum';
import { StudentProgressState, TabKey } from '../types/mpi';
import {
  BabIcon,
  getBabImage,
  ResilientIllustration,
  STORY_IMAGES,
} from './IllustratedVisuals';

interface HomeAndCurriculumViewProps {
  progress: StudentProgressState;
  onNavigateTab: (tab: TabKey) => void;
  onOpenUnit: (iktpId: string) => void;
  onUpdateLogo: (dataUrl: string | null) => void;
}

export const HomeAndCurriculumView: React.FC<HomeAndCurriculumViewProps> = ({
  progress,
  onNavigateTab,
  onOpenUnit,
  onUpdateLogo,
}) => {
  const [selectedBabFilter, setSelectedBabFilter] = useState<number | 'all'>('all');
  const [showSourceModal, setShowSourceModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const filteredRows =
    selectedBabFilter === 'all'
      ? CURRICULUM_CHAPTERS.flatMap((c) =>
          c.subbabs.map((s) => ({ bab: c, iktp: s }))
        )
      : CURRICULUM_CHAPTERS.filter((c) => c.number === selectedBabFilter).flatMap((c) =>
          c.subbabs.map((s) => ({ bab: c, iktp: s }))
        );

  const latestAttempt = progress.attempts[0];

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="aspect-[16/8] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
            <ResilientIllustration
              src={STORY_IMAGES.hero}
              alt="Siswa kelas 3 SD membaca buku cerita dan bermain gembira di halaman sekolah"
              fallbackTitle="Selamat Belajar Kelas 3 SD Negeri Pagebarang 01"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
            <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{SCHOOL_IDENTITY.mataPelajaran}</span>
              <span aria-hidden="true">·</span>
              <span>{SCHOOL_IDENTITY.faseJenjang}</span>
              <span aria-hidden="true">·</span>
              <span>{SCHOOL_IDENTITY.kelas}</span>
              <span aria-hidden="true">·</span>
              <span>Tahun Ajaran {SCHOOL_IDENTITY.tahunAjaran}</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white" style={{ textWrap: 'balance' }}>
              Persiapan Ulangan Akhir Semester Bahasa Indonesia Kelas 3
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Media pembelajaran interaktif untuk siswa{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                {SCHOOL_IDENTITY.satuanPendidikan}
              </strong>{' '}
              bersama{' '}
              <strong className="font-semibold text-slate-900 dark:text-white">
                {SCHOOL_IDENTITY.guru}
              </strong>
              . Pelajari Bab 1 sampai Bab 4 secara bertahap melalui alur{' '}
              <em>Memahami, Mengaplikasi, dan Merefleksi</em> sebelum mencoba 48 soal latihan dan evaluasi.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigateTab('materi')}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Mulai Belajar Bab 1–4</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('lab')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Gamepad2 className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              <span>Buka Lab & Game</span>
            </button>
            <button
              type="button"
              onClick={() => setShowSourceModal((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-white"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Info Sumber & Model Belajar</span>
            </button>
          </div>
          </div>
        </div>

        {/* School Identity & Logo Placeholder Card */}
        <aside className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
              {progress.customLogoDataUrl ? (
                <img
                  src={progress.customLogoDataUrl}
                  alt="Logo SD Negeri Pagebarang 01"
                  className="h-full w-full object-contain p-1"
                />
              ) : (
                <svg
                  viewBox="0 0 64 64"
                  className="h-14 w-14 text-sky-700 dark:text-sky-400"
                  aria-label="Placeholder Logo Sekolah"
                >
                  <path
                    d="M32 6L54 14V31C54 44.5 44.6 54.4 32 58C19.4 54.4 10 44.5 10 31V14L32 6Z"
                    fill="currentColor"
                    fillOpacity="0.12"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M21 26H43M21 34H37M24 20L32 16L40 20"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <text
                    x="32"
                    y="47"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill="currentColor"
                  >
                    SDN P01
                  </text>
                </svg>
              )}
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Identitas Satuan Pendidikan
              </p>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {SCHOOL_IDENTITY.satuanPendidikan}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Pengampu: {SCHOOL_IDENTITY.guru}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ganti Logo Sekolah</span>
                </button>
                {progress.customLogoDataUrl && (
                  <button
                    type="button"
                    onClick={() => onUpdateLogo(null)}
                    className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Learning Flow Summary */}
          <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Alur Belajar Mandiri (Deep Learning)
            </p>
            <ol className="mt-3 grid grid-cols-3 gap-3 text-xs">
              <li className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
                <span className="font-mono-num block font-semibold text-sky-700 dark:text-sky-400">
                  01. Memahami
                </span>
                <span className="mt-1 block text-slate-600 dark:text-slate-300">
                  Konsep inti, contoh sumber, & miskonsepsi.
                </span>
              </li>
              <li className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
                <span className="font-mono-num block font-semibold text-sky-700 dark:text-sky-400">
                  02. Mengaplikasi
                </span>
                <span className="mt-1 block text-slate-600 dark:text-slate-300">
                  Lab virtual, game edukasi, & kuis adaptif.
                </span>
              </li>
              <li className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/70">
                <span className="font-mono-num block font-semibold text-sky-700 dark:text-sky-400">
                  03. Merefleksi
                </span>
                <span className="mt-1 block text-slate-600 dark:text-slate-300">
                  Refleksi diri, remedial, & evaluasi UAS.
                </span>
              </li>
            </ol>
          </div>
        </aside>
      </section>

      {/* Optional Source & Pedagogical Transparency Drawer */}
      {showSourceModal && (
        <section className="rounded-2xl border border-sky-200 bg-sky-50/60 p-6 dark:border-sky-900 dark:bg-sky-950/30">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Transparansi Sumber, Asumsi Kurikulum & Model Pedagogis
            </h2>
            <button
              type="button"
              onClick={() => setShowSourceModal(false)}
              className="text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
            >
              Tutup
            </button>
          </div>
          <div className="mt-4 grid gap-6 md:grid-cols-2 text-sm text-slate-700 dark:text-slate-300">
            <div className="space-y-2">
              <p className="font-semibold text-slate-900 dark:text-white">
                Model Pembelajaran yang Dipilih
              </p>
              <p>{SCHOOL_IDENTITY.modelPedagogis}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Alasan: {SCHOOL_IDENTITY.alasanModel}
              </p>
              <p className="pt-2 font-semibold text-slate-900 dark:text-white">
                Dokumen Utama: {SOURCE_TRANSPARENCY.dokumenUtama}
              </p>
              <ul className="list-disc space-y-1 pl-5 text-xs">
                {SOURCE_TRANSPARENCY.halamanTercakup.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-slate-900 dark:text-white">
                Catatan Kekosongan Sumber & Asumsi Transparan
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-xs">
                {SOURCE_TRANSPARENCY.catatanKekosongan.map((c) => (
                  <li key={c}>{c}</li>
                ))}
                <li>
                  Rumusan TP dan IKTP pada prompt awal bertanda "[belum diisi]", sehingga telah diturunkan secara konsisten dari Rumusan CP setiap Bab dan isi butir soal pada 18 halaman sumber lampiran.
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 4 KPI Strip Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Struktur Kurikulum</p>
            <p className="font-mono-num mt-0.5 text-xl font-bold text-slate-900 dark:text-white">
              4 Bab · 16 IKTP
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Unit Diselesaikan</p>
            <p className="font-mono-num mt-0.5 text-xl font-bold text-emerald-700 dark:text-emerald-400">
              {progress.completedUnits.length} / {ALL_IKTP.length}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
            <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Bank Soal UAS</p>
            <p className="font-mono-num mt-0.5 text-xl font-bold text-slate-900 dark:text-white">
              48 Soal · 55 Menit
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Nilai Evaluasi Terakhir</p>
            <p className="font-mono-num mt-0.5 text-xl font-bold text-sky-700 dark:text-sky-400">
              {latestAttempt ? `${latestAttempt.normalizedScore} / 100` : 'Belum ada'}
            </p>
          </div>
        </div>
      </section>

      {/* Peta 4 Bab / CP */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Peta Pembelajaran 4 Bab (CP – TP – IKTP)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Pilih subbab mana saja untuk langsung membuka materi, aktivitas interaktif, dan latihan unit.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('evaluasi')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Langsung ke Evaluasi 48 Soal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CURRICULUM_CHAPTERS.map((bab) => {
            const doneInBab = bab.subbabs.filter((s) =>
              progress.completedUnits.includes(s.id)
            ).length;
            return (
              <article
                key={bab.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
                    <ResilientIllustration
                      src={getBabImage(bab.number)}
                      alt={`Ilustrasi cerita Bab ${bab.number}: ${bab.title}`}
                      fallbackTitle={`Bab ${bab.number}: ${bab.title}`}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-sky-700 dark:text-sky-400">
                        <BabIcon babNumber={bab.number} className="h-4 w-4" />
                        <span>{bab.cpLabel}</span>
                      </span>
                      <span className="font-mono-num">
                        {doneInBab}/{bab.subbabs.length} Tuntas
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-xl font-bold text-slate-900 dark:text-white">
                      Bab {bab.number}: {bab.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {bab.summary}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {bab.subbabs.map((sub) => {
                      const isDone = progress.completedUnits.includes(sub.id);
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => onOpenUnit(sub.id)}
                          className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/80"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                isDone
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-slate-300 dark:text-slate-600'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                              Subbab {sub.subbabNumber}: {sub.tpTitle}
                            </span>
                          </div>
                          <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400 shrink-0">
                            IKTP {sub.id}
                          </span>
                        </button>
                      );
                    })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Matriks Keterlacakan Instruksional Wajib (16 IKTP) */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <FileSpreadsheet className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
              <span>Penyelarasan Konstruktif (Constructive Alignment)</span>
            </div>
            <h2 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white">
              Matriks Keterlacakan CP – TP – IKTP – Aktivitas – Soal UAS
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setSelectedBabFilter('all')}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  selectedBabFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Semua Bab
              </button>
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setSelectedBabFilter(num)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    selectedBabFilter === num
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Bab {num}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cetak Matriks</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                <th className="p-3 font-semibold">IKTP & Bab/TP Induk</th>
                <th className="p-3 font-semibold">Rumusan IKTP & Sumber</th>
                <th className="p-3 font-semibold">Materi Inti & Prasyarat</th>
                <th className="p-3 font-semibold">Memahami · Mengaplikasi · Merefleksi</th>
                <th className="p-3 font-semibold">Asesmen & Nomor Soal</th>
                <th className="p-3 font-semibold">Kriteria & Tindak Lanjut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredRows.map(({ bab, iktp }) => (
                <tr
                  key={iktp.id}
                  className="align-top transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => onOpenUnit(iktp.id)}
                      className="font-mono-num font-bold text-sky-700 hover:underline dark:text-sky-400"
                    >
                      IKTP {iktp.id}
                    </button>
                    <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                      Bab {bab.number}: {bab.title}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400">
                      Subbab {iktp.subbabNumber}: {iktp.tpTitle}
                    </p>
                  </td>
                  <td className="p-3 space-y-1">
                    <p className="text-slate-800 dark:text-slate-200">{iktp.iktpFormulation}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {iktp.sourceStatus} · {iktp.sourcePages}
                    </p>
                  </td>
                  <td className="p-3 space-y-1">
                    <p className="text-slate-800 dark:text-slate-200">{iktp.coreMaterial}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Prasyarat: {iktp.prerequisites}
                    </p>
                  </td>
                  <td className="p-3 space-y-1 text-slate-700 dark:text-slate-300">
                    <p>
                      <strong className="text-slate-900 dark:text-white">Memahami:</strong>{' '}
                      {iktp.understandActivity}
                    </p>
                    <p>
                      <strong className="text-slate-900 dark:text-white">Mengaplikasi:</strong>{' '}
                      {iktp.applyActivity}
                    </p>
                    <p>
                      <strong className="text-slate-900 dark:text-white">Merefleksi:</strong>{' '}
                      {iktp.reflectActivity}
                    </p>
                  </td>
                  <td className="p-3 space-y-1">
                    <p className="font-medium text-slate-800 dark:text-slate-200">
                      {iktp.assessmentFormat}
                    </p>
                    <p className="font-mono-num text-[11px] text-sky-700 dark:text-sky-400">
                      {iktp.questionNumbers}
                    </p>
                  </td>
                  <td className="p-3 space-y-1 text-slate-700 dark:text-slate-300">
                    <p>
                      <strong className="text-slate-900 dark:text-white">Tuntas:</strong>{' '}
                      {iktp.successCriteria}
                    </p>
                    <p className="text-[11px]">
                      <strong>Remedial:</strong> {iktp.remedialStrategy}
                    </p>
                    <p className="text-[11px]">
                      <strong>Pengayaan:</strong> {iktp.enrichmentStrategy}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sitemap & Alur Cepat */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
          <span>
            Alur Disarankan: Beranda (Peta) → Materi per IKTP → Lab & Game → Mode Latihan → Evaluasi UAS 55 Menit → Analitik & Remedial.
          </span>
        </div>
        <span>Penyimpanan lokal pada peramban · Tanpa akun · Siap hosting statis</span>
      </section>
    </div>
  );
};
