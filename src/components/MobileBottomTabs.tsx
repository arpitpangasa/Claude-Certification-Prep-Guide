import { Award, BookOpen, CheckSquare, Layers } from 'lucide-react';
import { AppTab } from '../types/study';

interface MobileBottomTabsProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

const MOBILE_TABS: Array<{ id: AppTab; label: string; icon: typeof BookOpen }> = [
  { id: 'modules', label: 'Guide', icon: BookOpen },
  { id: 'tracks', label: 'Tracks', icon: Award },
  { id: 'flashcards', label: 'Cards', icon: Layers },
  { id: 'quiz', label: 'Exam', icon: CheckSquare },
];

export function MobileBottomTabs({ activeTab, onSelectTab }: MobileBottomTabsProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E4E7EC] pb-safe"
    >
      <div className="grid grid-cols-4 h-14">
        {MOBILE_TABS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#254EDB] ${
                isActive ? 'text-[#254EDB]' : 'text-[#667085] hover:text-[#101828]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} aria-hidden="true" />
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
