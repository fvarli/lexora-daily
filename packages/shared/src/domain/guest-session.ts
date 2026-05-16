export interface GuestSession {
  id: string;
  deviceFingerprint: string | null;
  createdAt: string;
  lastSeenAt: string;
  convertedUserId: string | null;
}

export interface ConversionTrigger {
  id: string;
  guestSessionId: GuestSession['id'];
  kind: 'soft_sync_warning' | 'streak_milestone' | 'review_due_threshold';
  firedAt: string;
  resolvedAt: string | null;
}
