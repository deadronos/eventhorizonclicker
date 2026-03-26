import { useEffect } from 'react';
import { GameView } from './components/GameView';
import { ShopSidebar } from './components/ShopSidebar';
import { Achievements } from './components/Achievements';
import { useGameLoop } from './hooks/useGameLoop';
import { useGameStore } from './store/gameStore';

function App() {
  const loadGame = useGameStore(state => state.loadGame);

  useEffect(() => {
    loadGame();
  }, [loadGame]);

  useGameLoop();

  return (
    <div className="app-container">
      <GameView />
      <ShopSidebar />
      <Achievements />
    </div>
  );
}

export default App;
