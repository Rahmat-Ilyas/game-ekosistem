
import React from 'react';
import { ModeCard } from '../components/ModeCard';
import { gameModes } from '../data';
import { GameModeId, View } from '../types';

interface ModesProps {
  setView: (view: View) => void;
  startGame: (gameId: GameModeId) => void;
}

const Modes: React.FC<ModesProps> = ({ startGame }) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Pilih Mode Permainan</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gameModes.map(mode => (
          <ModeCard key={mode.id} mode={mode} onClick={() => startGame(mode.id)} />
        ))}
      </div>
    </div>
  );
};

export default Modes;
