import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  Type,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { StudentProgressState, TabKey } from '../types/mpi';
import { isSpeechSupported, stopSpeaking } from '../utils/speech';

interface NavbarAndToolbarProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  progress: StudentProgressState;
  onToggleTheme: () => void;
  onSetTextScale: (scale: 'normal' | 'lg' | 'xl') => void;
  onToggleDyslexia: () => void;
  onUpdateStudentName: (name: string) => void;
}

const NAV_ITEMS: { key: TabKey; label: string }[] = [
  { key: 'beranda', label: 'Beranda' },
  { key: 'materi', label: 'Materi' },
  { key: 'lab', label: 'Lab & Game' },
  { key: 'evaluasi', label: 'Evaluasi' },
  { key: 'analitik', label: 'Analitik' },
];

export const NavbarAndToolbar: React.FC<NavbarAndToolbarProps> = ({
  activeTab,
  onSelectTab,
  progress,
  onToggleTheme,
  onSetTextScale,
  onToggleDyslexia,
  onUpdateStudentName,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenNote, setFullscreenNote] = useState<string | null>(null);
  const [showA11yPanel, setShowA11yPanel] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(progress.studentName);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    setNameInput(progress.studentName);
  }, [progress.studentName]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 240);
    };
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  const handleToggleFullscreen = async () => {
    setFullscreenNote(null);
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setFullscreenNote('Mode layar penuh dibatasi oleh peramban/iframe saat ini.');
      setTimeout(() => setFullscreenNote(null), 4000);
    }
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStudentName(nameInput);
    setEditingName(false);
  };

  const completedCount = progress.completedUnits.length;
  const percentUnits = Math.round((completedCount / 16) * 100);

  return (
    <>
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('beranda')}
            className="font-display text-left text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            MPI Bahasa Indonesia 3
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectTab(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 ${
                    isActive
                      ? 'font-semibold text-sky-700 dark:text-sky-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-3 h-0.5 bg-sky-600 dark:bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('evaluasi')}
              className="rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Mulai Evaluasi
            </button>
          </div>
        </div>

        {/* Mobile navigation row (clean single-line scrollable strip) */}
        <nav
          aria-label="Navigasi seluler"
          className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-xs font-medium dark:border-slate-800"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectTab(item.key)}
                className={`py-1 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'font-semibold text-sky-700 underline underline-offset-4 dark:text-sky-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Workspace Utility Toolbar (below header: student identity, progress, theme, fullscreen, a11y) */}
      <div className="no-print border-b border-slate-200 bg-slate-100/70 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
            {editingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-2">
                <label htmlFor="student-name-input" className="sr-only">
                  Nama Murid
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={32}
                  placeholder="Tulis namamu..."
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                <button
                  type="submit"
                  className="rounded-md bg-sky-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-800 dark:bg-sky-500 dark:text-slate-950"
                >
                  Simpan
                </button>
                <button
                  type="button"
                  onClick={() => setEditingName(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                >
                  Batal
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setEditingName(true)}
                title="Klik untuk mengganti nama murid (tersimpan lokal di peramban)"
                className="inline-flex items-center gap-1.5 font-medium text-slate-800 hover:text-sky-700 dark:text-slate-200 dark:hover:text-sky-400"
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{progress.studentName}</span>
                <span className="text-slate-400 dark:text-slate-500">(Ubah)</span>
              </button>
            )}

            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>

            <span className="font-mono-num">
              Progres Materi: {completedCount}/16 IKTP ({percentUnits}%)
            </span>

            <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-700">
              ·
            </span>

            <span className="hidden sm:inline">SD Negeri Pagebarang 01</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isSpeechSupported() && (
              <button
                type="button"
                onClick={stopSpeaking}
                title="Hentikan suara pembaca teks"
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Hentikan Suara</span>
              </button>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowA11yPanel((v) => !v)}
                aria-expanded={showA11yPanel}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Type className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Aksesibilitas</span>
              </button>

              {showA11yPanel && (
                <div className="absolute right-0 z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-900">
                  <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Pengaturan Kenyamanan Baca
                  </p>
                  <div className="mt-3 space-y-3 text-xs">
                    <div>
                      <span className="block text-slate-600 dark:text-slate-400">
                        Ukuran Huruf
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                        {(['normal', 'lg', 'xl'] as const).map((scale) => (
                          <button
                            key={scale}
                            type="button"
                            onClick={() => onSetTextScale(scale)}
                            className={`rounded-md py-1 font-medium transition-colors ${
                              progress.textScale === scale
                                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                                : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {scale === 'normal' ? 'Normal' : scale === 'lg' ? 'Besar' : 'Ekstra'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-center justify-between gap-2 pt-1">
                      <span className="text-slate-700 dark:text-slate-300">
                        Jarak Huruf & Baris Lega
                      </span>
                      <input
                        type="checkbox"
                        checked={progress.dyslexiaSpacing}
                        onChange={onToggleDyslexia}
                        className="h-4 w-4 accent-sky-600"
                      />
                    </label>

                    <div className="flex items-center gap-1.5 border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Tombol "Bacakan" tersedia di setiap unit materi.</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={progress.theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {progress.theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>Terang</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
                  <span>Gelap</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Keluar Penuh</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Layar Penuh</span>
                </>
              )}
            </button>
          </div>
        </div>
        {fullscreenNote && (
          <div className="mx-auto max-w-7xl px-4 pb-2 text-xs text-amber-700 dark:text-amber-300 sm:px-6">
            {fullscreenNote}
          </div>
        )}
      </div>

      {/* Floating Back-to-Top button at bottom right */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Naik ke atas halaman"
          title="Naik ke atas"
          className="no-print fixed right-5 bottom-5 z-50 inline-flex h-11 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <ArrowUp className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
          <span>Ke Atas</span>
        </button>
      )}
    </>
  );
};
