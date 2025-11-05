
import React from 'react';
import { useGame } from '../context/GameContext';
import { GameModeId } from '../types';
import { StarIcon } from './icons';
import { useSound } from '../hooks/useSound';

interface ModeCardProps {
  mode: {
    id: GameModeId;
    name: string;
    description: string;
  };
  onClick: () => void;
}

export const ModeCard: React.FC<ModeCardProps> = ({ mode, onClick }) => {
  const { progress } = useGame();
  const { playSound } = useSound();
  const bestScore = progress.bestScores[mode.id];

  const handleClick = () => {
    playSound('click');
    onClick();
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border-4 border-transparent hover:border-amber-400"
    >
      <div className="flex justify-between items-start">
        <h3 className="text-2xl font-bold text-teal-600">{mode.name}</h3>
        {bestScore > 0 && (
          <div className="flex items-center gap-1 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold">
            <StarIcon />
            <span>{bestScore}</span>
          </div>
        )}
      </div>
      <p className="mt-2 text-gray-600">{mode.description}</p>
    </div>
  );
};
