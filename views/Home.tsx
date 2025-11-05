
import React from 'react';
import { View } from '../types';
import { useGame } from '../context/GameContext';
import { gameModes } from '../data';
import { StarIcon, TrophyIcon } from '../components/icons';
import { useSound } from '../hooks/useSound';

interface HomeProps {
  setView: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ setView }) => {
  const { progress } = useGame();
  const { playSound } = useSound();
  
  const earnedBadges = progress.badges;

  const handleNavigate = (view: View) => {
    playSound('click');
    setView(view);
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-4 animate-fade-in">
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        {/* Visual Element */}
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center mb-8">
          <div className="absolute w-full h-full bg-green-200 rounded-full animate-pulse-slow opacity-30"></div>
          <div className="absolute w-3/4 h-3/4 bg-green-300 rounded-full animate-pulse-slow opacity-40 delay-500"></div>
          <span className="text-6xl sm:text-8xl">🌍</span>
          <span className="absolute text-4xl sm:text-5xl transform translate-x-16 sm:translate-x-24">🌿</span>
          <span className="absolute text-4xl sm:text-5xl transform -translate-x-16 sm:-translate-x-24">🐰</span>
          <span className="absolute text-4xl sm:text-5xl transform -translate-y-16 sm:-translate-y-24">🦅</span>
          <span className="absolute text-4xl sm:text-5xl transform translate-y-16 sm:translate-y-24">🍄</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl font-black text-green-700 tracking-tight">
          Petualangan Ekosistem
        </h1>
        
        {/* Slogan */}
        <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-xl mx-auto">
          Jelajahi Rantai Makanan, Pahami Keseimbangan Alam, dan Jadilah Penjaga Bumi!
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 w-full max-w-md">
          <button
            onClick={() => handleNavigate('modes')}
            className="w-full bg-teal-500 text-white font-bold text-lg py-4 px-10 rounded-full hover:bg-teal-600 transition-all transform hover:scale-105 shadow-lg"
          >
            Main Sekarang!
          </button>
          <button
            onClick={() => handleNavigate('guide')}
            className="w-full bg-white text-teal-600 border-2 border-teal-500 font-bold text-lg py-4 px-10 rounded-full hover:bg-teal-50 transition-all transform hover:scale-105 shadow-sm"
          >
            Baca Panduan
          </button>
        </div>
      </div>
      
      {/* Progress Summary Section */}
      <div className="mt-12 w-full max-w-4xl animate-fade-in-up">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Pencapaian Saya</h2>
        <div className="bg-white/60 p-6 rounded-2xl shadow-inner">
          <h3 className="text-lg font-semibold text-gray-600 mb-3 text-left">Skor Terbaik</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {gameModes.map(mode => (
              <div key={mode.id} className="bg-white p-3 rounded-lg shadow-md text-left">
                <p className="font-bold text-gray-800 text-sm truncate" title={mode.name}>{mode.name}</p>
                <div className="flex items-center gap-1 text-amber-600 font-bold mt-1">
                  <StarIcon />
                  <span>{progress.bestScores[mode.id] || 0}</span>
                </div>
              </div>
            ))}
          </div>

          {earnedBadges.length > 0 && (
            <>
              <h3 className="text-lg font-semibold text-gray-600 mt-6 mb-3 text-left">Lencana</h3>
              <div className="flex flex-wrap justify-start gap-3">
                {earnedBadges.map(badge => (
                  <div key={badge} className="bg-amber-100 text-sm font-semibold text-amber-800 px-4 py-2 rounded-full shadow-md flex items-center gap-2">
                    <TrophyIcon />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
