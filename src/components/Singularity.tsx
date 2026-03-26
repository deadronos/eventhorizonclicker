import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import './Singularity.css';
import Decimal from 'break_infinity.js';

export const Singularity: React.FC = () => {
  const mass = useGameStore(state => state.mass);
  const clickSingularity = useGameStore(state => state.clickSingularity);
  
  const [clickEffects, setClickEffects] = useState<{id: number, x: number, y: number}[]>([]);

  // Format mass gracefully
  const formatMass = (m: Decimal) => {
    if (m.gte(1000000)) return m.toExponential(2);
    return m.toFixed(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    clickSingularity();
    
    const rect = e.currentTarget.getBoundingClientRect();
    const newEffect = {
      id: Date.now() + Math.random(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
    
    setClickEffects(prev => [...prev, newEffect]);
    setTimeout(() => {
      setClickEffects(prev => prev.filter(effect => effect.id !== newEffect.id));
    }, 1000);
  };

  return (
    <div className="singularity-container">
      <h2 className="orbitron mass-counter">
        {formatMass(mass)} kg
      </h2>
      <div className="black-hole" onClick={handleClick}>
        <div className="accretion-disk"></div>
        {clickEffects.map(effect => (
          <div 
            key={effect.id} 
            className="floating-number" 
            style={{ left: effect.x, top: effect.y }}
          >
            +
          </div>
        ))}
      </div>
    </div>
  );
};
