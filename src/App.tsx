import { useCallback, useEffect, useState } from 'react';
import { ExamTracksView } from './components/ExamTracksView';
import { FlashcardsView } from './components/FlashcardsView';
import { MobileBottomTabs } from './components/MobileBottomTabs';
import { PracticeExamView } from './components/PracticeExamView';
import { StudyModulesView } from './components/StudyModulesView';
import { TopNav } from './components/TopNav';
import { SUPPORT_SECTIONS } from './data/supportCurriculum';
import { readUrlState, useStudyProgress, writeUrlState } from './hooks/useStudyProgress';
import { AppTab, CertTrackId, SupportSectionId } from './types/study';

export default function App() {
  const {
    progress,
    toggleCollectionMastered,
    markFlashcard,
    resetFlashcardProgress,
    toggleObjective,
    recordQuizScore,
    setLastTopic,
  } = useStudyProgress();

  const [initialUrl] = useState(() => readUrlState(progress));
  const [activeTab, setActiveTab] = useState<AppTab>(initialUrl.tab);
  const [selectedSectionId, setSelectedSectionId] = useState<SupportSectionId>(
    initialUrl.sectionId
  );
  const [selectedCollectionId, setSelectedCollectionId] = useState<string>(
    initialUrl.collectionId
  );
  const [trackFilter, setTrackFilter] = useState<CertTrackId | 'all'>(initialUrl.trackFilter);

  const [quizSectionPreset, setQuizSectionPreset] = useState<SupportSectionId | 'all'>('all');
  const [quizTrackPreset, setQuizTrackPreset] = useState<CertTrackId | 'all'>('all');
  const [shareCopied, setShareCopied] = useState(false);
  const [shareToastText, setShareToastText] = useState<string | null>(null);

  useEffect(() => {
    writeUrlState({
      tab: activeTab,
      sectionId: selectedSectionId,
      collectionId: selectedCollectionId,
      trackFilter,
    });
  }, [activeTab, selectedSectionId, selectedCollectionId, trackFilter]);

  const handleSelectTopic = useCallback(
    (sectionId: SupportSectionId, collectionId: string) => {
      setSelectedSectionId(sectionId);
      setSelectedCollectionId(collectionId);
      setLastTopic(sectionId, collectionId);
    },
    [setLastTopic]
  );

  const handleOpenSection = useCallback(
    (sectionId: SupportSectionId) => {
      const sec = SUPPORT_SECTIONS.find((s) => s.id === sectionId);
      if (sec && sec.collections[0]) {
        handleSelectTopic(sectionId, sec.collections[0].id);
      }
      setActiveTab('modules');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [handleSelectTopic]
  );

  const handleJumpToQuizSection = useCallback((sectionId: SupportSectionId) => {
    setQuizSectionPreset(sectionId);
    setQuizTrackPreset('all');
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartTrackQuiz = useCallback((trackId: CertTrackId) => {
    setQuizSectionPreset('all');
    setQuizTrackPreset(trackId);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const triggerShare = useCallback(async (urlToShare: string, title: string) => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title,
          text: 'Study Claude certification topics on mobile:',
          url: urlToShare,
        });
        return;
      } catch {
        // User cancelled or share not permitted in iframe; fall back to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(urlToShare);
      setShareCopied(true);
      setShareToastText('Shareable link copied to clipboard');
      window.setTimeout(() => {
        setShareCopied(false);
        setShareToastText(null);
      }, 2500);
    } catch {
      setShareToastText('Copy the link from your browser address bar to share');
      window.setTimeout(() => setShareToastText(null), 3000);
    }
  }, []);

  const handleShareCurrentView = useCallback(() => {
    void triggerShare(window.location.href, 'Claude Cert Prep — Help Center Study Guide');
  }, [triggerShare]);

  const handleShareTopic = useCallback(
    (sectionId: SupportSectionId, collectionId: string, title: string) => {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', 'modules');
      url.searchParams.set('section', sectionId);
      url.searchParams.set('topic', collectionId);
      void triggerShare(url.toString(), `${title} · Claude Cert Prep`);
    },
    [triggerShare]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#101828]">
      <TopNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onShareLink={handleShareCurrentView}
        shareCopied={shareCopied}
      />

      {shareToastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 right-4 z-50 rounded-xl bg-[#101828] text-white px-4 py-2.5 text-xs font-medium shadow-lg"
        >
          {shareToastText}
        </div>
      )}

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-24 md:pb-12">
        {activeTab === 'modules' && (
          <StudyModulesView
            selectedSectionId={selectedSectionId}
            selectedCollectionId={selectedCollectionId}
            trackFilter={trackFilter}
            masteredCollections={progress.masteredCollections}
            onSelectTopic={handleSelectTopic}
            onChangeTrackFilter={setTrackFilter}
            onToggleMastered={toggleCollectionMastered}
            onJumpToQuizSection={handleJumpToQuizSection}
            onShareTopic={handleShareTopic}
          />
        )}

        {activeTab === 'tracks' && (
          <ExamTracksView
            checkedObjectives={progress.checkedObjectives}
            onToggleObjective={toggleObjective}
            onOpenSection={handleOpenSection}
            onStartTrackQuiz={handleStartTrackQuiz}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            masteredFlashcards={progress.masteredFlashcards}
            reviewFlashcards={progress.reviewFlashcards}
            onMarkCard={markFlashcard}
            onResetDeck={resetFlashcardProgress}
          />
        )}

        {activeTab === 'quiz' && (
          <PracticeExamView
            key={`${quizSectionPreset}-${quizTrackPreset}`}
            initialSectionFilter={quizSectionPreset}
            initialTrackFilter={quizTrackPreset}
            bestScore={progress.bestQuizScore}
            quizzesCompleted={progress.quizzesCompleted}
            onRecordScore={recordQuizScore}
            onReviewSection={handleOpenSection}
          />
        )}

        <footer className="mt-10 pt-6 border-t border-[#E4E7EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#667085]">
          <span>
            Structured from the official{' '}
            <a
              href="https://support.claude.com/en/"
              target="_blank"
              rel="noreferrer"
              className="text-[#344054] underline hover:text-[#101828]"
            >
              Claude Help Center (support.claude.com/en/)
            </a>
            . Progress saves locally on this device.
          </span>
          <span>Mobile-ready shareable study guide</span>
        </footer>
      </div>

      <MobileBottomTabs
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
