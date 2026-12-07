import { useState } from 'react';
import { AnalyticsAndGuideView } from './components/AnalyticsAndGuideView';
import { AssessmentView } from './components/AssessmentView';
import { HomeAndCurriculumView } from './components/HomeAndCurriculumView';
import { LabAndGamesView } from './components/LabAndGamesView';
import { MaterialsView } from './components/MaterialsView';
import { NavbarAndToolbar } from './components/NavbarAndToolbar';
import { SCHOOL_IDENTITY } from './data/curriculum';
import { useLocalProgress } from './hooks/useLocalProgress';
import { TabKey } from './types/mpi';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('beranda');
  const [selectedIktpId, setSelectedIktpId] = useState<string>('1.1.1');

  const {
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
  } = useLocalProgress();

  const handleOpenUnit = (iktpId: string) => {
    setSelectedIktpId(iktpId);
    setActiveTab('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTab = (tab: TabKey) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <NavbarAndToolbar
        activeTab={activeTab}
        onSelectTab={handleNavigateTab}
        progress={progress}
        onToggleTheme={toggleTheme}
        onSetTextScale={setTextScale}
        onToggleDyslexia={toggleDyslexiaSpacing}
        onUpdateStudentName={setStudentName}
      />

      <div className="flex-1">
        {activeTab === 'beranda' && (
          <HomeAndCurriculumView
            progress={progress}
            onNavigateTab={handleNavigateTab}
            onOpenUnit={handleOpenUnit}
            onUpdateLogo={setCustomLogoDataUrl}
          />
        )}

        {activeTab === 'materi' && (
          <MaterialsView
            selectedIktpId={selectedIktpId}
            onSelectIktp={setSelectedIktpId}
            progress={progress}
            onCompleteUnit={markUnitCompleted}
            onSaveReflection={setReflection}
            onOpenLab={() => handleNavigateTab('lab')}
          />
        )}

        {activeTab === 'lab' && (
          <LabAndGamesView
            progress={progress}
            onSaveGameScore={updateGameScore}
            onMarkVideoWatched={markVideoWatched}
          />
        )}

        {activeTab === 'evaluasi' && (
          <AssessmentView
            onRecordAttempt={recordQuizAttempt}
            onOpenRemedialUnit={handleOpenUnit}
          />
        )}

        {activeTab === 'analitik' && (
          <AnalyticsAndGuideView
            progress={progress}
            onOpenUnit={handleOpenUnit}
            onResetProgress={resetProgress}
          />
        )}
      </div>

      <footer className="no-print border-t border-slate-200 bg-white py-5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6">
          <span>
            {SCHOOL_IDENTITY.satuanPendidikan} · {SCHOOL_IDENTITY.mataPelajaran} {SCHOOL_IDENTITY.kelas} ·{' '}
            {SCHOOL_IDENTITY.guru}
          </span>
          <span>Tahun Ajaran {SCHOOL_IDENTITY.tahunAjaran} · Penyimpanan Lokal Peramban</span>
        </div>
      </footer>
    </div>
  );
}
