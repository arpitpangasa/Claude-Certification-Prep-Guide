import { ArrowRight, CheckSquare, Square } from 'lucide-react';
import { useState } from 'react';
import { CERT_TRACKS, RETAKE_POLICY } from '../data/certTracks';
import { SUPPORT_SECTIONS } from '../data/supportCurriculum';
import { CertTrackId, SupportSectionId } from '../types/study';

interface ExamTracksViewProps {
  checkedObjectives: string[];
  onToggleObjective: (objectiveId: string) => void;
  onOpenSection: (sectionId: SupportSectionId) => void;
  onStartTrackQuiz: (trackId: CertTrackId) => void;
}

export function ExamTracksView({
  checkedObjectives,
  onToggleObjective,
  onOpenSection,
  onStartTrackQuiz,
}: ExamTracksViewProps) {
  const [selectedTrackId, setSelectedTrackId] = useState<CertTrackId>('architect');

  const track = CERT_TRACKS.find((t) => t.id === selectedTrackId) || CERT_TRACKS[0];

  const allObjectiveIds = track.domains.flatMap((d) =>
    d.keySkills.map((_, idx) => `${d.id}-${idx}`)
  );
  const completedCount = allObjectiveIds.filter((id) =>
    checkedObjectives.includes(id)
  ).length;
  const readinessPct =
    allObjectiveIds.length > 0
      ? Math.round((completedCount / allObjectiveIds.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header & Track Selector */}
      <section className="rounded-2xl bg-white border border-[#E4E7EC] p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#475467]">
              Claude Certification Program · Official Role Blueprints
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#101828]">
              Exam Tracks & Domain Weights
            </h1>
          </div>

          <div
            role="group"
            aria-label="Select certification track"
            className="flex items-center gap-1 p-1 bg-[#F2F4F7] rounded-xl overflow-x-auto"
          >
            {CERT_TRACKS.map((item) => {
              const active = item.id === selectedTrackId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedTrackId(item.id)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-all duration-150 ${
                    active
                      ? 'bg-white text-[#101828] shadow-xs'
                      : 'text-[#475467] hover:text-[#101828]'
                  }`}
                >
                  {item.title.replace('Claude Certified ', '')}
                </button>
              );
            })}
          </div>
        </div>

        {/* Track Overview & Tabular Logistics */}
        <div className="pt-5 border-t border-[#EAECF0] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono text-[#254EDB] font-medium">
              {track.code} · {track.audience}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#101828]">
              {track.title}
            </h2>
            <p className="text-sm sm:text-base text-[#344054] leading-relaxed">
              {track.overview}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartTrackQuiz(track.id)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#254EDB] hover:bg-[#1D3FB8] text-white text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors"
              >
                <span>Practice {track.title.replace('Claude Certified ', '')} Questions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-[#475467] tabular-nums">
                Checklist progress: {completedCount}/{allObjectiveIds.length} ({readinessPct}%)
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3 rounded-xl border border-[#E4E7EC] bg-[#F9FAFB] p-4">
            <div>
              <div className="text-xs text-[#667085]">Passing Score</div>
              <div className="text-base font-semibold text-[#101828] tabular-nums mt-0.5">
                {track.passingScore}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#667085]">Duration</div>
              <div className="text-base font-semibold text-[#101828] tabular-nums mt-0.5">
                {track.duration}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#667085]">Validity</div>
              <div className="text-base font-semibold text-[#101828] tabular-nums mt-0.5">
                {track.validity}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#667085]">Delivery</div>
              <div className="text-sm font-medium text-[#101828] mt-0.5">
                Pearson VUE / OnVUE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Domain Weight Breakdown & Interactive Study Checklist */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4 px-1">
          <h3 className="font-display text-lg font-semibold text-[#101828]">
            Exam Domains & Mapped Help Center Sections
          </h3>
          <span className="text-xs text-[#475467] tabular-nums">
            100% total weighting
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {track.domains.map((domain) => (
            <div
              key={domain.id}
              className="rounded-2xl bg-white border border-[#E4E7EC] p-5 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="font-display text-base font-semibold text-[#101828]">
                    {domain.title}
                  </h4>
                  <span className="font-mono text-sm font-semibold text-[#254EDB] tabular-nums shrink-0">
                    {domain.weightPercent}%
                  </span>
                </div>

                {/* Weight bar */}
                <div className="h-1.5 w-full rounded-full bg-[#EAECF0] overflow-hidden">
                  <div
                    className="h-full bg-[#254EDB] rounded-full"
                    style={{ width: `${domain.weightPercent}%` }}
                  />
                </div>

                <p className="text-sm text-[#475467] leading-relaxed">{domain.summary}</p>

                <ul className="space-y-2 pt-1">
                  {domain.keySkills.map((skill, idx) => {
                    const objId = `${domain.id}-${idx}`;
                    const checked = checkedObjectives.includes(objId);
                    return (
                      <li key={objId}>
                        <button
                          type="button"
                          onClick={() => onToggleObjective(objId)}
                          className="w-full min-h-[40px] py-1.5 text-left flex items-start gap-2.5 text-sm text-[#344054] hover:text-[#101828]"
                        >
                          {checked ? (
                            <CheckSquare
                              className="w-4 h-4 text-[#059669] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              className="w-4 h-4 text-[#98A2B3] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className={checked ? 'line-through text-[#667085]' : ''}>
                            {skill}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#EAECF0] flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#667085]">Study in Help Center:</span>
                {domain.mappedSectionIds.map((secId) => {
                  const sec = SUPPORT_SECTIONS.find((s) => s.id === secId);
                  if (!sec) return null;
                  return (
                    <button
                      key={secId}
                      type="button"
                      onClick={() => onOpenSection(secId)}
                      className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#F2F4F7] hover:bg-[#E4E7EC] text-xs font-medium text-[#101828] whitespace-nowrap transition-colors"
                    >
                      {sec.indexLabel}. {sec.title}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Retake Policy & Logistics */}
      <section className="rounded-2xl bg-white border border-[#E4E7EC] p-5 sm:p-6">
        <h3 className="font-display text-base font-semibold text-[#101828] mb-3">
          Exam Retake Policy & Registration Notes
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-[#EAECF0]">
          {RETAKE_POLICY.map((item) => (
            <div key={item.attempt}>
              <div className="text-xs text-[#667085]">{item.attempt}</div>
              <div className="text-sm font-semibold text-[#101828] tabular-nums mt-0.5">
                {item.wait}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#475467] mt-4 leading-relaxed">
          Official registration typically routes through the Anthropic Partner Academy and Pearson
          VUE. Focus study time on the Claude API, Claude Code, MCP, and Help Center governance
          controls—native AWS/GCP IAM policy syntax is outside exam scope.
        </p>
      </section>
    </div>
  );
}
