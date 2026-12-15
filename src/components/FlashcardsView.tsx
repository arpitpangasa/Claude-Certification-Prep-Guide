import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Shuffle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FLASHCARDS } from '../data/flashcards';
import { SUPPORT_SECTIONS } from '../data/supportCurriculum';
import { CertTrackId, SupportSectionId } from '../types/study';

interface FlashcardsViewProps {
  masteredFlashcards: string[];
  reviewFlashcards: string[];
  onMarkCard: (cardId: string, status: 'mastered' | 'review') => void;
  onResetDeck: () => void;
}

export function FlashcardsView({
  masteredFlashcards,
  reviewFlashcards,
  onMarkCard,
  onResetDeck,
}: FlashcardsViewProps) {
  const [sectionFilter, setSectionFilter] = useState<SupportSectionId | 'all'>('all');
  const [trackFilter, setTrackFilter] = useState<CertTrackId | 'all'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffleOrder, setShuffleOrder] = useState<string[] | null>(null);

  const filteredCards = useMemo(() => {
    let base = FLASHCARDS.filter((card) => {
      const matchesSection = sectionFilter === 'all' || card.sectionId === sectionFilter;
      const matchesTrack = trackFilter === 'all' || card.tracks.includes(trackFilter);
      return matchesSection && matchesTrack;
    });
    if (shuffleOrder) {
      const indexMap = new Map(shuffleOrder.map((id, i) => [id, i]));
      base = [...base].sort((a, b) => (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0));
    }
    return base;
  }, [sectionFilter, trackFilter, shuffleOrder]);

  const safeIndex = filteredCards.length > 0 ? Math.min(currentIndex, filteredCards.length - 1) : 0;
  const currentCard = filteredCards[safeIndex];

  const handleSelectSection = (val: SupportSectionId | 'all') => {
    setSectionFilter(val);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleSelectTrack = (val: CertTrackId | 'all') => {
    setTrackFilter(val);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleShuffle = () => {
    const ids = [...FLASHCARDS.map((c) => c.id)];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffleOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleGrade = (status: 'mastered' | 'review') => {
    if (!currentCard) return;
    onMarkCard(currentCard.id, status);
    setIsFlipped(false);
    if (safeIndex + 1 < filteredCards.length) {
      setCurrentIndex(safeIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const cardStatus = currentCard
    ? masteredFlashcards.includes(currentCard.id)
      ? 'Mastered'
      : reviewFlashcards.includes(currentCard.id)
      ? 'Needs Review'
      : 'Unreviewed'
    : '';

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="rounded-2xl bg-white border border-[#E4E7EC] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#475467]">
              Spaced Recall · {masteredFlashcards.length}/{FLASHCARDS.length} Mastered
            </p>
            <h1 className="font-display text-2xl font-bold text-[#101828] mt-0.5">
              Certification Flashcards
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D0D5DD] bg-white hover:bg-[#F9FAFB] text-xs sm:text-sm font-medium text-[#344054] inline-flex items-center gap-2 whitespace-nowrap transition-colors"
            >
              <Shuffle className="w-4 h-4" aria-hidden="true" />
              <span>Shuffle</span>
            </button>
            <button
              type="button"
              onClick={onResetDeck}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D0D5DD] bg-white hover:bg-[#F9FAFB] text-xs sm:text-sm font-medium text-[#344054] inline-flex items-center gap-2 whitespace-nowrap transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="pt-4 border-t border-[#EAECF0] flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <select
              aria-label="Filter flashcards by support section"
              value={sectionFilter}
              onChange={(e) => handleSelectSection(e.target.value as SupportSectionId | 'all')}
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D0D5DD] bg-[#F9FAFB] text-sm text-[#101828] focus:outline-none focus:border-[#254EDB]"
            >
              <option value="all">All Help Center Sections</option>
              {SUPPORT_SECTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.indexLabel}. {s.title}
                </option>
              ))}
            </select>
          </div>

          <div
            role="group"
            aria-label="Filter flashcards by track"
            className="flex items-center gap-1 p-1 bg-[#F2F4F7] rounded-xl overflow-x-auto"
          >
            {(['all', 'associate', 'developer', 'architect'] as const).map((t) => {
              const active = trackFilter === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleSelectTrack(t)}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-lg capitalize whitespace-nowrap shrink-0 transition-all duration-150 ${
                    active
                      ? 'bg-white text-[#101828] shadow-xs'
                      : 'text-[#475467] hover:text-[#101828]'
                  }`}
                >
                  {t === 'all' ? 'All Tracks' : t}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Flashcard Stage */}
      {!currentCard ? (
        <div className="rounded-2xl bg-white border border-[#E4E7EC] p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-[#101828]">No flashcards match this filter</p>
          <button
            type="button"
            onClick={() => {
              handleSelectSection('all');
              handleSelectTrack('all');
            }}
            className="min-h-[44px] px-4 py-2 text-sm font-medium text-[#254EDB] hover:underline"
          >
            Show all flashcards
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Card Progress Bar */}
          <div className="flex items-center justify-between text-xs text-[#475467] px-1">
            <span>
              {currentCard.collectionTitle} ·{' '}
              <span
                className={
                  cardStatus === 'Mastered'
                    ? 'text-[#059669] font-medium'
                    : cardStatus === 'Needs Review'
                    ? 'text-[#D97706] font-medium'
                    : ''
                }
              >
                {cardStatus}
              </span>
            </span>
            <span className="font-mono tabular-nums">
              Card {safeIndex + 1} / {filteredCards.length}
            </span>
          </div>

          {/* Tap-to-Flip Card */}
          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            className="w-full min-h-[280px] sm:min-h-[320px] rounded-2xl bg-white border border-[#E4E7EC] hover:border-[#D0D5DD] p-6 sm:p-9 text-left flex flex-col justify-between transition-all duration-150 active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254EDB]"
          >
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#667085]">
              <span>{isFlipped ? 'Answer & Exam Rationale' : 'Question Prompt'}</span>
              <span className="text-[#254EDB]">Tap card to {isFlipped ? 'see prompt' : 'reveal answer'}</span>
            </div>

            <div className="my-6 space-y-4">
              {!isFlipped ? (
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#101828] leading-snug [text-wrap:balance]">
                  {currentCard.prompt}
                </p>
              ) : (
                <>
                  <p className="text-base sm:text-lg font-medium text-[#101828] leading-relaxed">
                    {currentCard.answer}
                  </p>
                  <div className="rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-3.5 text-xs sm:text-sm text-[#475467]">
                    <span className="font-semibold text-[#101828]">Exam Tip: </span>
                    {currentCard.examTip}
                  </div>
                </>
              )}
            </div>

            <div className="text-xs text-[#667085] capitalize">
              Tracks: {currentCard.tracks.join(' · ')}
            </div>
          </button>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentIndex((prev) =>
                    prev === 0 ? filteredCards.length - 1 : prev - 1
                  );
                }}
                className="min-h-[44px] flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-[#D0D5DD] bg-white hover:bg-[#F9FAFB] text-sm font-medium text-[#344054] inline-flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsFlipped(false);
                  setCurrentIndex((prev) =>
                    prev + 1 >= filteredCards.length ? 0 : prev + 1
                  );
                }}
                className="min-h-[44px] flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-[#D0D5DD] bg-white hover:bg-[#F9FAFB] text-sm font-medium text-[#344054] inline-flex items-center justify-center gap-1.5"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleGrade('review')}
                className="min-h-[44px] flex-1 sm:flex-initial px-4 py-2 rounded-xl border border-[#FCD34D] bg-[#FFFBEB] hover:bg-[#FEF3C7] text-sm font-medium text-[#92400E] whitespace-nowrap transition-colors"
              >
                Still Learning
              </button>
              <button
                type="button"
                onClick={() => handleGrade('mastered')}
                className="min-h-[44px] flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#254EDB] hover:bg-[#1D3FB8] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Got It</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
