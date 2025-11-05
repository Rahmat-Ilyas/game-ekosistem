
import React, { useState, useMemo } from 'react';
import { adaptationData } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { useSound } from '../hooks/useSound';

const AdaptationGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();
    const [taskIndex, setTaskIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const currentTask = useMemo(() => adaptationData[taskIndex], [taskIndex]);
    const correctAdaptations = useMemo(() => currentTask.adaptations.filter(a => a.isCorrect).map(a => a.text), [currentTask]);

    const handleSelect = (adaptationText: string) => {
        playSound('click');
        setSelectedAnswers(prev => 
            prev.includes(adaptationText) 
            ? prev.filter(a => a !== adaptationText)
            : [...prev, adaptationText]
        );
    };

    const checkAnswers = () => {
        playSound('click');
        let currentScore = 0;
        selectedAnswers.forEach(answer => {
            if (correctAdaptations.includes(answer)) {
                currentScore += (100 / correctAdaptations.length);
            }
        });

        const finalScore = Math.floor(currentScore);
        if(finalScore > 80) playSound('correct'); else playSound('wrong');
        setScore(finalScore);
        updateBestScore('adaptation', finalScore);
        setIsFinished(true);
    };

    const resetGame = () => {
        const nextIndex = (taskIndex + 1) % adaptationData.length;
        setTaskIndex(nextIndex);
        setSelectedAnswers([]);
        setIsFinished(false);
        setScore(0);
    };

    if (isFinished) {
        return (
            <ResultDialog
                title={score > 80 ? "Hebat!" : "Hampir Benar!"}
                score={score}
                message={`Kamu tahu cara ${currentTask.species.name} beradaptasi!`}
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }

    return (
        <div className="p-8 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Adaptasi Hebat</h2>
            <div className="flex items-center justify-center gap-4 bg-blue-100 p-4 rounded-lg mb-6">
                <span className="text-6xl">{currentTask.species.emoji}</span>
                <div>
                    <p className="text-xl">Seekor <strong>{currentTask.species.name}</strong> hidup di <strong>{currentTask.habitat}</strong></p>
                    <span className="text-4xl">{currentTask.habitatEmoji}</span>
                </div>
            </div>
            <p className="text-lg mb-4">Pilih semua adaptasi yang benar untuknya:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {currentTask.adaptations.map(adapt => (
                    <button
                        key={adapt.text}
                        onClick={() => handleSelect(adapt.text)}
                        className={`p-4 rounded-lg font-semibold text-left transition-colors duration-200 ${selectedAnswers.includes(adapt.text) ? 'bg-amber-400 text-white ring-2 ring-amber-500' : 'bg-gray-200 hover:bg-gray-300'}`}
                    >
                        {adapt.text}
                    </button>
                ))}
            </div>
            <button
                onClick={checkAnswers}
                disabled={selectedAnswers.length === 0}
                className="bg-green-500 text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 disabled:bg-gray-400 transition-transform hover:scale-105"
            >
                Periksa
            </button>
        </div>
    );
};

export default AdaptationGame;
