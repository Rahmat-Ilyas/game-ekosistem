import React, { useState, useCallback } from 'react';
import Home from './views/Home';
import Guide from './views/Guide';
import Modes from './views/Modes';
import QuizGame from './views/QuizGame';
import MatchGame from './views/MatchGame';
import PathGame from './views/PathGame';
import SimGame from './views/SimGame';
import StoryGame from './views/StoryGame';
import GuessGame from './views/GuessGame';
import FoodWebGame from './views/FoodWebGame';
import ImpactGame from './views/ImpactGame';
import DetectiveGame from './views/DetectiveGame';
import AdaptationGame from './views/AdaptationGame';
import LifecycleGame from './views/LifecycleGame';
import ConservationGame from './views/ConservationGame';
import { AppHeader } from './components/AppHeader';
import { GameModeId, View } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [activeGame, setActiveGame] = useState<GameModeId | null>(null);

  const navigateTo = useCallback((newView: View) => {
    setView(newView);
    setActiveGame(null);
  }, []);

  const startGame = useCallback((gameId: GameModeId) => {
    setActiveGame(gameId);
    setView('game');
  }, []);

  const renderContent = () => {
    if (view === 'game' && activeGame) {
      switch (activeGame) {
        case 'quiz':
          return <QuizGame onBack={() => navigateTo('modes')} />;
        case 'match':
          return <MatchGame onBack={() => navigateTo('modes')} />;
        case 'path':
          return <PathGame onBack={() => navigateTo('modes')} />;
        case 'sim':
          return <SimGame onBack={() => navigateTo('modes')} />;
        case 'story':
          return <StoryGame onBack={() => navigateTo('modes')} />;
        case 'guess':
          return <GuessGame onBack={() => navigateTo('modes')} />;
        case 'foodweb':
          return <FoodWebGame onBack={() => navigateTo('modes')} />;
        case 'impact':
          return <ImpactGame onBack={() => navigateTo('modes')} />;
        case 'detective':
          return <DetectiveGame onBack={() => navigateTo('modes')} />;
        case 'adaptation':
          return <AdaptationGame onBack={() => navigateTo('modes')} />;
        case 'lifecycle':
          return <LifecycleGame onBack={() => navigateTo('modes')} />;
        case 'conservation':
          return <ConservationGame onBack={() => navigateTo('modes')} />;
        default:
          return <Modes setView={navigateTo} startGame={startGame} />;
      }
    }

    switch (view) {
      case 'home':
        return <Home setView={navigateTo} />;
      case 'guide':
        return <Guide setView={navigateTo} />;
      case 'modes':
        return <Modes setView={navigateTo} startGame={startGame} />;
      default:
        return <Home setView={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen font-sans flex flex-col items-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        <AppHeader setView={navigateTo} currentView={view} />
        <main className="mt-4">{renderContent()}</main>
      </div>
    </div>
  );
};

export default App;