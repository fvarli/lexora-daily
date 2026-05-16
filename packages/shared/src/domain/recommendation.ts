export interface Recommendation {
  id: string;
  ownerId: string;
  ownerKind: 'user' | 'guest_session';
  kind: 'article' | 'collection' | 'topic';
  targetId: string;
  rank: number;
  score: number;
  generatedAt: string;
  expiresAt: string;
}
