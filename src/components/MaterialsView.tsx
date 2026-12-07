import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ALL_IKTP, CURRICULUM_CHAPTERS } from '../data/curriculum';
import { UNIT_LESSONS } from '../data/lessons';
import { StudentProgressState } from '../types/mpi';
import { isSpeechSupported, speakIndonesian, stopSpeaking } from '../utils/speech';
import {
  BabIcon,
  BendaSvgIllustration,
  getBabImage,
  ResilientIllustration,
} from './IllustratedVisuals';

interface MaterialsViewProps {
  selectedIktpId: string;
  onSelectIktp: (id: string) => void;
  progress: StudentProgressState;
  onCompleteUnit: (iktpId: string, score: number) => void;
  onSaveReflection: (iktpId: string, index: number, value: 'ya' | 'belum') => void;
  onOpenLab: () => void;
}

const UnitDiagram: React.FC<{ diagramType: string; title: string; caption: string }> = ({
  diagramType,
  title,
  caption,
}) => {
  return (
    <figure className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-800/40">
      <figcaption className="text-xs font-semibold text-slate-700 dark:text-slate-200">
        Visualisasi Konsep: {title}
      </figcaption>
      <div className="mt-3 overflow-x-auto">
        {diagramType === 'benda_kelompok' && (
          <div className="grid min-w-[480px] grid-cols-5 gap-2 text-center text-xs">
            {[
              { room: 'Kamar', items: 'Bantal, Selimut, Guling', iconKey: 'bantal' },
              { room: 'Dapur', items: 'Sendok, Garpu, Piring', iconKey: 'sendok' },
              { room: 'Kamar Mandi', items: 'Handuk, Sabun, Sampo', iconKey: 'handuk' },
              { room: 'Halaman', items: 'Pot Bunga, Tanaman', iconKey: 'bunga' },
              { room: 'Kelas', items: 'Meja, Kursi, Papan Tulis', iconKey: 'meja' },
            ].map((cell) => (
              <div
                key={cell.room}
                className="flex flex-col items-center rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900"
              >
                <BendaSvgIllustration itemName={cell.iconKey} className="mb-1.5 h-12 w-12" />
                <p className="font-semibold text-sky-700 dark:text-sky-400">{cell.room}</p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  {cell.items}
                </p>
              </div>
            ))}
          </div>
        )}

        {diagramType === 'kapital_tanda_baca' && (
          <div className="grid min-w-[460px] grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <p className="font-semibold text-sky-700 dark:text-sky-400">Huruf Kapital</p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                Awal kalimat · Nama orang (<strong>L</strong>ina, <strong>F</strong>elix) · Nama kota/jalan (<strong>K</strong>ebumen, <strong>J</strong>alan <strong>M</strong>adukoro) · Gelar & nama Tuhan
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <p className="font-semibold text-sky-700 dark:text-sky-400">Empat Tanda Baca</p>
              <p className="mt-1 font-mono-num text-slate-700 dark:text-slate-300">
                (.) Berita · (,) Jeda kalimat · (?) Pertanyaan · (!) Perintah/Seruan
              </p>
            </div>
          </div>
        )}

        {diagramType === 'spok_tunggal' && (
          <div className="flex min-w-[460px] items-center gap-2 text-xs">
            {[
              { role: 'S (Subjek)', text: 'Rina', desc: 'Pelaku' },
              { role: 'P (Predikat)', text: 'membeli', desc: 'Kegiatan' },
              { role: 'O (Objek)', text: 'buku', desc: 'Sasaran' },
              { role: 'K (Keterangan)', text: 'di toko buku', desc: 'Tempat' },
            ].map((b) => (
              <div
                key={b.role}
                className="flex-1 rounded-lg border border-slate-200 bg-white p-2.5 text-center dark:border-slate-700 dark:bg-slate-900"
              >
                <span className="font-mono-num block text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                  {b.role}
                </span>
                <span className="mt-1 block text-sm font-bold text-slate-900 dark:text-white">
                  {b.text}
                </span>
                <span className="block text-[11px] text-slate-500 dark:text-slate-400">
                  {b.desc}
                </span>
              </div>
            ))}
          </div>
        )}

        {diagramType === 'aktif_pasif' && (
          <div className="grid min-w-[460px] grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <p className="font-semibold text-sky-700 dark:text-sky-400">
                Kalimat Aktif (me-)
              </p>
              <p className="mt-1 font-medium text-slate-900 dark:text-white">
                Ayah (Pelaku/S) + membawa (me-) + tasku (O)
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                Kalimat Pasif (di-)
              </p>
              <p className="mt-1 font-medium text-slate-900 dark:text-white">
                Tasku (Sasaran/S) + dibawa (di-) + oleh ayah
              </p>
            </div>
          </div>
        )}

        {![
          'benda_kelompok',
          'kapital_tanda_baca',
          'spok_tunggal',
          'aktif_pasif',
        ].includes(diagramType) && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="flex-1 min-w-[140px] rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <p className="font-semibold text-sky-700 dark:text-sky-400">Langkah 1 · Amati</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                Temukan kata kunci atau unsur utama pada teks dan ilustrasi.
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <div className="flex-1 min-w-[140px] rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <p className="font-semibold text-sky-700 dark:text-sky-400">Langkah 2 · Uji</p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                Cocokkan dengan aturan bahasa atau bukti di dalam bacaan.
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <div className="flex-1 min-w-[140px] rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
              <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                Langkah 3 · Simpulkan
              </p>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                Jawab soal secara runtut, santun, dan percaya diri.
              </p>
            </div>
          </div>
        )}
      </div>
      <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">{caption}</p>
    </figure>
  );
};

export const MaterialsView: React.FC<MaterialsViewProps> = ({
  selectedIktpId,
  onSelectIktp,
  progress,
  onCompleteUnit,
  onSaveReflection,
  onOpenLab,
}) => {
  const [activityAnswers, setActivityAnswers] = useState<Record<number, string>>({});
  const [formativeAnswers, setFormativeAnswers] = useState<Record<string, number>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentIndex = Math.max(
    0,
    ALL_IKTP.findIndex((i) => i.id === selectedIktpId)
  );
  const currentIktp = ALL_IKTP[currentIndex] || ALL_IKTP[0];
  const currentBab =
    CURRICULUM_CHAPTERS.find((c) => c.subbabs.some((s) => s.id === currentIktp.id)) ||
    CURRICULUM_CHAPTERS[0];
  const lesson = UNIT_LESSONS[currentIktp.id];

  useEffect(() => {
    setActivityAnswers({});
    setFormativeAnswers({});
    stopSpeaking();
    setIsSpeaking(false);
  }, [currentIktp.id]);

  const handleReadAloud = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const script = `${currentIktp.tpTitle}. ${lesson.apersepsi}. Tujuan belajar: ${lesson.tujuan}. Inti materi: ${lesson.konsepInti.join('. ')}`;
    setIsSpeaking(true);
    speakIndonesian(script, () => setIsSpeaking(false));
  };

  const handleAnswerFormative = (qId: string, optionIndex: number) => {
    const next = { ...formativeAnswers, [qId]: optionIndex };
    setFormativeAnswers(next);

    const answeredCount = lesson.latihanFormatif.filter(
      (q) => next[q.id] !== undefined
    ).length;
    if (answeredCount === lesson.latihanFormatif.length) {
      const score = lesson.latihanFormatif.reduce(
        (acc, q) => acc + (next[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      onCompleteUnit(currentIktp.id, score);
    }
  };

  const allFormativeAnswered = lesson.latihanFormatif.every(
    (q) => formativeAnswers[q.id] !== undefined
  );
  const formativeScore = lesson.latihanFormatif.reduce(
    (acc, q) => acc + (formativeAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const prevUnit = currentIndex > 0 ? ALL_IKTP[currentIndex - 1] : null;
  const nextUnit = currentIndex < ALL_IKTP.length - 1 ? ALL_IKTP[currentIndex + 1] : null;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12">
      {/* Sidebar Tree: 4 Bab / 16 Subbab */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Daftar Materi (16 IKTP)
            </h2>
            <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
              {progress.completedUnits.length}/16
            </span>
          </div>

          <div className="mt-3 space-y-4 max-h-[70vh] overflow-y-auto pr-1">
            {CURRICULUM_CHAPTERS.map((bab) => (
              <div key={bab.id} className="space-y-1">
                <p className="flex items-center gap-1.5 px-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <BabIcon babNumber={bab.number} className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  <span>Bab {bab.number} · {bab.title}</span>
                </p>
                {bab.subbabs.map((sub) => {
                  const active = sub.id === currentIktp.id;
                  const done = progress.completedUnits.includes(sub.id);
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => onSelectIktp(sub.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                        active
                          ? 'bg-sky-700 font-semibold text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="truncate">
                        {sub.subbabNumber} {sub.tpTitle}
                      </span>
                      {done && (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active
                              ? 'text-white dark:text-slate-950'
                              : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Unit Learning Workspace */}
      <main className="space-y-6 lg:col-span-8 xl:col-span-9">
        {/* Unit Header */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-sky-700 dark:text-sky-400">
                Bab {currentBab.number}: {currentBab.title}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">IKTP {currentIktp.id}</span>
              <span aria-hidden="true">·</span>
              <span>{currentIktp.sourceStatus}</span>
            </div>

            {isSpeechSupported() && (
              <button
                type="button"
                onClick={handleReadAloud}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <Volume2 className="h-3.5 w-3.5 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                <span>{isSpeaking ? 'Hentikan Bacaan' : 'Bacakan Materi'}</span>
              </button>
            )}
          </div>

          <div className="mt-3 grid grid-cols-1 items-center gap-5 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Subbab {currentIktp.subbabNumber}: {currentIktp.tpTitle}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                {currentIktp.iktpFormulation}
              </p>
            </div>
            <div className="aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 md:col-span-4 dark:border-slate-700">
              <ResilientIllustration
                src={getBabImage(currentBab.number)}
                alt={`Ilustrasi Bab ${currentBab.number}: ${currentBab.title}`}
                fallbackTitle={`Bab ${currentBab.number}: ${currentBab.title}`}
              />
            </div>
          </div>

          {/* Apersepsi, Tujuan & Prasyarat */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                Apersepsi & Pertanyaan Pemantik
              </p>
              <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
                {lesson.apersepsi}
              </p>
              <p className="mt-2 text-xs font-medium text-slate-900 dark:text-white">
                Pemantik: {lesson.pemantik}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
              <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                Tujuan & Prasyarat Belajar
              </p>
              <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-200">
                {lesson.tujuan}
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Prasyarat: {lesson.prasyarat}
              </p>
            </div>
          </div>
        </section>

        {/* Tahap 1: Memahami */}
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Tahap 1 · Memahami Konsep & Contoh Sumber</span>
          </div>

          <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {lesson.konsepInti.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono-num mt-0.5 text-xs font-bold text-sky-700 dark:text-sky-400">
                  0{idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <UnitDiagram
            diagramType={lesson.visualNote.diagramType}
            title={lesson.visualNote.title}
            caption={lesson.visualNote.caption}
          />

          <div className="grid gap-4 md:grid-cols-2">
            {lesson.contohKonkret.map((ex, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <p className="text-xs font-bold text-slate-900 dark:text-white">{ex.judul}</p>
                <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{ex.isi}</p>
              </div>
            ))}
          </div>

          {/* Miskonsepsi Umum */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Waspadai Miskonsepsi yang Sering Terjadi</span>
            </div>
            <div className="mt-2.5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {lesson.miskonsepsi.map((m, idx) => (
                <div key={idx}>
                  <p>
                    <strong className="text-rose-700 dark:text-rose-400">Keliru:</strong>{' '}
                    {m.keliru}
                  </p>
                  <p className="mt-0.5">
                    <strong className="text-emerald-700 dark:text-emerald-400">Yang Benar:</strong>{' '}
                    {m.pelurusan}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tahap 2: Mengaplikasi (Aktivitas Interaktif + Latihan Formatif) */}
        <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Tahap 2 · Mengaplikasi & Latihan Formatif</span>
            </div>
            <button
              type="button"
              onClick={onOpenLab}
              className="text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
            >
              Coba juga di Lab & Game Interaktif
            </button>
          </div>

          {/* Aktivitas Interaktif Unit */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Aktivitas Cepat: {lesson.aktivitasInteraktif.instruksi}
            </p>
            <div className="mt-3 space-y-4">
              {lesson.aktivitasInteraktif.items.map((item, idx) => {
                const chosen = activityAnswers[idx];
                const isRight = chosen === item.jawabanBenar;
                return (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                      {idx + 1}. {item.label}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {item.pilihan.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setActivityAnswers((prev) => ({ ...prev, [idx]: opt }))
                          }
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            chosen === opt
                              ? opt === item.jawabanBenar
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                                : 'border-rose-600 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {chosen && (
                      <p
                        className={`mt-2 text-xs ${
                          isRight
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {isRight ? 'Benar — ' : 'Belum tepat — '}
                        {item.alasan}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2 Soal Formatif */}
          <div className="space-y-4">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Latihan Formatif Unit (2 Soal dengan Pembahasan)
            </h3>
            {lesson.latihanFormatif.map((q, qIdx) => {
              const selected = formativeAnswers[q.id];
              const answered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>Soal Formatif {qIdx + 1}</span>
                    <span className="font-mono-num">
                      IKTP {currentIktp.id} · Level {q.cognitive}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {q.prompt}
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oIdx) => {
                      const isThis = selected === oIdx;
                      const isKey = oIdx === q.correctIndex;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleAnswerFormative(q.id, oIdx)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                            answered && isKey
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : isThis && !isKey
                              ? 'border-rose-600 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <span>
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </span>
                          {answered && isKey && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                          {answered && isThis && !isKey && (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`mt-3 rounded-lg p-3 text-xs ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                      }`}
                    >
                      <strong>{isCorrect ? 'Jawaban Benar: ' : 'Pembahasan: '}</strong>
                      {isCorrect ? q.explanationCorrect : q.explanationWrong}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Jalur Adaptif Remedial atau Pengayaan berdasarkan hasil formatif */}
          {allFormativeAnswered && (
            <div
              className={`rounded-xl border p-4 text-xs ${
                formativeScore === lesson.latihanFormatif.length
                  ? 'border-emerald-300 bg-emerald-50/70 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200'
                  : 'border-amber-300 bg-amber-50/70 text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200'
              }`}
            >
              <p className="font-bold">
                {formativeScore === lesson.latihanFormatif.length
                  ? `Tuntas (${formativeScore}/2) — Rekomendasi Pengayaan IKTP ${currentIktp.id}:`
                  : `Skor Formatif ${formativeScore}/2 — Rekomendasi Remedial IKTP ${currentIktp.id}:`}
              </p>
              <p className="mt-1">
                {formativeScore === lesson.latihanFormatif.length
                  ? lesson.pengayaanKonten
                  : lesson.remedialKonten}
              </p>
            </div>
          )}
        </section>

        {/* Tahap 3: Merefleksi, Rangkuman & Tindak Lanjut */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>Tahap 3 · Merefleksi, Penerapan Kontekstual & Rangkuman</span>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-white">Penerapan Sehari-hari:</strong>{' '}
            {lesson.penerapanKontekstual}
          </p>

          {/* Refleksi Diri ala Basindo Hal. 31 */}
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              Refleksi Diri Murid (Pilih Ya atau Belum)
            </p>
            <div className="mt-3 space-y-2.5">
              {lesson.refleksiPertanyaan.map((pertanyaan, idx) => {
                const val = progress.reflections[currentIktp.id]?.[idx];
                return (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 text-xs last:border-0 last:pb-0 dark:border-slate-800"
                  >
                    <span className="text-slate-700 dark:text-slate-300">{pertanyaan}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSaveReflection(currentIktp.id, idx, 'ya')}
                        className={`rounded-md px-3 py-1 font-semibold transition-colors ${
                          val === 'ya'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => onSaveReflection(currentIktp.id, idx, 'belum')}
                        className={`rounded-md px-3 py-1 font-semibold transition-colors ${
                          val === 'belum'
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        Belum
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
            <p className="text-xs font-bold text-slate-900 dark:text-white">Rangkuman Unit</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
              {lesson.rangkuman.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          {/* Unit Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {prevUnit ? (
              <button
                type="button"
                onClick={() => onSelectIktp(prevUnit.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sebelumnya: {prevUnit.subbabNumber}</span>
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={() => onCompleteUnit(currentIktp.id, formativeScore || 2)}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950"
            >
              Tandai Unit {currentIktp.subbabNumber} Selesai
            </button>

            {nextUnit && (
              <button
                type="button"
                onClick={() => onSelectIktp(nextUnit.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
              >
                <span>Lanjut: {nextUnit.subbabNumber}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
