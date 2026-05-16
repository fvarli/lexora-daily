export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy';

export interface ReviewItem {
  id: string;
  savedWordId: string;
  due: string;
  state: 'new' | 'learning' | 'review' | 'relearning';
  stability: number;
  difficulty: number;
  lapses: number;
}

export interface ReviewHistory {
  id: string;
  reviewItemId: ReviewItem['id'];
  grade: ReviewGrade;
  reviewedAt: string;
  elapsedSeconds: number;
}

export interface ReviewQueue {
  ownerId: string;
  ownerKind: 'user' | 'guest_session';
  generatedAt: string;
  dueItems: readonly ReviewItem['id'][];
}
