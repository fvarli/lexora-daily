export interface ReadingSession {
  id: string;
  userId: string | null;
  guestSessionId: string | null;
  articleId: string;
  startedAt: string;
  endedAt: string | null;
  wordsLookedUp: number;
}

export interface Streak {
  id: string;
  ownerId: string;
  ownerKind: 'user' | 'guest_session';
  currentDays: number;
  longestDays: number;
  lastActiveOn: string;
}

export interface Archetype {
  id: string;
  slug: string;
  title: string;
  description: string;
}

export interface ProgressSnapshot {
  id: string;
  ownerId: string;
  ownerKind: 'user' | 'guest_session';
  takenAt: string;
  archetypeId: Archetype['id'] | null;
  metrics: Record<string, number>;
}
