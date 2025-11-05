
import React, { useState, useEffect, useMemo } from 'react';
import { speciesData } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { useSound } from '../hooks/useSound';

interface Card {
  id: string;
  content: string;
  type: 'emoji' | 'role';
  speciesId: string;
}

const createDeck = (): Card[] => {
  const selectedSpecies = speciesData.slice(0, 6);
  const cards: Card[] = [];
  selectedSpecies.forEach((s, index) => {
    cards.push({ id: `emoji-${index}`, content: s.emoji, type: 'emoji', speciesId: s.id });
    cards.push({ id: `role-${index}`, content: s.role, type: 'role', speciesId: s.id });
  });
  return cards.sort(() => Math.random() - 0.5);
};

const MatchGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { updateBestScore } = useGame();
  const { playSound } = useSound();
  const [cards, setCards] = useState(createDeck());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    if (flipped.length === 2) {
      const [firstIndex, secondIndex] = flipped;
      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];

      if (firstCard.speciesId === secondCard.speciesId) {
        playSound('correct');
        setMatched(prev => [...prev, firstCard.speciesId]);
      }

      setTimeout(() => setFlipped([]), 1000);
      setMoves(prev => prev + 1);
    }
  }, [flipped, cards, playSound]);

  useEffect(() => {
    if (matched.length === cards.length / 2 && matched.length > 0) {
      setIsGameOver(true);
      const score = Math.max(0, 100 - moves);
      updateBestScore('match', score);
    }
  }, [matched, cards.length, updateBestScore, moves]);

  const handleFlip = (index: number) => {
    if (flipped.length < 2 && !flipped.includes(index) && !matched.includes(cards[index].speciesId)) {
      playSound('click');
      setFlipped(prev => [...prev, index]);
    }
  };
  
  const resetGame = () => {
      setCards(createDeck());
      setFlipped([]);
      setMatched([]);
      setMoves(0);
      setIsGameOver(false);
  }

  if (isGameOver) {
    return (
      <ResultDialog
        title="Hebat!"
        score={Math.max(0, 100 - moves)}
        message={`Kamu menyelesaikan permainan dalam ${moves} langkah!`}
        onRetry={resetGame}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="p-4 bg-white rounded-2xl shadow-lg">
        <p className="text-center text-xl font-bold mb-4">Langkah: {moves}</p>
        <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto">
            {cards.map((card, index) => {
                const isFlipped = flipped.includes(index) || matched.includes(card.speciesId);
                return (
                    <div key={index} className="aspect-square cursor-pointer [perspective:1000px]" onClick={() => handleFlip(index)}>
                        <div className={`relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
                           {/* Card Back (?) */}
                           <div className="absolute w-full h-full bg-sky-500 rounded-lg flex items-center justify-center text-4xl text-white font-bold [backface-visibility:hidden]">
                               ?
                           </div>
                           {/* Card Front (Content) */}
                           <div className={`absolute w-full h-full rounded-lg flex items-center justify-center ${matched.includes(card.speciesId) ? 'bg-green-300' : 'bg-amber-200'} [transform:rotateY(180deg)] [backface-visibility:hidden]`}>
                               <span className={`text-center ${card.type === 'emoji' ? 'text-5xl' : 'text-sm font-bold p-1'}`}>{card.content}</span>
                           </div>
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
  );
};

export default MatchGame;
