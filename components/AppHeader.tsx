import React from 'react';
import { useGame } from '../context/GameContext';
import { View } from '../types';
import { SoundOnIcon, SoundOffIcon, HomeIcon, GuideIcon, ModesIcon } from './icons';
import { useSound } from '../hooks/useSound';

interface AppHeaderProps {
  setView: (view: View) => void;
  currentView: View;
}

export const AppHeader: React.FC<AppHeaderProps> = ({ setView, currentView }) => {
  const { settings, toggleSound, user, loading, signInWithGoogle, signOutUser } = useGame();
  const { playSound } = useSound();

  const handleNavClick = (view: View) => {
    playSound('click');
    setView(view);
  };

  const handleSoundToggle = () => {
    playSound('click');
    toggleSound();
  };

  const navButtonClass = "p-2 rounded-full hover:bg-green-200 transition-colors";
  const activeNavButtonClass = "bg-green-300";

  return (
    <header className="w-full bg-white/80 backdrop-blur-sm p-3 rounded-2xl shadow-md flex justify-between items-center sticky top-4 z-50">
      <div className="flex items-center gap-2">
        <button onClick={() => handleNavClick('home')} className={`${navButtonClass} ${currentView === 'home' ? activeNavButtonClass : ''}`}>
           <HomeIcon />
        </button>
        <button onClick={() => handleNavClick('guide')} className={`${navButtonClass} ${currentView === 'guide' ? activeNavButtonClass : ''}`}>
           <GuideIcon />
        </button>
        <button onClick={() => handleNavClick('modes')} className={`${navButtonClass} ${currentView === 'modes' ? activeNavButtonClass : ''}`}>
           <ModesIcon />
        </button>
      </div>
      <h1 className="text-xl md:text-2xl font-bold text-green-700 hidden lg:block">
        🌿 Petualangan Ekosistem
      </h1>
      <div className="flex items-center gap-4">
        {loading ? (
            <span className="text-sm text-gray-500">Loading...</span>
        ) : user ? (
            <div className="flex items-center gap-2">
                <span className="text-sm font-semibold hidden sm:inline">{user.displayName}</span>
                <button onClick={signOutUser} className="text-sm bg-red-500 text-white px-3 py-1 rounded-full hover:bg-red-600">
                    Keluar
                </button>
            </div>
        ) : (
            <button onClick={signInWithGoogle} className="text-sm bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600">
                Login
            </button>
        )}
        <button onClick={handleSoundToggle} className="p-2 rounded-full hover:bg-green-200 transition-colors">
            {settings.isSoundOn ? <SoundOnIcon /> : <SoundOffIcon />}
        </button>
      </div>
    </header>
  );
};
