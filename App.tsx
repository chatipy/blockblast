
import React, { useState } from 'react';
import { Screen } from './types';
import HomeScreen from './components/HomeScreen';
import GameScreen from './components/GameScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import { initializeAdMob } from './utils/admob';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('block_puzzle_best_score');
    return saved ? parseInt(saved, 10) : 12450;
  });

  React.useEffect(() => {
    initializeAdMob();
  }, []);

  const updateBestScore = (score: number) => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem('block_puzzle_best_score', score.toString());
    }
  };

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <div className="w-full h-full">
      {currentScreen === Screen.HOME && (
        <HomeScreen 
          bestScore={bestScore} 
          onNavigate={navigateTo} 
        />
      )}
      {currentScreen === Screen.GAME && (
        <GameScreen 
          bestScore={bestScore} 
          onUpdateBest={updateBestScore} 
          onHome={() => navigateTo(Screen.HOME)} 
        />
      )}
      {currentScreen === Screen.LEADERBOARD && (
        <LeaderboardScreen 
          onBack={() => navigateTo(Screen.HOME)} 
        />
      )}
    </div>
  );
};

export default App;
