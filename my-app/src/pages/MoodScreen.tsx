import { motion } from 'framer-motion';
import {
  CloudRain, Wind, UserX, Brain, Moon,
  Compass, BatteryLow, Sun, Heart, Sunrise,
} from 'lucide-react';
import type { Tab, MoodKey } from '../types';

interface MoodOption {
  key: MoodKey;
  label: string;
  Icon: React.ElementType;
  color: string;
}

const MOODS: MoodOption[] = [
  { key: 'sad',          label: 'Sad',          Icon: CloudRain,  color: '#5599BC' },
  { key: 'anxious',      label: 'Anxious',      Icon: Wind,       color: '#8C809E' },
  { key: 'lonely',       label: 'Lonely',       Icon: UserX,      color: '#7E9680' },
  { key: 'overthinking', label: 'Overthinking', Icon: Brain,      color: '#BFA57B' },
  { key: 'tired',        label: 'Tired',        Icon: Moon,       color: '#6C728C' },
  { key: 'lost',         label: 'Lost',         Icon: Compass,    color: '#928373' },
  { key: 'unmotivated',  label: 'Unmotivated',  Icon: BatteryLow, color: '#A36B62' },
  { key: 'happy',        label: 'Happy',        Icon: Sun,        color: '#DDAA3B' },
  { key: 'grateful',     label: 'Grateful',     Icon: Heart,      color: '#C16A7B' },
  { key: 'hopeful',      label: 'Hopeful',      Icon: Sunrise,    color: '#B8B574' },
];

interface MoodScreenProps {
  setActiveTab: (tab: Tab) => void;
  setSelectedMood: (mood: MoodKey) => void;
}

export function MoodScreen({ setActiveTab, setSelectedMood }: MoodScreenProps) {
  const handleSelect = (key: MoodKey) => {
    setSelectedMood(key);
    setActiveTab('verse');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Intro */}
      <div className="page-intro">
        <h2 className="page-title">How are you feeling?</h2>
        <p className="page-subtitle">
          Choose the mood that best describes your heart right now.
          God has a Word for exactly where you are.
        </p>
      </div>

      {/* Grid */}
      <div className="moods-grid">
        {MOODS.map((mood, i) => (
          <motion.button
            key={mood.key}
            className="mood-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.38 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelect(mood.key)}
          >
            <div className="mood-icon-wrapper">
              <mood.Icon size={28} strokeWidth={1.6} style={{ color: mood.color }} />
            </div>
            <span className="mood-name">{mood.label.toUpperCase()}</span>
          </motion.button>
        ))}
      </div>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        style={{
          textAlign: 'center',
          fontSize: '11.5px',
          color: 'var(--text-secondary)',
          lineHeight: 1.55,
          padding: '0 16px 8px',
        }}
      >
        Each selection brings a unique KJV scripture — tap again for a different verse at any time.
      </motion.p>
    </motion.div>
  );
}
