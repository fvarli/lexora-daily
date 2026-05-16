export interface Insight {
  id: string;
  ownerId: string;
  ownerKind: 'user' | 'guest_session';
  kind: 'reading_pattern' | 'retention' | 'suggestion';
  generatedAt: string;
  payload: Record<string, unknown>;
}
