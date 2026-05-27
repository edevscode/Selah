import { bibleVerses } from '../data/bibleVerses';
import type { MoodKey, VerseData, MoodEntry } from '../types';

/**
 * Returns a random KJV verse for the given mood.
 * Avoids immediate repetition when `lastVerseId` is provided.
 */
export function getRandomVerse(mood: MoodKey, lastVerseId?: string): VerseData {
  const pool = bibleVerses.filter(v => v.mood === mood);

  if (pool.length === 0) {
    // Fallback — should never happen with complete data
    return bibleVerses[0];
  }

  // Exclude the last-shown verse so the user sees something new
  const candidates = pool.length > 1 && lastVerseId
    ? pool.filter(v => v.id !== lastVerseId)
    : pool;

  const idx = Math.floor(Math.random() * candidates.length);
  return candidates[idx];
}

/**
 * Calculates the current consecutive-day streak from mood logs.
 * Each calendar day counts once regardless of how many entries it has.
 */
export function getStreakCount(moodLogs: MoodEntry[]): number {
  if (moodLogs.length === 0) return 0;

  // Unique YYYY-MM-DD date strings, sorted newest-first
  const uniqueDates = [...new Set(moodLogs.map(l => l.date))].sort().reverse();

  const todayStr = toDateStr(new Date());
  const yesterdayStr = toDateStr(addDays(new Date(), -1));

  // Streak must include today or yesterday to be active
  if (uniqueDates[0] !== todayStr && uniqueDates[0] !== yesterdayStr) return 0;

  let streak = 0;
  let expected = uniqueDates[0] === todayStr ? new Date() : addDays(new Date(), -1);

  for (const dateStr of uniqueDates) {
    if (dateStr === toDateStr(expected)) {
      streak++;
      expected = addDays(expected, -1);
    } else {
      break;
    }
  }

  return streak;
}

/** Formats a Date to YYYY-MM-DD */
export function toDateStr(date: Date): string {
  return date.toISOString().split('T')[0];
}

/** Returns a new Date offset by `days` */
function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/** Generates a lightweight unique id (no external deps) */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}
