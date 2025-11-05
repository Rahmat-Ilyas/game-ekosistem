
import React, { useState, useMemo, useCallback } from 'react';
import { speciesData } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { Species } from '../types';
import { useSound } from '../hooks/useSound';

const DetectiveGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();

    const detectiveSpecies = useMemo(() => speciesData.filter(s => s.clues), []);
    
    const getNewTarget = useCallback(() => {
        return detectiveSpecies[Math.floor(Math.random() * detectiveSpecies.length)];
    }, [detectiveSpecies]);

    const [target, setTarget] = useState<Species>(getNewTarget);
    const [revealedClues, setRevealedClues] = useState<string[]>([]);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const clues = useMemo(() => target.clues ? Object.values(target.clues) : [], [target]);

    const revealClue = () => {
        playSound('click');
        if (revealedClues.length < clues.length) {
            const unrevealed = clues.filter(c => !revealedClues.includes(c));
            setRevealedClues(prev => [...prev, unrevealed[0]]);
        }
    };

    const handleGuess = (isCorrect: boolean) => {
        playSound('click');
        let currentScore = 0;
        if (isCorrect) {
            playSound('correct');
            currentScore = 125 - (revealedClues.length * 25);
            setScore(currentScore);
            updateBestScore('detective', currentScore);
        } else {
            playSound('wrong');
        }
        setIsFinished(true);
    };
    
    const resetGame = () => {
        setTarget(getNewTarget());
        setRevealedClues([]);
        setIsFinished(false);
        setScore(0);
    };

    if (isFinished) {
        const message = score > 0 ? `Tebakanmu benar! Kamu butuh ${revealedClues.length} petunjuk.` : "Sayang sekali, tebakanmu salah.";
        return (
            <ResultDialog
                title={score > 0 ? "Kasus Terpecahkan!" : "Coba Lagi!"}
                score={score}
                message={message}
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }
    
    return (
        <div className="p-8 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-4">Detektif Spesies</h2>
            <p className="text-center text-gray-600 mb-6">Gunakan petunjuk untuk menebak spesies misterius!</p>
            
            <div className="space-y-4 mb-6 min-h-[200px]">
                {revealedClues.map((clue, index) => (
                    <div key={index} className="bg-yellow-100 p-4 rounded-lg animate-fade-in">
                        <p className="font-semibold text-yellow-800">Petunjuk #{index + 1}: <span className="font-normal">{clue}</span></p>
                    </div>
                ))}
            </div>

            {revealedClues.length < clues.length && (
                 <div className="text-center mb-6">
                    <button onClick={revealClue} className="bg-teal-500 text-white font-bold py-2 px-6 rounded-full hover:bg-teal-600">
                        Buka Petunjuk Selanjutnya
                    </button>
                </div>
            )}
           
            <div className="mt-4">
                <h3 className="text-xl font-bold text-center mb-4">Menurutmu, siapakah aku?</h3>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {detectiveSpecies.map(species => (
                        <button
                            key={species.id}
                            onClick={() => handleGuess(species.id === target.id)}
                            disabled={revealedClues.length === 0}
                            className="bg-sky-500 text-white font-bold p-3 rounded-lg hover:bg-sky-600 disabled:bg-gray-300 disabled:cursor-not-allowed flex flex-col items-center justify-center aspect-square"
                        >
                            <span className="text-4xl">{species.emoji}</span>
                            <span className="text-sm mt-1">{species.name}</span>
                        </button>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default DetectiveGame;
