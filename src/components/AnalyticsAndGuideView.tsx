import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  CheckCircle2,
  Download,
  FileCode2,
  Printer,
  RotateCcw,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { ALL_IKTP, CURRICULUM_CHAPTERS, SCHOOL_IDENTITY } from '../data/curriculum';
import { StudentProgressState } from '../types/mpi';
import {
  BabIcon,
  BadgeStickerIcon,
  ResilientIllustration,
  STORY_IMAGES,
} from './IllustratedVisuals';

interface AnalyticsAndGuideViewProps {
  progress: StudentProgressState;
  onOpenUnit: (iktpId: string) => void;
  onResetProgress: () => void;
}

export const AnalyticsAndGuideView: React.FC<AnalyticsAndGuideViewProps> = ({
  progress,
  onOpenUnit,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  // Hitung penguasaan per IKTP dari riwayat evaluasi/latihan terbaru
  const iktpStats = ALL_IKTP.map((iktp) => {
    let correct = 0;
    let total = 0;
    progress.attempts.forEach((att) => {
      const stat = att.perIktpCorrect[iktp.id];
      if (stat) {
        correct += stat.correct;
        total += stat.total;
      }
    });
    const pct = total > 0 ? Math.round((correct / total) * 100) : null;
    const unitDone = progress.completedUnits.includes(iktp.id);
    return { iktp, pct, unitDone, total };
  });

  // Penguasaan rata-rata per Bab
  const babStats = CURRICULUM_CHAPTERS.map((bab) => {
    const items = iktpStats.filter((s) =>
      bab.subbabs.some((sub) => sub.id === s.iktp.id)
    );
    const doneCount = items.filter((i) => i.unitDone).length;
    const tested = items.filter((i) => i.pct !== null);
    const avgScore =
      tested.length > 0
        ? Math.round(tested.reduce((acc, i) => acc + (i.pct || 0), 0) / tested.length)
        : Math.round((doneCount / bab.subbabs.length) * 100);
    return {
      bab,
      doneCount,
      avgScore,
    };
  });

  const handleDownloadCsvReport = () => {
    const rows = [
      ['Nama Murid', 'Sekolah', 'Mode', 'Tanggal', 'Skor Mentah', 'Maks', 'Nilai (0-100)'],
      ...progress.attempts.map((a) => [
        progress.studentName,
        SCHOOL_IDENTITY.satuanPendidikan,
        a.mode,
        new Date(a.timestamp).toLocaleString('id-ID'),
        String(a.rawScore),
        String(a.maxScore),
        String(a.normalizedScore),
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-mpi-bindo3-${progress.studentName.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Analitik Hasil Belajar, Portofolio & Panduan Publikasi
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Pantau ketercapaian 16 IKTP, lencana belajar, papan peringkat lokal, serta dokumentasi teknis.
          </p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownloadCsvReport}
            disabled={progress.attempts.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Unduh Laporan CSV</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Cetak Portofolio</span>
          </button>
        </div>
      </div>

      {/* Bab Chart + Gamification Badges */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <BarChart3 className="h-4 w-4" />
            <span>Grafik Ketercapaian per Bab (CP 1–4)</span>
          </div>
          <div className="mt-5 space-y-4">
            {babStats.map(({ bab, doneCount, avgScore }) => (
              <div key={bab.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-100">
                    <BabIcon babNumber={bab.number} className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    <span>Bab {bab.number}: {bab.title}</span>
                  </span>
                  <span className="font-mono-num text-slate-600 dark:text-slate-300">
                    {doneCount}/4 Unit · Capaian {avgScore}%
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full transition-all duration-300 ${
                      avgScore >= 75 ? 'bg-emerald-600 dark:bg-emerald-500' : 'bg-sky-600 dark:bg-sky-500'
                    }`}
                    style={{ width: `${Math.min(100, Math.max(4, avgScore))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gamifikasi & Lencana */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
              <Award className="h-4 w-4" />
              <span>Lencana & Portofolio ({progress.studentName})</span>
            </div>
            <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
              <ResilientIllustration
                src={STORY_IMAGES.trophy}
                alt="Piala prestasi belajar"
                fallbackTitle="Piala"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
            {[
              'Penjelajah 1 Bab',
              'Sahabat Belajar',
              'Tuntas 16 IKTP',
              'Penyimak Audio-Visual',
              'Juara Lab & Game',
              'Siap Ulangan Akhir Semester',
              'Bintang Bahasa Indonesia',
            ].map((badge) => {
              const unlocked = progress.badges.includes(badge);
              return (
                <div
                  key={badge}
                  className={`flex items-center gap-2 rounded-lg border p-2.5 ${
                    unlocked
                      ? 'border-emerald-300 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
                      : 'border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-500'
                  }`}
                >
                  <BadgeStickerIcon badgeName={badge} unlocked={unlocked} />
                  <span className="font-medium">{badge}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
            Rekor Game Sortir Benda:{' '}
            <strong className="font-mono-num">{progress.gameBestScores.bendaSorter}/100</strong> ·
            Video Ditonton:{' '}
            <strong className="font-mono-num">{progress.watchedVideos.length}/4 Bab</strong>
          </div>
        </div>
      </section>

      {/* Peta Penguasaan 16 IKTP + Remedial Cepat */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Status Penguasaan 16 IKTP & Tindak Lanjut
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {iktpStats.map(({ iktp, pct, unitDone }) => {
            const needRemedial = pct !== null && pct < 75;
            return (
              <button
                key={iktp.id}
                type="button"
                onClick={() => onOpenUnit(iktp.id)}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-3.5 text-left transition-colors hover:border-sky-500 dark:border-slate-800 dark:hover:border-sky-400"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-num font-bold text-sky-700 dark:text-sky-400">
                      IKTP {iktp.id}
                    </span>
                    <span className="font-mono-num text-slate-500 dark:text-slate-400">
                      {pct !== null ? `${pct}%` : unitDone ? 'Unit Selesai' : 'Belum Diuji'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
                    {iktp.tpTitle}
                  </p>
                </div>
                <p
                  className={`mt-2 text-[11px] font-medium ${
                    needRemedial
                      ? 'text-amber-700 dark:text-amber-400'
                      : pct !== null && pct >= 75
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {needRemedial
                    ? 'Perlu Remedial -> Buka Materi'
                    : pct !== null && pct >= 75
                    ? 'Tuntas -> Siap Pengayaan'
                    : 'Klik untuk mempelajari'}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Papan Peringkat Lokal (Browser Storage Only) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Papan Peringkat Lokal Perangkat
            </h2>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Tersimpan lokal pada peramban ini (aplikasi statis tanpa server terpusat)
          </span>
        </div>

        {progress.leaderboard.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Belum ada riwayat nilai latihan atau evaluasi. Selesaikan sesi pada tab Evaluasi untuk mencatat skor di perangkat ini.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <th className="py-2 pr-4 font-semibold">Peringkat</th>
                  <th className="py-2 pr-4 font-semibold">Nama Murid</th>
                  <th className="py-2 pr-4 font-semibold">Mode</th>
                  <th className="py-2 pr-4 font-semibold">Nilai</th>
                  <th className="py-2 pr-4 font-semibold">Bintang</th>
                  <th className="py-2 font-semibold">Waktu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {progress.leaderboard.map((item, idx) => (
                  <tr key={item.id}>
                    <td className="font-mono-num py-2.5 pr-4 font-bold">#{idx + 1}</td>
                    <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-white">
                      {item.studentName}
                    </td>
                    <td className="py-2.5 pr-4 capitalize">{item.mode}</td>
                    <td className="font-mono-num py-2.5 pr-4 font-bold text-sky-700 dark:text-sky-400">
                      {item.score}
                    </td>
                    <td className="font-mono-num py-2.5 pr-4">{'★'.repeat(item.stars)}</td>
                    <td className="py-2.5 text-slate-500 dark:text-slate-400">
                      {new Date(item.date).toLocaleDateString('id-ID')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Dokumentasi Teknis, Arsitektur Statis & Deploy GitHub Pages */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <FileCode2 className="h-4 w-4" />
            <span>Arsitektur Statis & Deployment GitHub Pages</span>
          </div>
          <h3 className="font-display mt-2 text-base font-bold text-slate-900 dark:text-white">
            Cara Menjalankan & Publikasi Tanpa Backend
          </h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs text-slate-700 dark:text-slate-300">
            <li>
              <strong>Tanpa Backend & API Key:</strong> Seluruh materi 16 IKTP, 48 soal, lab virtual, dan pemutar presentasi suara berjalan 100% di sisi peramban (React + Vite + Tailwind CSS).
            </li>
            <li>
              <strong>Penyimpanan Lokal:</strong> Progres murid, refleksi, dan papan peringkat tersimpan di <code>localStorage</code> perangkat sehingga aman dan gratis tanpa database server. Jika ingin papan peringkat lintas perangkat kelas, diperlukan backend terpisah (misal Firebase/Supabase) dengan autentikasi.
            </li>
            <li>
              <strong>Jalankan Lokal:</strong> <code>npm install</code> lalu <code>npm run dev</code> (port 3000).
            </li>
            <li>
              <strong>Build & Deploy GitHub Pages:</strong> Konfigurasi <code>base: './'</code> di <code>vite.config.ts</code> dan workflow otomatis <code>.github/workflows/deploy.yml</code> sudah tersedia. Cukup push ke cabang <code>main</code>/<code>master</code> atau klik <em>Run workflow</em> pada tab <strong>Actions</strong> GitHub.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <ShieldCheck className="h-4 w-4" />
            <span>Reset Data Lokal & Hal yang Perlu Dilengkapi Guru</span>
          </div>
          <h3 className="font-display mt-2 text-base font-bold text-slate-900 dark:text-white">
            Daftar Persiapan Sebelum Dibagikan ke Murid
          </h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs text-slate-700 dark:text-slate-300">
            <li>Unggah logo resmi SD Negeri Pagebarang 01 melalui tombol <em>Ganti Logo Sekolah</em> di Beranda.</li>
            <li>Tinjau kembali materi Bab 3 (khususnya Subbab 3.4 Informasi dari Internet) bila ingin menambahkan halaman LKS Bab 3 asli.</li>
            <li>Uji suara pembaca teks (TTS Bahasa Indonesia) pada perangkat HP/laptop siswa sebelum ujian praktik.</li>
          </ul>

          <div className="no-print mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-950/30"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Progres Perangkat Ini</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-rose-700 dark:text-rose-400">
                  Hapus seluruh progres murid di peramban ini?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-md bg-rose-600 px-3 py-1 font-semibold text-white hover:bg-rose-700"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md border border-slate-300 px-3 py-1 font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
