export type Tab = 'home' | 'moods' | 'verse' | 'saved' | 'journey';

export type MoodKey =
  | 'sad'
  | 'anxious'
  | 'lonely'
  | 'overthinking'
  | 'tired'
  | 'lost'
  | 'unmotivated'
  | 'happy'
  | 'grateful'
  | 'hopeful';

export interface VerseData {
  id: string;
  mood: MoodKey;
  verse: string;
  reference: string;
  version: 'KJV';
  reflection: string;
  prayer: string;
}

export interface SavedVerse {
  id: string;
  verseId: string;
  verse: string;
  reference: string;
  mood: MoodKey;
  savedAt: string; // ISO date string
  reflection: string;
  prayer: string;
}

export interface MoodEntry {
  id: string;
  mood: MoodKey;
  date: string;  // YYYY-MM-DD
  note?: string;
  verseReference?: string;
}
