import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Copy, BookOpen, Heart } from 'lucide-react';
import type { SavedVerse } from '../types';
import { MOOD_META } from '../data/bibleVerses';

interface SavedScreenProps {
  savedVerses: SavedVerse[];
  setSavedVerses: React.Dispatch<React.SetStateAction<SavedVerse[]>>;
  showToast: (msg: string) => void;
}

function formatSavedDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

export function SavedScreen({ savedVerses, setSavedVerses, showToast }: SavedScreenProps) {
  const handleRemove = (id: string) => {
    setSavedVerses(prev => prev.filter(v => v.id !== id));
    showToast('Verse removed from favourites.');
  };

  const handleCopy = async (verse: SavedVerse) => {
    const text = `"${verse.verse}" — ${verse.reference} (KJV)\n\nReflection: ${verse.reflection}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Verse copied!');
    } catch {
      showToast('Could not copy — please try manually.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="page-intro">
        <h2 className="page-title">Favourites</h2>
        <p className="page-subtitle">
          Verses you have saved along your journey. Return to them whenever you need God's Word.
        </p>
      </div>

      {savedVerses.length === 0 ? (
        <motion.div
          className="no-saved-state"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Heart size={40} strokeWidth={1.4} style={{ color: 'var(--color-gold)', opacity: 0.5 }} />
          <p style={{ fontFamily: 'var(--serif)', fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>
            No saved verses yet
          </p>
          <p style={{ fontSize: '13px', lineHeight: 1.6, maxWidth: '220px' }}>
            When a verse speaks to your heart, tap <strong>Save</strong> to keep it here.
          </p>
        </motion.div>
      ) : (
        <>
          <div className="saved-verses-list">
            <AnimatePresence>
              {savedVerses.map((v, i) => {
                const meta = MOOD_META[v.mood] ?? { label: v.mood, color: '#D1A73A' };
                return (
                  <motion.div
                    key={v.id}
                    className="saved-verse-card"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30, transition: { duration: 0.2 } }}
                    transition={{ delay: i * 0.05 }}
                    layout
                  >
                    {/* Mood chip */}
                    <span style={{
                      display: 'inline-block',
                      fontSize: '9px',
                      fontWeight: 700,
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      color: meta.color,
                      backgroundColor: `${meta.color}18`,
                      borderRadius: '8px',
                      padding: '3px 8px',
                      marginBottom: '10px',
                    }}>
                      {meta.label}
                    </span>

                    <p className="saved-verse-text">"{v.verse}"</p>
                    <p className="saved-verse-source">{v.reference} (KJV)</p>

                    {/* Reflection teaser */}
                    <p style={{
                      fontSize: '12px',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.5,
                      marginBottom: '14px',
                      borderBottom: '1px solid var(--border-light)',
                      paddingBottom: '12px',
                    }}>
                      {v.reflection}
                    </p>

                    <div className="saved-verse-actions">
                      <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
                        <BookOpen size={11} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                        {formatSavedDate(v.savedAt)}
                      </span>

                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          className="saved-verse-btn"
                          onClick={() => handleCopy(v)}
                        >
                          <Copy size={13} />
                          Copy
                        </button>
                        <button
                          className="saved-verse-btn remove-btn"
                          onClick={() => handleRemove(v.id)}
                        >
                          <Trash2 size={13} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="saved-footer-message">
            <Heart size={16} className="saved-footer-icon" />
            <span>{savedVerses.length} verse{savedVerses.length !== 1 ? 's' : ''} saved</span>
          </div>
        </>
      )}
    </motion.div>
  );
}
