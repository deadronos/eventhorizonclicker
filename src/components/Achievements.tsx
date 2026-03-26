import React, { useEffect, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import './Achievements.css';
import Decimal from 'break_infinity.js';

interface Achievement {
  id: string;
  name: string;
  description: string;
  threshold: Decimal;
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 'spaghettified', name: 'Spaghettified!', description: 'Consume your first 1,000 kg of mass.', threshold: new Decimal(1000) },
  { id: 'moon_eater', name: 'Moon Eater', description: 'Consume 1,000,000 kg of mass.', threshold: new Decimal(1000000) },
  { id: 'planet_killer', name: 'Planet Killer', description: 'Consume 1,000,000,000 kg of mass.', threshold: new Decimal(1000000000) },
];

export const Achievements: React.FC = () => {
  const totalMassEarned = useGameStore(state => state.totalMassEarned);
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [currentToast, setCurrentToast] = useState<Achievement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('eventHorizonAchievements');
    if (saved) {
      setUnlocked(new Set(JSON.parse(saved)));
    }
  }, []);

  useEffect(() => {
    let newlyUnlocked: Achievement | null = null;
    
    ACHIEVEMENTS.forEach(ach => {
      if (!unlocked.has(ach.id) && totalMassEarned.gte(ach.threshold)) {
        unlocked.add(ach.id);
        const updatedSet = new Set(unlocked);
        setUnlocked(updatedSet);
        localStorage.setItem('eventHorizonAchievements', JSON.stringify(Array.from(updatedSet)));
        newlyUnlocked = ach;
      }
    });

    if (newlyUnlocked) {
      setCurrentToast(newlyUnlocked);
      const timer = setTimeout(() => {
        setCurrentToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [totalMassEarned, unlocked]);

  if (!currentToast) return null;

  return (
    <div className="achievement-toast">
      <div className="achievement-icon">🏆</div>
      <div className="achievement-text">
        <div className="achievement-title">{currentToast.name}</div>
        <div className="achievement-desc">{currentToast.description}</div>
      </div>
    </div>
  );
};
