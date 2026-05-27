import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Flame, CalendarDays, PenLine, CloudRain, Wind, UserX,
  Brain, Moon, Compass, BatteryLow, Sun, Heart, Sunrise,
} from 'lucide-react';
import type { Tab, MoodKey, MoodEntry } from '../types';
import { getStreakCount, generateId, toDateStr } from '../utils/getRandomVerse';
import { MOOD_META } from '../data/bibleVerses';

// ─── Icon map ───────────────────────────────────────────────────────────────

const MOOD_ICONS: Record<MoodKey, React.ElementType> = {
  sad:          CloudRain,
  anxious:      Wind,
  lonely:       UserX,
  overthinking: Brain,
  tired:        Moon,
  lost:         Compass,
  unmotivated:  BatteryLow,
  happy:        Sun,
  grateful:     Heart,
  hopeful:      Sunrise,
};

const MOOD_KEYS: MoodKey[] = [
  'sad','anxious','lonely','overthinking','tired',
  'lost','unmotivated','happy','grateful','hopeful',
];

interface JourneyScreenProps {
  moodLogs: MoodEntry[];
  setMoodLogs: React.Dispatch<React.SetStateAction<MoodEntry[]>>;
  setActiveTab: (tab: Tab) => void;
  showToast: (msg: string) => void;
}

// Build array of the last 28 calendar days for the mini calendar
function buildCalendarDays(entries: MoodEntry[]): { date: string; mood?: MoodKey; isToday: boolean }[] {
  const days: { date: string; mood?: MoodKey; isToday: boolean }[] = [];
  const today = new Date();
  const todayStr = toDateStr(today);

  for (let i = 27; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const str = toDateStr(d);
    const entry = entries.find(e => e.date === str);
    days.push({ date: str, mood: entry?.mood, isToday: str === todayStr });
  }
  return days;
}

export function JourneyScreen({ moodLogs, setMoodLogs, setActiveTab, showToast }: JourneyScreenProps) {
  const [selectedMood, setSelectedMood] = useState<MoodKey | null>(null);
  const [note, setNote] = useState('');

  const streak  = useMemo(() => getStreakCount(moodLogs), [moodLogs]);
  const calDays = useMemo(() => buildCalendarDays(moodLogs), [moodLogs]);
  const recent  = useMemo(() => [...moodLogs].reverse().slice(0, 8), [moodLogs]);

  const handleLogMood = () => {
    if (!selectedMood) { showToast('Choose a mood to log.'); return; }
    const today = toDateStr(new Date());
    const alreadyToday = moodLogs.some(e => e.date === today && e.mood === selectedMood);
    if (alreadyToday) { showToast('Already logged today!'); return; }
    setMoodLogs(prev => [...prev, {
      id: generateId(),
      mood: selectedMood,
      date: today,
      note: note.trim() || undefined,
    }]);
    showToast('Mood logged');
    setNote('');
    setSelectedMood(null);
  };

  return (
    <motion.div
      className="journey-dashboard"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="page-intro">
        <h2 className="page-title">My Journey</h2>
        <p className="page-subtitle">
          Track your spiritual walk day by day. Every step with God counts.
        </p>
      </div>

      {/*
        journey-two-col:
          - Mobile / Tablet : single column (stacked)
          - Desktop 1024px+ : two equal columns (CSS class defined in index.css)
      */}
      <div className="journey-two-col">

        {/* ── LEFT COLUMN: Streak + Log Mood ─────────────── */}
        <div>

          {/* Streak card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              background: streak > 0
                ? 'linear-gradient(135deg, #2C5261 0%, #1E3A47 100%)'
                : 'var(--bg-card)',
              borderRadius: '24px',
              border: '1px solid var(--border-light)',
              padding: '22px',
              textAlign: 'center',
              marginBottom: '16px',
              boxShadow: streak > 0 ? '0 12px 30px rgba(44,82,97,0.22)' : 'var(--shadow-sm)',
            }}
          >
            <Flame size={28} style={{ color: 'var(--color-gold)', marginBottom: '8px' }} />
            <div style={{
              fontFamily: 'var(--serif)',
              fontSize: '48px',
              fontWeight: 700,
              color: streak > 0 ? 'white' : 'var(--text-primary)',
              lineHeight: 1,
              marginBottom: '6px',
            }}>
              {streak}
            </div>
            <div style={{
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '1.5px',
              color: streak > 0 ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)',
              textTransform: 'uppercase',
              marginBottom: streak > 0 ? '4px' : 0,
            }}>
              Day Streak
            </div>
            {streak === 0 && (
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                Open a verse today to start your streak!
              </p>
            )}
            {streak > 0 && (
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)', marginTop: '2px' }}>
                Keep going -- you are building something beautiful.
              </p>
            )}
          </motion.div>

          {/* Log mood */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="log-mood-section"
          >
            <p className="section-subtitle">Log Today&apos;s Mood</p>

            <div className="log-mood-grid">
              {MOOD_KEYS.map(key => {
                const Icon = MOOD_ICONS[key];
                const meta = MOOD_META[key];
                return (
                  <button
                    key={key}
                    className={`log-mood-btn ${selectedMood === key ? 'selected' : ''}`}
                    onClick={() => setSelectedMood(prev => prev === key ? null : key)}
                  >
                    <Icon
                      className="log-mood-btn-icon"
                      size={18}
                      style={{ color: selectedMood === key ? meta.color : undefined }}
                    />
                    <span className="log-mood-btn-name">{meta.label}</span>
                  </button>
                );
              })}
            </div>

            <textarea
              className="journal-textarea"
              placeholder="Add a short note (optional)..."
              value={note}
              onChange={e => setNote(e.target.value)}
              maxLength={200}
            />

            <button className="btn-primary" onClick={handleLogMood}>
              <PenLine size={15} />
              Log My Mood
            </button>

            <button
              className="btn-secondary"
              style={{ width: '100%', marginTop: '10px' }}
              onClick={() => setActiveTab('moods')}
            >
              Or find a verse for this mood
            </button>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN: Calendar + Recent History ──────── */}
        <div>

          {/* 28-day calendar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="journey-calendar-card"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <CalendarDays size={16} style={{ color: 'var(--color-gold)' }} />
              <p className="section-subtitle" style={{ marginBottom: 0 }}>Last 28 Days</p>
            </div>

            <div className="calendar-grid">
              {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
                <div key={d} className="calendar-day-header">{d}</div>
              ))}

              {(() => {
                const firstDayOfWeek = new Date(calDays[0].date + 'T00:00:00').getDay();
                return Array.from({ length: firstDayOfWeek }, (_, i) => (
                  <div key={`pad-${i}`} />
                ));
              })()}

              {calDays.map(day => {
                const meta = day.mood ? MOOD_META[day.mood] : null;
                const dayNum = parseInt(day.date.split('-')[2], 10);
                return (
                  <div
                    key={day.date}
                    className={`calendar-day ${day.isToday ? 'today' : ''} ${day.mood ? 'has-entry' : ''}`}
                    title={day.mood
                      ? `${new Date(day.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}: ${MOOD_META[day.mood]?.label}`
                      : undefined}
                  >
                    {dayNum}
                    {meta && (
                      <span className="day-mood-dot" style={{ backgroundColor: meta.color }} />
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Recent History */}
          {recent.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p className="section-subtitle" style={{ marginBottom: '4px', marginTop: '4px' }}>
                Recent Entries
              </p>
              <div className="history-list">
                {recent.map(entry => {
                  const Icon = MOOD_ICONS[entry.mood] ?? Heart;
                  const meta = MOOD_META[entry.mood] ?? { label: entry.mood, color: '#D1A73A' };
                  return (
                    <div key={entry.id} className="history-item">
                      <div className="history-mood-icon" style={{ backgroundColor: `${meta.color}18` }}>
                        <Icon size={16} style={{ color: meta.color }} />
                      </div>
                      <div className="history-details">
                        <div className="history-meta">
                          <span className="history-mood-name">{meta.label}</span>
                          <span className="history-date">
                            {new Date(entry.date + 'T00:00:00').toLocaleDateString('en-US', {
                              month: 'short', day: 'numeric',
                            })}
                          </span>
                        </div>
                        {entry.note && <p className="history-note">{entry.note}</p>}
                        {entry.verseReference && !entry.note && (
                          <p className="history-note">{entry.verseReference}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

        </div>
      </div>{/* end journey-two-col */}
    </motion.div>
  );
}
