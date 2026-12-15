import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Search,
  Share2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SUPPORT_SECTIONS } from '../data/supportCurriculum';
import { CertTrackId, StudyCollection, SupportSectionId } from '../types/study';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface StudyModulesViewProps {
  selectedSectionId: SupportSectionId;
  selectedCollectionId: string;
  trackFilter: CertTrackId | 'all';
  masteredCollections: string[];
  onSelectTopic: (sectionId: SupportSectionId, collectionId: string) => void;
  onChangeTrackFilter: (track: CertTrackId | 'all') => void;
  onToggleMastered: (collectionId: string) => void;
  onJumpToQuizSection: (sectionId: SupportSectionId) => void;
  onShareTopic: (sectionId: SupportSectionId, collectionId: string, title: string) => void;
}

const TRACK_LABELS: Record<CertTrackId, string> = {
  associate: 'Associate',
  developer: 'Developer',
  architect: 'Architect',
};

const TRACK_FILTERS: Array<{ id: CertTrackId | 'all'; label: string }> = [
  { id: 'all', label: 'All Tracks' },
  { id: 'associate', label: 'Associate' },
  { id: 'developer', label: 'Developer' },
  { id: 'architect', label: 'Architect' },
];

export function StudyModulesView({
  selectedCollectionId,
  trackFilter,
  masteredCollections,
  onSelectTopic,
  onChangeTrackFilter,
  onToggleMastered,
  onJumpToQuizSection,
  onShareTopic,
}: StudyModulesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mainTopicFilter, setMainTopicFilter] = useState<SupportSectionId | 'all'>('all');
  const [focusSingleTopic, setFocusSingleTopic] = useState(false);
  const collectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const totalSubTopics = useMemo(
    () => SUPPORT_SECTIONS.reduce((sum, sec) => sum + sec.collections.length, 0),
    []
  );

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUPPORT_SECTIONS.filter(
      (sec) => mainTopicFilter === 'all' || sec.id === mainTopicFilter
    )
      .map((section) => {
        const collections = section.collections.filter((col) => {
          const matchesTrack = trackFilter === 'all' || col.tracks.includes(trackFilter);
          const matchesSearch =
            !q ||
            col.title.toLowerCase().includes(q) ||
            col.summary.toLowerCase().includes(q) ||
            section.title.toLowerCase().includes(q) ||
            col.keyConcepts.some((c) => c.toLowerCase().includes(q)) ||
            col.articles.some(
              (a) =>
                a.title.toLowerCase().includes(q) ||
                a.body.toLowerCase().includes(q) ||
                (a.bullets && a.bullets.some((b) => b.toLowerCase().includes(q)))
            );
          return matchesTrack && matchesSearch;
        });
        return { ...section, collections };
      })
      .filter((sec) => sec.collections.length > 0);
  }, [mainTopicFilter, trackFilter, searchQuery]);

  const flatFilteredCollections = useMemo(
    () =>
      filteredSections.flatMap((sec) =>
        sec.collections.map((col) => ({
          ...col,
          sectionTitle: sec.title,
          sectionIndex: sec.indexLabel,
        }))
      ),
    [filteredSections]
  );

  const displayedCollections = useMemo(() => {
    if (!focusSingleTopic) return flatFilteredCollections;
    const match = flatFilteredCollections.find((c) => c.id === selectedCollectionId);
    return match ? [match] : flatFilteredCollections.slice(0, 1);
  }, [flatFilteredCollections, focusSingleTopic, selectedCollectionId]);

  useEffect(() => {
    if (!selectedCollectionId) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('topic') === selectedCollectionId) {
      const el = collectionRefs.current[selectedCollectionId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [selectedCollectionId]);

  const handleJumpToTopic = (sectionId: SupportSectionId, collectionId: string) => {
    onSelectTopic(sectionId, collectionId);
    window.setTimeout(() => {
      const el = collectionRefs.current[collectionId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  const masteredCount = masteredCollections.length;
  const masteryPct =
    totalSubTopics > 0 ? Math.round((masteredCount / totalSubTopics) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Study Hero & Progress Summary */}
      <section className="rounded-2xl bg-white border border-[#E4E7EC] p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#475467]">
              Complete Help Center Curriculum · support.claude.com/en/
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101828] [text-wrap:balance]">
              Claude Certification Study Manual
            </h1>
            <p className="text-sm sm:text-base text-[#475467] leading-relaxed">
              Every main Help Center collection from Claude through Pro/Max/Ultra, Team &
              Enterprise, Identity, Cowork, Code, Desktop, Mobile, API, Connectors, Chrome,
              Education, Privacy, and Safeguards—broken out into {totalSubTopics} dedicated
              sub-topics.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#EAECF0] shrink-0">
            <div>
              <div className="text-xs text-[#667085]">Mastered</div>
              <div className="text-xl sm:text-2xl font-bold text-[#101828] tabular-nums">
                {masteredCount}
                <span className="text-sm font-medium text-[#667085]">/{totalSubTopics}</span>
              </div>
            </div>
            <div>
              <div className="text-xs text-[#667085]">Readiness</div>
              <div className="text-xl sm:text-2xl font-bold text-[#254EDB] tabular-nums">
                {masteryPct}%
              </div>
            </div>
            <div>
              <div className="text-xs text-[#667085]">Main Modules</div>
              <div className="text-xl sm:text-2xl font-bold text-[#101828] tabular-nums">
                {SUPPORT_SECTIONS.length}
              </div>
            </div>
          </div>
        </div>

        {/* Search, Main Topic Filter & Track Filter */}
        <div className="mt-6 pt-5 border-t border-[#EAECF0] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#667085] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Max plan, SCIM, CLAUDE.md, HIPAA BAA..."
                aria-label="Search all Help Center modules and sub-topics"
                className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-[#D0D5DD] bg-[#F9FAFB] focus:bg-white text-sm text-[#101828] placeholder:text-[#667085] focus:outline-none focus:border-[#254EDB] transition-colors"
              />
            </div>

            <select
              aria-label="Filter by main Help Center module"
              value={mainTopicFilter}
              onChange={(e) =>
                setMainTopicFilter(e.target.value as SupportSectionId | 'all')
              }
              className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D0D5DD] bg-[#F9FAFB] text-sm text-[#101828] focus:outline-none focus:border-[#254EDB]"
            >
              <option value="all">
                All {SUPPORT_SECTIONS.length} Main Modules ({totalSubTopics} topics)
              </option>
              {SUPPORT_SECTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.indexLabel}. {s.title} ({s.collections.length})
                </option>
              ))}
            </select>
          </div>

          <div
            role="group"
            aria-label="Filter by certification track"
            className="flex items-center gap-1 p-1 bg-[#F2F4F7] rounded-xl overflow-x-auto shrink-0"
          >
            {TRACK_FILTERS.map((tf) => {
              const active = trackFilter === tf.id;
              return (
                <button
                  key={tf.id}
                  type="button"
                  onClick={() => onChangeTrackFilter(tf.id)}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ${
                    active
                      ? 'bg-white text-[#101828] shadow-xs'
                      : 'text-[#475467] hover:text-[#101828]'
                  }`}
                >
                  {tf.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Grouped Help Center Index (All 15 Main Modules + All 55 Sub-Topics) */}
      <section aria-label="Help Center Modules and Sub-Topics" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h2 className="text-xs font-semibold text-[#475467] tabular-nums">
            Help Center Index · {filteredSections.length} Main Modules ·{' '}
            {flatFilteredCollections.length} Sub-Topics
          </h2>
          <button
            type="button"
            onClick={() => setFocusSingleTopic((prev) => !prev)}
            className="text-xs font-medium text-[#254EDB] hover:underline whitespace-nowrap"
          >
            {focusSingleTopic
              ? `Show All ${flatFilteredCollections.length} Sub-Topics Together`
              : 'Focus 1 Selected Sub-Topic Only'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredSections.map((section) => {
            const doneInSec = section.collections.filter((c) =>
              masteredCollections.includes(c.id)
            ).length;
            return (
              <div
                key={section.id}
                className="rounded-2xl bg-white border border-[#E4E7EC] overflow-hidden flex flex-col"
              >
                <div className="px-4 py-3.5 bg-[#F9FAFB] border-b border-[#EAECF0] flex items-baseline justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] font-semibold text-[#254EDB]">
                      Module {section.indexLabel}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#101828] truncate">
                      {section.title}
                    </h3>
                  </div>
                  <span className="text-xs text-[#667085] tabular-nums shrink-0">
                    {doneInSec}/{section.collections.length}
                  </span>
                </div>

                <ul className="divide-y divide-[#EAECF0]">
                  {section.collections.map((col, subIdx) => {
                    const isSelected = selectedCollectionId === col.id;
                    const isMastered = masteredCollections.includes(col.id);
                    return (
                      <li key={col.id}>
                        <button
                          type="button"
                          onClick={() => handleJumpToTopic(section.id, col.id)}
                          className={`w-full min-h-[48px] px-4 py-2.5 text-left flex items-center justify-between gap-3 transition-colors ${
                            isSelected
                              ? 'bg-[#EEF2FF]/70'
                              : 'bg-white hover:bg-[#F9FAFB]'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div
                              className={`text-sm font-medium truncate ${
                                isSelected ? 'text-[#1D3FB8] font-semibold' : 'text-[#101828]'
                              }`}
                            >
                              {section.indexLabel}.{subIdx + 1} {col.title}
                            </div>
                            <div className="text-[11px] text-[#667085] tabular-nums">
                              {col.studyMinutes}m · {col.tracks.map((t) => TRACK_LABELS[t]).join(' / ')}
                            </div>
                          </div>
                          {isMastered ? (
                            <CheckCircle2
                              className="w-4 h-4 text-[#059669] shrink-0"
                              aria-label="Mastered"
                            />
                          ) : (
                            <ArrowRight
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSelected ? 'text-[#254EDB]' : 'text-[#98A2B3]'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Uncondensed Study Stream */}
      {displayedCollections.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E4E7EC] p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-[#101828]">No matching sub-topics</p>
          <p className="text-xs text-[#475467]">
            Clear your search or switch the main module and track filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setMainTopicFilter('all');
              onChangeTrackFilter('all');
            }}
            className="min-h-[44px] px-4 py-2 text-xs font-medium text-[#254EDB] hover:underline"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {displayedCollections.map(
            (
              col: StudyCollection & { sectionTitle: string; sectionIndex: string },
              idx: number
            ) => {
              const isMastered = masteredCollections.includes(col.id);
              const showDiagram =
                idx === 0 || displayedCollections[idx - 1]?.sectionId !== col.sectionId;

              return (
                <div key={col.id} className="space-y-4">
                  {showDiagram && (
                    <div className="space-y-2 pt-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                        <span className="text-xs font-semibold text-[#475467]">
                          Module {col.sectionIndex} Architecture · {col.sectionTitle}
                        </span>
                        <button
                          type="button"
                          onClick={() => onJumpToQuizSection(col.sectionId)}
                          className="text-xs font-medium text-[#254EDB] inline-flex items-center gap-1 hover:underline"
                        >
                          <span>Quiz {col.sectionTitle}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <ArchitectureDiagram sectionId={col.sectionId} />
                    </div>
                  )}

                  <article
                    ref={(el) => {
                      collectionRefs.current[col.id] = el;
                    }}
                    className="scroll-mt-20 rounded-2xl bg-white border border-[#E4E7EC] p-5 sm:p-7 space-y-6"
                  >
                    {/* Sub-Topic Header */}
                    <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#EAECF0]">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#475467]">
                          <span className="font-mono font-semibold text-[#254EDB] tabular-nums">
                            Module {col.sectionIndex}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{col.supportHeader}</span>
                          <span aria-hidden="true">·</span>
                          <span>{col.studyMinutes} min study</span>
                          <span aria-hidden="true">·</span>
                          <span>{col.tracks.map((t) => TRACK_LABELS[t]).join(' / ')}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101828]">
                          {col.title}
                        </h3>

                        <p className="text-sm sm:text-base text-[#344054] leading-relaxed max-w-3xl">
                          {col.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onShareTopic(col.sectionId, col.id, col.title)}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D0D5DD] bg-white hover:bg-[#F9FAFB] text-xs font-medium text-[#344054] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Share</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleMastered(col.id)}
                          className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                            isMastered
                              ? 'bg-[#ECFDF3] text-[#065F46] border border-[#A6F4C5]'
                              : 'bg-[#F2F4F7] hover:bg-[#E4E7EC] text-[#101828]'
                          }`}
                        >
                          {isMastered ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              <span>Mastered</span>
                            </>
                          ) : (
                            <>
                              <Circle className="w-4 h-4 text-[#667085]" aria-hidden="true" />
                              <span>Mark Mastered</span>
                            </>
                          )}
                        </button>
                      </div>
                    </header>

                    {/* Detailed Help Center Sub-Articles */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#475467]">
                        <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Help Center Guides ({col.articles.length})</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {col.articles.map((article, aIdx) => (
                          <div
                            key={aIdx}
                            className="rounded-xl border border-[#EAECF0] bg-[#F9FAFB] p-4 sm:p-5 space-y-2.5"
                          >
                            <h4 className="font-display text-sm sm:text-base font-semibold text-[#101828]">
                              {article.title}
                            </h4>
                            <p className="text-sm text-[#344054] leading-relaxed">
                              {article.body}
                            </p>
                            {article.bullets && article.bullets.length > 0 && (
                              <ul className="space-y-1.5 pt-1">
                                {article.bullets.map((b, bIdx) => (
                                  <li
                                    key={bIdx}
                                    className="flex items-start gap-2 text-xs sm:text-sm text-[#475467] leading-relaxed"
                                  >
                                    <span className="text-[#254EDB] font-bold mt-0.5 shrink-0">
                                      ·
                                    </span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Official Specs & Limits Table */}
                    {col.specs && col.specs.length > 0 && (
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-semibold text-[#475467]">
                          Official Limits, Tiers & Reference Specs
                        </h4>
                        <div className="rounded-xl border border-[#E4E7EC] overflow-hidden">
                          <div className="divide-y divide-[#EAECF0]">
                            {col.specs.map((spec, sIdx) => (
                              <div
                                key={sIdx}
                                className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline bg-white"
                              >
                                <div className="sm:col-span-3 text-xs font-medium text-[#475467]">
                                  {spec.label}
                                </div>
                                <div className="sm:col-span-3 font-mono text-xs sm:text-sm font-semibold text-[#101828] tabular-nums">
                                  {spec.value}
                                </div>
                                <div className="sm:col-span-6 text-xs text-[#475467]">
                                  {spec.detail}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step-by-Step Operational Workflow */}
                    {col.workflows && col.workflows.length > 0 && (
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-semibold text-[#475467]">
                          Step-by-Step Workflow
                        </h4>
                        <ol className="space-y-2">
                          {col.workflows.map((step, wIdx) => (
                            <li
                              key={wIdx}
                              className="flex items-start gap-3 text-sm text-[#344054] leading-relaxed"
                            >
                              <span className="font-mono text-xs font-semibold text-[#254EDB] mt-0.5 tabular-nums shrink-0">
                                0{wIdx + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {/* Key Takeaways & Exam Focus */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="rounded-xl border border-[#EAECF0] bg-white p-4 space-y-2">
                        <h4 className="text-xs font-semibold text-[#101828]">
                          Key Certification Takeaways
                        </h4>
                        <ul className="space-y-2">
                          {col.keyConcepts.map((kc, kIdx) => (
                            <li
                              key={kIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#344054] leading-relaxed"
                            >
                              <span className="font-mono text-xs text-[#254EDB] mt-0.5 shrink-0">
                                •
                              </span>
                              <span>{kc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-[#D0D5DD] bg-[#F9FAFB] p-4 space-y-2">
                        <h4 className="text-xs font-semibold text-[#101828]">
                          Exam Trap & Decision Rule
                        </h4>
                        <p className="text-xs sm:text-sm text-[#344054] leading-relaxed">
                          {col.examFocus}
                        </p>
                        <div className="pt-1">
                          <a
                            href={col.officialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#254EDB] hover:underline"
                          >
                            <span>Verify on support.claude.com/en/</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Optional CLI / JSON / API Snippet */}
                    {col.codeOrConfig && (
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-[#475467]">
                          {col.codeOrConfig.label}
                        </div>
                        <pre className="rounded-xl bg-[#101828] text-[#F9FAFB] p-4 text-xs sm:text-[13px] leading-relaxed overflow-x-auto font-mono">
                          <code>{col.codeOrConfig.snippet}</code>
                        </pre>
                      </div>
                    )}
                  </article>
                </div>
              );
            }
          )}
        </div>
      )}
    </div>
  );
}
