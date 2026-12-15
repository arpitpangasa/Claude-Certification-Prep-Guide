import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { SUPPORT_SECTIONS } from '../data/supportCurriculum';
import { CertTrackId, QuizQuestion, SupportSectionId } from '../types/study';

interface PracticeExamViewProps {
  initialSectionFilter?: SupportSectionId | 'all';
  initialTrackFilter?: CertTrackId | 'all';
  bestScore: number | null;
  quizzesCompleted: number;
  onRecordScore: (percentScore: number) => void;
  onReviewSection: (sectionId: SupportSectionId) => void;
}

type QuizLengthMode = 'sprint' | 'full';

export function PracticeExamView({
  initialSectionFilter = 'all',
  initialTrackFilter = 'all',
  bestScore,
  quizzesCompleted,
  onRecordScore,
  onReviewSection,
}: PracticeExamViewProps) {
  const [sectionFilter, setSectionFilter] = useState<SupportSectionId | 'all'>(
    initialSectionFilter
  );
  const [trackFilter, setTrackFilter] = useState<CertTrackId | 'all'>(initialTrackFilter);
  const [lengthMode, setLengthMode] = useState<QuizLengthMode>('sprint');

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const matchingPool = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const matchesSection = sectionFilter === 'all' || q.sectionId === sectionFilter;
      const matchesTrack = trackFilter === 'all' || q.tracks.includes(trackFilter);
      return matchesSection && matchesTrack;
    });
  }, [sectionFilter, trackFilter]);

  const startExam = () => {
    const pool = [...matchingPool];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const count = lengthMode === 'sprint' ? Math.min(5, pool.length) : pool.length;
    setSessionQuestions(pool.slice(0, count));
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmittedAnswers({});
    setIsFinished(false);
  };

  const resetToSetup = () => {
    setSessionQuestions(null);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmittedAnswers({});
    setIsFinished(false);
  };

  // Setup screen
  if (!sessionQuestions) {
    const targetCount =
      lengthMode === 'sprint' ? Math.min(5, matchingPool.length) : matchingPool.length;

    return (
      <div className="space-y-6">
        <section className="rounded-2xl bg-white border border-[#E4E7EC] p-5 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-medium text-[#475467]">
                Scenario-Based Assessment · Help Center & Architecture Patterns
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#101828]">
                Practice Certification Exam
              </h1>
              <p className="text-sm sm:text-base text-[#475467] leading-relaxed">
                Test applied judgment on usage limits, SCIM vs. JIT, Chrome safety classifiers,
                CLAUDE.md workflows, MCP tool schemas, and structured outputs.
              </p>
            </div>

            <div className="flex items-center gap-6 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#EAECF0] shrink-0">
              <div>
                <div className="text-xs text-[#667085]">Best Score</div>
                <div className="text-xl font-bold text-[#254EDB] tabular-nums">
                  {bestScore !== null ? `${bestScore}%` : '—'}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#667085]">Completed</div>
                <div className="text-xl font-bold text-[#101828] tabular-nums">
                  {quizzesCompleted}
                </div>
              </div>
            </div>
          </div>

          {/* Configuration Grid */}
          <div className="pt-5 border-t border-[#EAECF0] grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="quiz-section-select"
                className="block text-xs font-medium text-[#344054]"
              >
                Help Center Section
              </label>
              <select
                id="quiz-section-select"
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value as SupportSectionId | 'all')}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D0D5DD] bg-[#F9FAFB] text-sm text-[#101828] focus:outline-none focus:border-[#254EDB]"
              >
                <option value="all">All 5 Support Sections</option>
                {SUPPORT_SECTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.indexLabel}. {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="quiz-track-select"
                className="block text-xs font-medium text-[#344054]"
              >
                Certification Track
              </label>
              <select
                id="quiz-track-select"
                value={trackFilter}
                onChange={(e) => setTrackFilter(e.target.value as CertTrackId | 'all')}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D0D5DD] bg-[#F9FAFB] text-sm text-[#101828] focus:outline-none focus:border-[#254EDB]"
              >
                <option value="all">All Certification Tracks</option>
                <option value="associate">Associate Foundations (CCAO-F)</option>
                <option value="developer">Developer (CCDV-F / CCDV-P)</option>
                <option value="architect">Architect (CCAR-F / CCAR-P)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-[#344054]">Session Length</span>
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#F2F4F7] rounded-xl">
                <button
                  type="button"
                  onClick={() => setLengthMode('sprint')}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all ${
                    lengthMode === 'sprint'
                      ? 'bg-white text-[#101828] shadow-xs'
                      : 'text-[#475467] hover:text-[#101828]'
                  }`}
                >
                  Quick Sprint (5)
                </button>
                <button
                  type="button"
                  onClick={() => setLengthMode('full')}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all ${
                    lengthMode === 'full'
                      ? 'bg-white text-[#101828] shadow-xs'
                      : 'text-[#475467] hover:text-[#101828]'
                  }`}
                >
                  Full Pool ({matchingPool.length})
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-[#475467] tabular-nums">
              {matchingPool.length} matching questions available · {targetCount} selected for this
              run
            </span>
            <button
              type="button"
              disabled={matchingPool.length === 0}
              onClick={startExam}
              className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#254EDB] hover:bg-[#1D3FB8] disabled:opacity-50 text-white text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            >
              <span>Start Practice Exam ({targetCount} Questions)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Results Screen
  if (isFinished) {
    const correctCount = sessionQuestions.filter(
      (q) => submittedAnswers[q.id] === q.correctIndex
    ).length;
    const total = sessionQuestions.length;
    const pct = Math.round((correctCount / total) * 100);
    const passed = pct >= 72;

    // Group misses by section
    const missesBySection = new Map<SupportSectionId, number>();
    sessionQuestions.forEach((q) => {
      if (submittedAnswers[q.id] !== q.correctIndex) {
        missesBySection.set(q.sectionId, (missesBySection.get(q.sectionId) || 0) + 1);
      }
    });

    const weakestEntry = Array.from(missesBySection.entries()).sort((a, b) => b[1] - a[1])[0];
    const weakestSection = weakestEntry
      ? SUPPORT_SECTIONS.find((s) => s.id === weakestEntry[0])
      : undefined;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <section className="rounded-2xl bg-white border border-[#E4E7EC] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold">
                {passed ? (
                  <span className="text-[#059669] inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Passing Benchmark Met (72%+ target)
                  </span>
                ) : (
                  <span className="text-[#D97706] inline-flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    Needs Review (72% target)
                  </span>
                )}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101828] tabular-nums">
                Score: {correctCount} / {total} ({pct}%)
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={startExam}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#254EDB] hover:bg-[#1D3FB8] text-white text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Retake</span>
              </button>
              <button
                type="button"
                onClick={resetToSetup}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-[#D0D5DD] bg-white hover:bg-[#F9FAFB] text-sm font-medium text-[#344054] whitespace-nowrap"
              >
                Change Filters
              </button>
            </div>
          </div>

          {weakestSection && (
            <div className="rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-sm text-[#344054]">
                Recommended review:{' '}
                <span className="font-semibold text-[#101828]">
                  {weakestSection.indexLabel}. {weakestSection.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onReviewSection(weakestSection.id)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-white border border-[#D0D5DD] hover:bg-[#F2F4F7] text-xs font-medium text-[#254EDB] whitespace-nowrap"
              >
                Open Study Guide
              </button>
            </div>
          )}
        </section>

        {/* Answer Review List */}
        <section className="space-y-3">
          <h3 className="font-display text-lg font-semibold text-[#101828] px-1">
            Question Breakdown
          </h3>
          {sessionQuestions.map((q, idx) => {
            const chosen = submittedAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white border border-[#E4E7EC] p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#475467]">
                    Question {idx + 1} · {q.collectionTitle}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isCorrect ? 'text-[#059669]' : 'text-[#DC2626]'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Incorrect</span>
                      </>
                    )}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#101828]">{q.question}</p>
                {!isCorrect && chosen !== undefined && (
                  <p className="text-xs text-[#DC2626]">
                    Your answer: {q.options[chosen]}
                  </p>
                )}
                <p className="text-xs text-[#059669] font-medium">
                  Correct answer: {q.options[q.correctIndex]}
                </p>
                <p className="text-xs sm:text-sm text-[#475467] leading-relaxed pt-1">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  // Active Question Screen
  const activeQ = sessionQuestions[currentIdx];
  const hasSubmittedCurrent = submittedAnswers[activeQ.id] !== undefined;
  const submittedChoice = submittedAnswers[activeQ.id];

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setSubmittedAnswers((prev) => ({
      ...prev,
      [activeQ.id]: selectedOption,
    }));
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < sessionQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const total = sessionQuestions.length;
      const correctCount = sessionQuestions.filter(
        (q) => submittedAnswers[q.id] === q.correctIndex
      ).length;
      onRecordScore(Math.round((correctCount / total) * 100));
      setIsFinished(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Progress Header */}
      <div className="flex items-center justify-between gap-4 px-1">
        <span className="text-xs font-medium text-[#475467]">
          {activeQ.collectionTitle}
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#475467] tabular-nums">
            {currentIdx + 1} / {sessionQuestions.length}
          </span>
          <button
            type="button"
            onClick={resetToSetup}
            className="text-xs font-medium text-[#475467] hover:text-[#101828]"
          >
            Exit
          </button>
        </div>
      </div>

      <div className="h-1.5 w-full rounded-full bg-[#EAECF0] overflow-hidden">
        <div
          className="h-full bg-[#254EDB] transition-all duration-200"
          style={{ width: `${((currentIdx + 1) / sessionQuestions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <article className="rounded-2xl bg-white border border-[#E4E7EC] p-5 sm:p-7 space-y-5">
        <div className="rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-4 text-sm text-[#344054] leading-relaxed">
          {activeQ.scenario}
        </div>

        <h2 className="font-display text-lg sm:text-xl font-semibold text-[#101828] leading-snug">
          {activeQ.question}
        </h2>

        <div className="space-y-2.5" role="radiogroup" aria-label="Answer choices">
          {activeQ.options.map((opt, idx) => {
            const isSelected = hasSubmittedCurrent
              ? submittedChoice === idx
              : selectedOption === idx;
            const isCorrectOption = idx === activeQ.correctIndex;

            let optionClasses =
              'border-[#D0D5DD] bg-white hover:bg-[#F9FAFB] text-[#101828]';
            if (hasSubmittedCurrent) {
              if (isCorrectOption) {
                optionClasses = 'border-[#059669] bg-[#ECFDF3] text-[#065F46]';
              } else if (isSelected) {
                optionClasses = 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]';
              } else {
                optionClasses = 'border-[#EAECF0] bg-white text-[#667085]';
              }
            } else if (isSelected) {
              optionClasses = 'border-[#254EDB] bg-[#EEF2FF] text-[#1D3FB8]';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasSubmittedCurrent}
                onClick={() => setSelectedOption(idx)}
                className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm leading-relaxed flex items-start gap-3 transition-colors duration-150 ${optionClasses}`}
              >
                <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span className="flex-1">{opt}</span>
                {hasSubmittedCurrent && isCorrectOption && (
                  <CheckCircle2
                    className="w-4 h-4 text-[#059669] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                )}
                {hasSubmittedCurrent && isSelected && !isCorrectOption && (
                  <XCircle
                    className="w-4 h-4 text-[#DC2626] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Rationale Feedback */}
        {hasSubmittedCurrent && (
          <div className="rounded-xl border border-[#D0D5DD] bg-[#F9FAFB] p-4 space-y-1.5">
            <div className="text-xs font-semibold text-[#101828]">
              {submittedChoice === activeQ.correctIndex
                ? 'Correct · Help Center Rationale'
                : 'Incorrect · Help Center Rationale'}
            </div>
            <p className="text-sm text-[#344054] leading-relaxed">{activeQ.explanation}</p>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          {!hasSubmittedCurrent ? (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleSubmitAnswer}
              className="min-h-[48px] w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#254EDB] hover:bg-[#1D3FB8] disabled:opacity-40 text-white text-sm font-medium transition-colors"
            >
              Check Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="min-h-[48px] w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#101828] hover:bg-[#1D2939] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>
                {currentIdx + 1 < sessionQuestions.length ? 'Next Question' : 'View Results'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
