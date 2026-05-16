export interface Word {
  id: string;
  language: string;
  lemma: string;
  normalizedLemma: string;
  partOfSpeech: string | null;
  createdAt: string;
}

export interface WordTranslation {
  id: string;
  wordId: Word['id'];
  targetLanguage: string;
  gloss: string;
  source: 'editorial' | 'machine' | 'community';
}

export interface SavedWord {
  id: string;
  userId: string | null;
  guestSessionId: string | null;
  wordId: Word['id'];
  firstSeenAt: string;
  savedAt: string;
  srs: Record<string, unknown> | null;
}
