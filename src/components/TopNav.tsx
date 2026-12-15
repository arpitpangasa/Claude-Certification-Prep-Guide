import { Check, Share2 } from 'lucide-react';
import { AppTab } from '../types/study';

interface TopNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onShareLink: () => void;
  shareCopied: boolean;
}

const NAV_ITEMS: Array<{ id: AppTab; label: string }> = [
  { id: 'modules', label: 'Study Guide' },
  { id: 'tracks', label: 'Exam Tracks' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'quiz', label: 'Practice Exam' },
];

export function TopNav({ activeTab, onSelectTab, onShareLink, shareCopied }: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-13 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => onSelectTab('modules')}
          className="text-left font-display text-lg md:text-xl font-bold tracking-tight text-[#101828] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254EDB] rounded-sm"
        >
          Claude Cert Prep
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475467]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254EDB] ${
                  isActive
                    ? 'border-[#254EDB] text-[#101828] font-semibold'
                    : 'border-transparent text-[#475467] hover:text-[#101828]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onShareLink}
            className="min-h-[40px] md:min-h-[40px] px-3.5 md:px-4 py-2 rounded-lg bg-[#254EDB] hover:bg-[#1D3FB8] active:scale-[0.98] text-white text-xs md:text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254EDB]"
          >
            {shareCopied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>Share Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
