export interface User {
  id: string;
  email: string;
  displayName: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationPreference {
  id: string;
  userId: User['id'];
  channel: 'push' | 'email';
  topic: string;
  enabled: boolean;
  updatedAt: string;
}
