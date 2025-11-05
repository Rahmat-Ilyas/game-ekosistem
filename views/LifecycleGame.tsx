
import React, { useState, useMemo, useEffect } from 'react';
import { lifecycleData } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { useSound } from '../hooks/useSound';

const LifecycleGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();
    const [cycleIndex, setCycleIndex] = useState(0);
    const [shuffledStages, setShuffledStages] = useState<string[]>([]);
    const [userSequence, setUserSequence] = useState<string[]>([]);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const currentCycle = useMemo(() => lifecycleData[cycleIndex], [cycleIndex]);

    useEffect(() => {
        setShuffledStages([...currentCycle.stages].sort(() => Math.random() - 0.5));
        setUserSequence([]);
    }, [currentCycle]);

    const handleSelectStage = (stage: string) => {
        playSound('click');
        setUserSequence(prev => [...prev, stage]);
    };

    const checkSequence = () => {
        playSound('click');
        const isCorrect = userSequence.join(',') === currentCycle.stages.join(',');
        if (isCorrect) playSound('correct'); else playSound('wrong');
        const finalScore = isCorrect ? 100 : 0;
        setScore(finalScore);
        updateBestScore('lifecycle', finalScore);
        setIsFinished(true);
    };

    const resetGame = () => {
        const nextIndex = (cycleIndex + 1) % lifecycleData.length;
        setCycleIndex(nextIndex);
        setIsFinished(false);
        setScore(0);
    };

    if (isFinished) {
        return (
            <ResultDialog
                title={score === 100 ? "Urutan Benar!" : "Urutan Salah!"}
                score={score}
                message={`Siklus hidup ${currentCycle.name} telah kamu pelajari.`}
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }
    
    return (
        <div className="p-8 bg-white rounded-2xl shadow-lg max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Urutkan Siklus Hidup {currentCycle.name} {currentCycle.emoji}</h2>
            <p className="text-lg text-gray-600 mb-6">Klik tahapan di bawah sesuai urutan yang benar.</p>
            
            <div className="mb-6 p-4 bg-gray-100 rounded-lg min-h-[80px] flex items-center justify-center flex-wrap gap-2">
                {userSequence.length > 0 ? userSequence.map((stage, index) => (
                    <React.Fragment key={index}>
                      <span className="bg-green-500 text-white font-bold p-3 rounded-md">{stage}</span>
                      {index < userSequence.length - 1 && <span className="text-2xl font-bold">→</span>}
                    </React.Fragment>
                )) : <span className="text-gray-500">Urutanmu akan muncul di sini...</span>}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
                {shuffledStages.map(stage => (
                    <button
                        key={stage}
                        onClick={() => handleSelectStage(stage)}
                        disabled={userSequence.includes(stage)}
                        className="bg-sky-500 text-white font-bold py-3 px-6 rounded-full hover:bg-sky-600 disabled:bg-gray-400 disabled:opacity-50 transition"
                    >
                        {stage}
                    </button>
                ))}
            </div>

            <button
                onClick={checkSequence}
                disabled={userSequence.length !== currentCycle.stages.length}
                className="bg-amber-500 text-white font-bold py-3 px-8 rounded-full hover:bg-amber-600 disabled:bg-gray-400 transition-transform hover:scale-105"
            >
                Periksa Urutan
            </button>
        </div>
    );
};

export default LifecycleGame;
