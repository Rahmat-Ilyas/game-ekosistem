
import React, { useState, useMemo } from 'react';
import { impactEvents } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { ImpactChoice } from '../types';
import { useSound } from '../hooks/useSound';

const ImpactGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();

    const [eventIndex, setEventIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [selectedChoice, setSelectedChoice] = useState<ImpactChoice | null>(null);
    const [outcomeMessage, setOutcomeMessage] = useState('');

    const [producers, setProducers] = useState(100);
    const [herbivores, setHerbivores] = useState(100);
    const [predators, setPredators] = useState(100);

    const currentEvent = useMemo(() => impactEvents[eventIndex], [eventIndex]);

    const handleChoice = (choice: ImpactChoice) => {
        if (selectedChoice) return;

        playSound('click');
        setSelectedChoice(choice);
        setOutcomeMessage(choice.outcome.message);

        const isCorrect = !!choice.isCorrect;
        if(isCorrect) playSound('correct'); else playSound('wrong');

        const roundScore = isCorrect ? 34 : 10;
        setScore(prev => prev + roundScore);

        setProducers(prev => Math.max(0, Math.min(200, prev * (1 + choice.outcome.producers))));
        setHerbivores(prev => Math.max(0, Math.min(200, prev * (1 + choice.outcome.herbivores))));
        setPredators(prev => Math.max(0, Math.min(200, prev * (1 + choice.outcome.predators))));

        setTimeout(() => {
            if (eventIndex < impactEvents.length - 1) {
                setEventIndex(prev => prev + 1);
                setSelectedChoice(null);
                setOutcomeMessage('');
            } else {
                setIsFinished(true);
                updateBestScore('impact', score + roundScore);
            }
        }, 3000);
    };

    const resetGame = () => {
        setEventIndex(0);
        setScore(0);
        setIsFinished(false);
        setSelectedChoice(null);
        setOutcomeMessage('');
        setProducers(100);
        setHerbivores(100);
        setPredators(100);
    };

    const PopulationBar: React.FC<{ label: string, value: number, color: string }> = ({ label, value, color }) => (
        <div className="mb-4">
            <p className="font-bold mb-1">{label}</p>
            <div className="w-full bg-gray-200 rounded-full h-8">
                <div 
                    className={`${color} h-8 rounded-full text-white font-bold flex items-center justify-center transition-all duration-1000 ease-out`}
                    style={{ width: `${Math.min(100, (value / 200) * 100)}%` }}
                >
                    {Math.round(value)}
                </div>
            </div>
        </div>
    );

    if (isFinished) {
        return (
            <ResultDialog
                title="Simulasi Selesai!"
                score={score}
                message="Kamu telah melihat bagaimana peristiwa dapat mengubah ekosistem."
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }

    return (
        <div className="p-8 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-2">{currentEvent.title}</h2>
            <p className="text-lg text-center text-gray-600 mb-6">{currentEvent.description}</p>

            <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                <PopulationBar label="🌿 Produsen" value={producers} color="bg-green-500" />
                <PopulationBar label="🐰 Herbivora" value={herbivores} color="bg-orange-500" />
                <PopulationBar label="🐍 Predator" value={predators} color="bg-red-500" />
            </div>

            {!selectedChoice ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentEvent.choices.map((choice, index) => (
                        <button
                            key={index}
                            onClick={() => handleChoice(choice)}
                            className="bg-sky-500 text-white font-bold py-4 px-6 rounded-lg hover:bg-sky-600 transition-transform hover:scale-105"
                        >
                            {choice.text}
                        </button>
                    ))}
                </div>
            ) : (
                <div className={`text-center p-4 rounded-lg animate-fade-in ${selectedChoice.isCorrect ? 'bg-green-100' : 'bg-amber-100'}`}>
                    <p className={`text-xl font-semibold ${selectedChoice.isCorrect ? 'text-green-800' : 'text-amber-800'}`}>
                        {outcomeMessage}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ImpactGame;
