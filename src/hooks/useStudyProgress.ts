import { useCallback, useEffect, useState } from 'react';
import { AppTab, CertTrackId, StudyProgress, SupportSectionId } from '../types/study';

const STORAGE_KEY = 'claude-cert-prep-progress-v1';

const DEFAULT_PROGRESS: StudyProgress = {
  masteredCollections: [],
  masteredFlashcards: [],
  reviewFlashcards: [],
  checkedObjectives: [],
  bestQuizScore: null,
  quizzesCompleted: 0,
  lastSectionId: 'general-use',
  lastCollectionId: 'get-started-claude',
};

function loadInitialProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      masteredCollections: Array.isArray(parsed.masteredCollections)
        ? parsed.masteredCollections
        : [],
      masteredFlashcards: Array.isArray(parsed.masteredFlashcards)
        ? parsed.masteredFlashcards
        : [],
      reviewFlashcards: Array.isArray(parsed.reviewFlashcards) ? parsed.reviewFlashcards : [],
      checkedObjectives: Array.isArray(parsed.checkedObjectives)
        ? parsed.checkedObjectives
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export interface UrlNavState {
  tab: AppTab;
  sectionId: SupportSectionId;
  collectionId: string;
  trackFilter: CertTrackId | 'all';
}

const VALID_TABS: AppTab[] = ['modules', 'tracks', 'flashcards', 'quiz'];
const VALID_SECTIONS: SupportSectionId[] = [
  'general-use',
  'plans-billing',
  'team-enterprise',
  'identity-management',
  'claude-cowork',
  'claude-code',
  'claude-desktop',
  'claude-mobile',
  'claude-api',
  'connectors',
  'claude-chrome',
  'claude-education',
  'privacy-legal',
  'safeguards',
  'cloud-providers',
];
const VALID_TRACKS: Array<CertTrackId | 'all'> = ['all', 'associate', 'developer', 'architect'];

export function readUrlState(fallback: StudyProgress): UrlNavState {
  const params = new URLSearchParams(window.location.search);
  const tabParam = params.get('tab') as AppTab | null;
  const sectionParam = params.get('section') as SupportSectionId | null;
  const collectionParam = params.get('topic');
  const trackParam = params.get('track') as CertTrackId | 'all' | null;

  return {
    tab: tabParam && VALID_TABS.includes(tabParam) ? tabParam : 'modules',
    sectionId:
      sectionParam && VALID_SECTIONS.includes(sectionParam)
        ? sectionParam
        : fallback.lastSectionId,
    collectionId: collectionParam || fallback.lastCollectionId,
    trackFilter: trackParam && VALID_TRACKS.includes(trackParam) ? trackParam : 'all',
  };
}

export function writeUrlState(state: UrlNavState) {
  const params = new URLSearchParams();
  params.set('tab', state.tab);
  if (state.tab === 'modules') {
    params.set('section', state.sectionId);
    params.set('topic', state.collectionId);
  }
  if (state.trackFilter !== 'all') {
    params.set('track', state.trackFilter);
  }
  const nextUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, '', nextUrl);
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleCollectionMastered = useCallback((collectionId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredCollections.includes(collectionId);
      return {
        ...prev,
        masteredCollections: exists
          ? prev.masteredCollections.filter((id) => id !== collectionId)
          : [...prev.masteredCollections, collectionId],
      };
    });
  }, []);

  const markFlashcard = useCallback((cardId: string, status: 'mastered' | 'review') => {
    setProgress((prev) => {
      const mastered = prev.masteredFlashcards.filter((id) => id !== cardId);
      const review = prev.reviewFlashcards.filter((id) => id !== cardId);
      if (status === 'mastered') {
        mastered.push(cardId);
      } else {
        review.push(cardId);
      }
      return {
        ...prev,
        masteredFlashcards: mastered,
        reviewFlashcards: review,
      };
    });
  }, []);

  const resetFlashcardProgress = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      masteredFlashcards: [],
      reviewFlashcards: [],
    }));
  }, []);

  const toggleObjective = useCallback((objectiveId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedObjectives.includes(objectiveId);
      return {
        ...prev,
        checkedObjectives: exists
          ? prev.checkedObjectives.filter((id) => id !== objectiveId)
          : [...prev.checkedObjectives, objectiveId],
      };
    });
  }, []);

  const recordQuizScore = useCallback((percentScore: number) => {
    setProgress((prev) => ({
      ...prev,
      quizzesCompleted: prev.quizzesCompleted + 1,
      bestQuizScore:
        prev.bestQuizScore === null
          ? percentScore
          : Math.max(prev.bestQuizScore, percentScore),
    }));
  }, []);

  const setLastTopic = useCallback((sectionId: SupportSectionId, collectionId: string) => {
    setProgress((prev) => ({
      ...prev,
      lastSectionId: sectionId,
      lastCollectionId: collectionId,
    }));
  }, []);

  return {
    progress,
    toggleCollectionMastered,
    markFlashcard,
    resetFlashcardProgress,
    toggleObjective,
    recordQuizScore,
    setLastTopic,
  };
}
