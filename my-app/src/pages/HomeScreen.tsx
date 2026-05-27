import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Flame, Sparkles, Star } from 'lucide-react';
import type { Tab, MoodEntry } from '../types';
import { getStreakCount } from '../utils/getRandomVerse';
import { FloatingParticles } from '../components/FloatingParticles';

interface HomeScreenProps {
  setActiveTab: (tab: Tab) => void;
  moodLogs: MoodEntry[];
  darkMode: boolean;
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 5)  return 'Still awake?';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 21) return 'Good evening';
  return 'Good night';
}

function formatDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

const HERO_QUOTES = [
  { verse: '"Be still, and know that I am God."',  ref: 'Psalm 46:10' },
  { verse: '"The LORD is my shepherd; I shall not want."', ref: 'Psalm 23:1' },
  { verse: '"Come unto me… and I will give you rest."', ref: 'Matthew 11:28' },
];

export function HomeScreen({ setActiveTab, moodLogs, darkMode }: HomeScreenProps) {
  const streak  = useMemo(() => getStreakCount(moodLogs), [moodLogs]);
  const greeting = useMemo(() => getGreeting(), []);
  const date     = useMemo(() => formatDate(), []);
  const quote    = useMemo(() => HERO_QUOTES[new Date().getDay() % HERO_QUOTES.length], []);

  const totalSessions = moodLogs.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55 }}
      style={{ position: 'relative', minHeight: '100%', paddingBottom: '8px' }}
    >
      <FloatingParticles darkMode={darkMode} />

      {/* ── Date + Greeting ───────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        style={{ textAlign: 'center', paddingTop: '8px', paddingBottom: '24px', position: 'relative', zIndex: 1 }}
      >
        <p style={{
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '1.8px',
          color: 'var(--color-gold)',
          textTransform: 'uppercase',
          marginBottom: '12px',
        }}>
          {date}
        </p>

        <h1 style={{
          fontFamily: 'var(--serif)',
          fontSize: '32px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.15,
          marginBottom: '20px',
        }}>
          {greeting}
        </h1>

        {/* Hero quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          style={{
            background: 'var(--bg-card)',
            borderRadius: '20px',
            border: '1px solid var(--border-light)',
            padding: '18px 20px',
            boxShadow: 'var(--shadow-sm)',
            marginBottom: '20px',
          }}
        >
          <Sparkles size={14} style={{ color: 'var(--color-gold)', marginBottom: '8px' }} />
          <p style={{
            fontFamily: 'var(--serif)',
            fontSize: '15px',
            fontStyle: 'italic',
            color: 'var(--text-primary)',
            lineHeight: 1.55,
            marginBottom: '6px',
          }}>
            {quote.verse}
          </p>
          <p style={{ fontSize: '11px', color: 'var(--color-gold)', fontWeight: 600, letterSpacing: '0.5px' }}>
            — {quote.ref} (KJV)
          </p>
        </motion.div>
      </motion.div>

      {/* ── CTA Card ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        <div style={{
          background: 'linear-gradient(135deg, #2C5261 0%, #1E3A47 100%)',
          borderRadius: '28px',
          padding: '28px 24px 24px',
          textAlign: 'center',
          marginBottom: '16px',
          boxShadow: '0 16px 40px rgba(44, 82, 97, 0.28)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Glow blob */}
          <div style={{
            position: 'absolute',
            top: '-40px',
            right: '-40px',
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            background: 'rgba(209,167,58,0.18)',
            filter: 'blur(48px)',
            pointerEvents: 'none',
          }} />

          <Star size={24} style={{ color: 'var(--color-gold)', marginBottom: '12px' }} />

          <h2 style={{
            fontFamily: 'var(--serif)',
            fontSize: '20px',
            fontWeight: 700,
            color: 'white',
            marginBottom: '8px',
            lineHeight: 1.25,
          }}>
            How are you feeling today?
          </h2>
          <p style={{
            fontSize: '12.5px',
            color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.55,
            marginBottom: '22px',
            maxWidth: '260px',
            margin: '0 auto 22px',
          }}>
            Let God speak to your heart through His Word — a verse matched to exactly where you are right now.
          </p>

          <button
            className="btn-primary"
            onClick={() => setActiveTab('moods')}
            style={{ maxWidth: '240px', margin: '0 auto' }}
          >
            <BookOpen size={15} />
            Find My Verse
          </button>
        </div>

        {/* ── Stats Row ──────────────────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              background: 'var(--bg-card)',
              borderRadius: '20px',
              border: '1px solid var(--border-light)',
              padding: '16px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <Flame size={18} style={{ color: 'var(--color-gold)', marginBottom: '6px' }} />
            <div style={{ fontFamily: 'var(--serif)', fontSize: '26px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
              {streak}
            </div>
            <div style={{ fontSize: '10px', letterSpacing: '0.8px', color: 'var(--text-secondary)', marginTop: '4px', textTransform: 'uppercase' }}>
              Day Streak
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{
              background: 'var(--bg-card)',
              borderRadius: '20px',
              border: '1px solid var(--border-light)',
              padding: '16px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <BookOpen size={18} style={{ color: 'var(--color-gold)', marginBottom: '6px' }} />
            <div style={{ fontFamily: 'var(--serif)', fontSize: '26px', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1 }}>
              {totalSessions}
            </div>
            <div style={{ fontSize: '10px', letterSpacing: '0.8px', color: 'var(--text-secondary)', marginTop: '4px', textTransform: 'uppercase' }}>
              Sessions
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Selah meaning ─────────────────────────────────── */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        style={{
          textAlign: 'center',
          fontSize: '12px',
          color: 'var(--text-secondary)',
          lineHeight: 1.65,
          padding: '0 8px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <em style={{ fontFamily: 'var(--serif)', color: 'var(--color-gold)', fontSize: '13px' }}>Selah</em>
        {' '}— a Hebrew word meaning{' '}
        <em>"pause and reflect."</em>
        {' '}Take a moment to be still with God.
      </motion.p>
    </motion.div>
  );
}
