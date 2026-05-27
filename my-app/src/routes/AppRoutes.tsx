import { useState } from 'react';
import type { Tab, SavedVerse, MoodEntry, MoodKey } from '../types';
import { HomeScreen }    from '../pages/HomeScreen';
import { MoodScreen }    from '../pages/MoodScreen';
import { VerseScreen }   from '../pages/VerseScreen';
import { SavedScreen }   from '../pages/SavedScreen';
import { JourneyScreen } from '../pages/JourneyScreen';

interface AppRoutesProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  savedVerses: SavedVerse[];
  setSavedVerses: React.Dispatch<React.SetStateAction<SavedVerse[]>>;
  moodLogs: MoodEntry[];
  setMoodLogs: React.Dispatch<React.SetStateAction<MoodEntry[]>>;
  showToast: (msg: string) => void;
  darkMode: boolean;
}

export function AppRoutes({
  activeTab,
  setActiveTab,
  savedVerses,
  setSavedVerses,
  moodLogs,
  setMoodLogs,
  showToast,
  darkMode,
}: AppRoutesProps) {
  // selectedMood lives here so it persists when user navigates away and back
  const [selectedMood, setSelectedMood] = useState<MoodKey>('hopeful');

  switch (activeTab) {
    case 'home':
      return (
        <HomeScreen
          setActiveTab={setActiveTab}
          moodLogs={moodLogs}
          darkMode={darkMode}
        />
      );

    case 'moods':
      return (
        <MoodScreen
          setActiveTab={setActiveTab}
          setSelectedMood={setSelectedMood}
        />
      );

    case 'verse':
      return (
        <VerseScreen
          mood={selectedMood}
          setActiveTab={setActiveTab}
          savedVerses={savedVerses}
          setSavedVerses={setSavedVerses}
          setMoodLogs={setMoodLogs}
          showToast={showToast}
        />
      );

    case 'saved':
      return (
        <SavedScreen
          savedVerses={savedVerses}
          setSavedVerses={setSavedVerses}
          showToast={showToast}
        />
      );

    case 'journey':
      return (
        <JourneyScreen
          moodLogs={moodLogs}
          setMoodLogs={setMoodLogs}
          setActiveTab={setActiveTab}
          showToast={showToast}
        />
      );

    default:
      return (
        <HomeScreen
          setActiveTab={setActiveTab}
          moodLogs={moodLogs}
          darkMode={darkMode}
        />
      );
  }
}
