import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RefreshCw, Bookmark, BookmarkCheck, ArrowLeft,
  Copy, Share2, BookOpen, Feather,
} from 'lucide-react';
import type { Tab, MoodKey, SavedVerse, MoodEntry } from '../types';
import { getRandomVerse, generateId, toDateStr } from '../utils/getRandomVerse';
import { MOOD_META } from '../data/bibleVerses';

interface VerseScreenProps {
  mood: MoodKey;
  setActiveTab: (tab: Tab) => void;
  savedVerses: SavedVerse[];
  setSavedVerses: React.Dispatch<React.SetStateAction<SavedVerse[]>>;
  setMoodLogs: React.Dispatch<React.SetStateAction<MoodEntry[]>>;
  showToast: (msg: string) => void;
}

export function VerseScreen({
  mood,
  setActiveTab,
  savedVerses,
  setSavedVerses,
  setMoodLogs,
  showToast,
}: VerseScreenProps) {
  const [verseData, setVerseData]   = useState(() => getRandomVerse(mood));
  const [lastId,   setLastId]       = useState(verseData.id);
  const [visible,  setVisible]      = useState(true);
  const [copied,   setCopied]       = useState(false);

  const moodMeta = MOOD_META[mood] ?? { label: mood, color: '#D1A73A' };

  // Log mood visit once per screen mount (not on "another verse")
  useEffect(() => {
    const today = toDateStr(new Date());
    setMoodLogs(prev => {
      // Only one log per day per mood
      const alreadyLogged = prev.some(e => e.date === today && e.mood === mood);
      if (alreadyLogged) return prev;
      return [...prev, {
        id: generateId(),
        mood,
        date: today,
        verseReference: verseData.reference,
      }];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mood]);

  // Is this verse already saved?
  const isSaved = savedVerses.some(v => v.verseId === verseData.id);

  // ── Actions ──────────────────────────────────────────────

  const handleAnotherVerse = useCallback(() => {
    setVisible(false);
    setTimeout(() => {
      const next = getRandomVerse(mood, lastId);
      setVerseData(next);
      setLastId(next.id);
      setVisible(true);
    }, 220);
  }, [mood, lastId]);

  const handleSave = useCallback(() => {
    if (isSaved) {
      setSavedVerses(prev => prev.filter(v => v.verseId !== verseData.id));
      showToast('Removed from favourites.');
    } else {
      const entry: SavedVerse = {
        id: generateId(),
        verseId: verseData.id,
        verse: verseData.verse,
        reference: verseData.reference,
        mood,
        savedAt: new Date().toISOString(),
        reflection: verseData.reflection,
        prayer: verseData.prayer,
      };
      setSavedVerses(prev => [entry, ...prev]);
      showToast('Verse saved to favourites ✦');
    }
  }, [isSaved, verseData, mood, setSavedVerses, showToast]);

  const handleCopy = useCallback(async () => {
    const text = `"${verseData.verse}" — ${verseData.reference} (KJV)\n\nReflection: ${verseData.reflection}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showToast('Verse copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Could not copy — please try manually.');
    }
  }, [verseData, showToast]);

  const handleShare = useCallback(async () => {
    const text = `"${verseData.verse}"\n— ${verseData.reference} (KJV)\n\nReflection: ${verseData.reflection}\n\nShared via Selah 🕊️`;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'A verse for you', text });
      } catch {
        /* user cancelled */
      }
    } else {
      await navigator.clipboard.writeText(text);
      showToast('Verse copied — ready to share!');
    }
  }, [verseData, showToast]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Mood badge */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <span className="daily-bread-badge" style={{ backgroundColor: `${moodMeta.color}18`, color: moodMeta.color }}>
          ✦ &nbsp;{moodMeta.label.toUpperCase()} &nbsp;✦
        </span>
      </div>

      {/* Verse */}
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={verseData.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {/* Quote mark */}
            <div style={{ textAlign: 'center', marginBottom: '4px' }}>
              <BookOpen size={18} style={{ color: 'var(--color-gold)', opacity: 0.6 }} />
            </div>

            <blockquote className="verse-quote-text">
              "{verseData.verse}"
            </blockquote>

            <p className="verse-quote-source">— {verseData.reference} (KJV)</p>

            {/* Reflection + Prayer card */}
            <div className="details-card">
              <div className="details-section">
                <div className="details-section-title">
                  <Feather className="details-section-icon" />
                  Reflection
                </div>
                <p className="details-section-content">{verseData.reflection}</p>
              </div>

              <div className="details-section">
                <div className="details-section-title">
                  <BookOpen className="details-section-icon" />
                  Prayer
                </div>
                <p className="details-section-content prayer-italic">{verseData.prayer}</p>
              </div>
            </div>

            {/* KJV attribution */}
            <p style={{
              textAlign: 'center',
              fontSize: '10px',
              color: 'var(--text-secondary)',
              letterSpacing: '1px',
              marginBottom: '20px',
            }}>
              KING JAMES VERSION · HOLY BIBLE
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Actions ───────────────────────────────────────── */}
      <div className="action-buttons-stack">
        {/* Primary */}
        <button className="btn-primary" onClick={handleAnotherVerse}>
          <RefreshCw size={15} />
          Another Verse
        </button>

        {/* Secondary row */}
        <div className="btn-secondary-row">
          <button
            className="btn-secondary"
            onClick={handleSave}
            style={isSaved ? { borderColor: 'var(--color-gold)', color: '#8C7D3D', backgroundColor: 'var(--color-gold-light)' } : {}}
          >
            {isSaved
              ? <><BookmarkCheck size={14} /> Saved</>
              : <><Bookmark size={14} /> Save</>}
          </button>

          <button className="btn-secondary" onClick={handleCopy}>
            <Copy size={14} />
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <div className="btn-secondary-row">
          <button className="btn-secondary" onClick={handleShare}>
            <Share2 size={14} />
            Share
          </button>

          <button className="btn-secondary" onClick={() => setActiveTab('moods')}>
            <ArrowLeft size={14} />
            Moods
          </button>
        </div>
      </div>
    </motion.div>
  );
}
