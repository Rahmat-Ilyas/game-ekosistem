
import React, { useState, useMemo } from 'react';
import { conservationData } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { useSound } from '../hooks/useSound';

const ConservationGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();
    const [scenarioIndex, setScenarioIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<{ text: string; isCorrect: boolean; explanation: string } | null>(null);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const currentScenario = useMemo(() => conservationData[scenarioIndex], [scenarioIndex]);

    const handleSelect = (solution: { text: string; isCorrect: boolean; explanation: string }) => {
        if(selectedAnswer) return;
        
        playSound('click');
        setSelectedAnswer(solution);
        const currentScore = solution.isCorrect ? 100 : 0;
        if (solution.isCorrect) playSound('correct'); else playSound('wrong');

        setScore(currentScore);
        updateBestScore('conservation', currentScore);

        setTimeout(() => {
            setIsFinished(true);
        }, 3000);
    };

    const resetGame = () => {
        const nextIndex = (scenarioIndex + 1) % conservationData.length;
        setScenarioIndex(nextIndex);
        setSelectedAnswer(null);
        setIsFinished(false);
        setScore(0);
    };

    if (isFinished) {
        return (
            <ResultDialog
                title={score === 100 ? "Solusi Hebat!" : "Pilihan Kurang Tepat"}
                score={score}
                message={selectedAnswer?.explanation || ""}
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }

    return (
        <div className="p-8 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-2">Penyelamat Lingkungan</h2>
            <div className="mb-6">
                <span className="text-6xl">{currentScenario.emoji}</span>
                <h3 className="text-2xl font-semibold text-red-600">{currentScenario.title}</h3>
            </div>
            <p className="text-lg text-gray-700 mb-6">{currentScenario.problem}</p>
            
            <div className="flex flex-col gap-4">
                {currentScenario.solutions.map((solution) => {
                    const isSelected = selectedAnswer?.text === solution.text;
                    let buttonClass = 'bg-sky-500 hover:bg-sky-600';
                    if (isSelected) {
                        buttonClass = solution.isCorrect ? 'bg-green-500' : 'bg-red-500';
                    }

                    return (
                        <button
                            key={solution.text}
                            onClick={() => handleSelect(solution)}
                            disabled={!!selectedAnswer}
                            className={`p-4 rounded-lg font-bold text-white transition-all duration-300 ${buttonClass} disabled:opacity-80`}
                        >
                            {solution.text}
                        </button>
                    );
                })}
            </div>

            {selectedAnswer && (
                <div className="mt-6 p-4 bg-yellow-100 rounded-lg animate-fade-in">
                    <p className="text-yellow-800 font-semibold">{selectedAnswer.explanation}</p>
                </div>
            )}
        </div>
    );
};

export default ConservationGame;
