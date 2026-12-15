export type CertTrackId = 'associate' | 'developer' | 'architect';

export type SupportSectionId =
  | 'general-use'
  | 'plans-billing'
  | 'team-enterprise'
  | 'identity-management'
  | 'claude-cowork'
  | 'claude-code'
  | 'claude-desktop'
  | 'claude-mobile'
  | 'claude-api'
  | 'connectors'
  | 'claude-chrome'
  | 'claude-education'
  | 'privacy-legal'
  | 'safeguards'
  | 'cloud-providers';

export type AppTab = 'modules' | 'tracks' | 'flashcards' | 'quiz';

export interface StudySubArticle {
  title: string;
  body: string;
  bullets?: string[];
}

export interface StudySpecRow {
  label: string;
  value: string;
  detail: string;
}

export interface StudyCollection {
  id: string;
  sectionId: SupportSectionId;
  title: string;
  supportHeader: string;
  summary: string;
  studyMinutes: number;
  tracks: CertTrackId[];
  articles: StudySubArticle[];
  specs?: StudySpecRow[];
  workflows?: string[];
  keyConcepts: string[];
  examFocus: string;
  codeOrConfig?: {
    label: string;
    snippet: string;
  };
  officialUrl: string;
}

export interface SupportSection {
  id: SupportSectionId;
  indexLabel: string;
  title: string;
  description: string;
  supportUrl: string;
  collections: StudyCollection[];
}

export interface ExamDomain {
  id: string;
  title: string;
  weightPercent: number;
  summary: string;
  mappedSectionIds: SupportSectionId[];
  keySkills: string[];
}

export interface CertificationTrack {
  id: CertTrackId;
  code: string;
  title: string;
  audience: string;
  format: string;
  passingScore: string;
  duration: string;
  validity: string;
  overview: string;
  domains: ExamDomain[];
}

export interface Flashcard {
  id: string;
  sectionId: SupportSectionId;
  tracks: CertTrackId[];
  collectionTitle: string;
  prompt: string;
  answer: string;
  examTip: string;
}

export interface QuizQuestion {
  id: string;
  sectionId: SupportSectionId;
  tracks: CertTrackId[];
  collectionTitle: string;
  scenario: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudyProgress {
  masteredCollections: string[];
  masteredFlashcards: string[];
  reviewFlashcards: string[];
  checkedObjectives: string[];
  bestQuizScore: number | null;
  quizzesCompleted: number;
  lastSectionId: SupportSectionId;
  lastCollectionId: string;
}
