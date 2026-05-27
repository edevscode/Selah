import { useState, useEffect } from 'react';
import { AppRoutes } from './routes/AppRoutes';
import type { Tab, SavedVerse, MoodEntry } from './types';
import { Smile, Bookmark, BookOpen, Flame, Home, Moon, Sun, Sparkles } from 'lucide-react';
import './App.css';

function App() {
  // ── Navigation ─────────────────────────────────────────────────────────
  const [activeTab, setActiveTab] = useState<Tab>('home');

  // ── Dark Mode ──────────────────────────────────────────────────────────
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try { return localStorage.getItem('selah_dark') === 'true'; } catch { return false; }
  });

  useEffect(() => {
    localStorage.setItem('selah_dark', String(darkMode));
  }, [darkMode]);

  // ── Saved Verses ───────────────────────────────────────────────────────
  const [savedVerses, setSavedVerses] = useState<SavedVerse[]>(() => {
    try {
      const raw = localStorage.getItem('selah_saved_verses');
      return raw ? (JSON.parse(raw) as SavedVerse[]) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('selah_saved_verses', JSON.stringify(savedVerses));
  }, [savedVerses]);

  // ── Mood Logs ──────────────────────────────────────────────────────────
  const [moodLogs, setMoodLogs] = useState<MoodEntry[]>(() => {
    try {
      const raw = localStorage.getItem('selah_mood_logs');
      return raw ? (JSON.parse(raw) as MoodEntry[]) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('selah_mood_logs', JSON.stringify(moodLogs));
  }, [moodLogs]);

  // ── Toast ──────────────────────────────────────────────────────────────
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
  };

  useEffect(() => {
    if (!toastVisible) return;
    const t = setTimeout(() => setToastVisible(false), 2600);
    return () => clearTimeout(t);
  }, [toastVisible]);

  // ── Nav helper ─────────────────────────────────────────────────────────
  const goTab = (tab: Tab) => setActiveTab(tab);

  return (
    <div className="app-frame" data-dark={darkMode ? 'true' : 'false'}>

      {/* ── Toast overlay ──────────────────────────────────── */}
      {toastVisible && toastMessage && (
        <div className="toast-container">
          <Sparkles className="toast-icon" />
          <span className="toast-message">{toastMessage}</span>
        </div>
      )}

      {/* ── Header ─────────────────────────────────────────── */}
      <header className="app-header">
        {/* Dark mode toggle */}
        <button
          className="header-btn"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => setDarkMode(d => !d)}
        >
          {darkMode
            ? <Sun  size={22} strokeWidth={1.8} />
            : <Moon size={22} strokeWidth={1.8} />}
        </button>

        {/* App name */}
        <button
          className="app-title-logo"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          onClick={() => goTab('home')}
        >
          Selah
        </button>

        {/* Saved count badge */}
        <button
          className="header-btn"
          aria-label="Saved verses"
          onClick={() => goTab('saved')}
          style={{ position: 'relative' }}
        >
          <Bookmark size={22} strokeWidth={1.8} />
          {savedVerses.length > 0 && (
            <span style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-gold)',
              border: '1.5px solid var(--bg-app)',
            }} />
          )}
        </button>
      </header>

      {/* ── Scrollable Content ─────────────────────────────── */}
      <main className="app-content">
        <div className="content-inner">
          <AppRoutes
            activeTab={activeTab}
            setActiveTab={goTab}
            savedVerses={savedVerses}
            setSavedVerses={setSavedVerses}
            moodLogs={moodLogs}
            setMoodLogs={setMoodLogs}
            showToast={showToast}
            darkMode={darkMode}
          />
        </div>
      </main>

      {/* ── Navigation (bottom pill on mobile · left sidebar on desktop) ── */}
      <nav className="bottom-nav">
        {/* Brand shown only in desktop sidebar */}
        <div className="nav-brand">
          <span style={{ color: 'var(--color-gold)', fontSize: '18px', lineHeight: 1 }}>✦</span>
          <span className="nav-brand-logo">Selah</span>
        </div>
        <button
          className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => goTab('home')}
        >
          <Home className="nav-item-icon" strokeWidth={1.8} />
          <span>Home</span>
        </button>

        <button
          className={`nav-item ${activeTab === 'moods' ? 'active' : ''}`}
          onClick={() => goTab('moods')}
        >
          <Smile className="nav-item-icon" strokeWidth={1.8} />
          <span>Moods</span>
        </button>

        {/* Verse tab — only appears when a verse is being viewed */}
        {activeTab === 'verse' ? (
          <button className="nav-item active">
            <BookOpen className="nav-item-icon" strokeWidth={1.8} />
            <span>Verse</span>
          </button>
        ) : (
          <button
            className={`nav-item ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => goTab('saved')}
          >
            <Bookmark className="nav-item-icon" strokeWidth={1.8} />
            <span>Saved</span>
          </button>
        )}

        <button
          className={`nav-item ${activeTab === 'journey' ? 'active' : ''}`}
          onClick={() => goTab('journey')}
        >
          <Flame className="nav-item-icon" strokeWidth={1.8} />
          <span>Journey</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
