
import React, { useState, useCallback } from 'react';
import { GameState } from './types';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import EndScreen from './components/EndScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Lobby);
  const [lastResult, setLastResult] = useState<'win' | 'lose' | null>(null);

  const startGame = useCallback(() => {
    setGameState(GameState.Playing);
  }, []);

  const endGame = useCallback((result: 'win' | 'lose') => {
    setLastResult(result);
    setGameState(result === 'win' ? GameState.Win : GameState.Lose);
  }, []);

  const restartGame = useCallback(() => {
    setLastResult(null);
    setGameState(GameState.Lobby);
  }, []);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Playing:
        return <GameScreen onGameEnd={endGame} />;
      case GameState.Win:
      case GameState.Lose:
        return <EndScreen result={lastResult!} onRestart={restartGame} />;
      case GameState.Lobby:
      default:
        return <StartScreen onStart={startGame} />;
    }
  };

  return (
    <div className="w-screen h-screen bg-amber-100 bg-cover bg-center text-white select-none overflow-hidden" style={{backgroundImage: "url('https://picsum.photos/seed/festival/1200/800')"}}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      <div className="relative w-full h-full flex items-center justify-center">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
