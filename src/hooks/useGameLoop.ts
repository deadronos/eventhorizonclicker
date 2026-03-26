import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

export const useGameLoop = () => {
  const tick = useGameStore((state) => state.tick);
  const saveGame = useGameStore((state) => state.saveGame);
  
  const lastTickRef = useRef<number>(Date.now());
  const lastSaveRef = useRef<number>(Date.now());

  useEffect(() => {
    let animationFrameId: number;

    const loop = () => {
      const now = Date.now();
      const deltaSeconds = (now - lastTickRef.current) / 1000;
      
      // Avoid massive sudden jumps if delta is too large
      const cappedDelta = Math.min(deltaSeconds, 86400); // Max 1 day of offline progress at once
      
      if (cappedDelta > 0) {
        tick(cappedDelta);
        lastTickRef.current = now;
      }

      // Auto-save every 60 seconds
      if (now - lastSaveRef.current > 60000) {
        saveGame();
        lastSaveRef.current = now;
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animationFrameId);
  }, [tick, saveGame]);
};
