export interface LanguageProfile {
  id: string;
  userId: string | null;
  guestSessionId: string | null;
  nativeLanguage: string;
  targetLanguage: string;
  cefrLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | null;
  createdAt: string;
  updatedAt: string;
}
