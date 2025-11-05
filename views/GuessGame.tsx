
import React, { useState, useMemo, useCallback } from 'react';
import { speciesData } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { Species } from '../types';
import { useSound } from '../hooks/useSound';

const TOTAL_QUESTIONS = 10;

const generateOptions = (correctSpecies: Species): Species[] => {
    const options = [correctSpecies];
    const otherSpecies = speciesData.filter(s => s.id !== correctSpecies.id);
    while (options.length < 4) {
        const randomSpecies = otherSpecies.splice(Math.floor(Math.random() * otherSpecies.length), 1)[0];
        if (randomSpecies) {
            options.push(randomSpecies);
        }
    }
    return options.sort(() => Math.random() - 0.5);
};

const GuessGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();
    const guessableSpecies = useMemo(() => speciesData.filter(s => s.silhouette), []);
    
    const [questionNumber, setQuestionNumber] = useState(0);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    
    const [currentTarget, setCurrentTarget] = useState<Species>(() => guessableSpecies[Math.floor(Math.random() * guessableSpecies.length)]);
    const [options, setOptions] = useState<Species[]>(() => generateOptions(currentTarget));

    const nextQuestion = useCallback(() => {
        if (questionNumber + 1 >= TOTAL_QUESTIONS) {
            setIsFinished(true);
            updateBestScore('guess', score);
        } else {
            const nextTarget = guessableSpecies[Math.floor(Math.random() * guessableSpecies.length)];
            setCurrentTarget(nextTarget);
            setOptions(generateOptions(nextTarget));
            setQuestionNumber(prev => prev + 1);
            setSelectedAnswer(null);
        }
    }, [questionNumber, score, updateBestScore, guessableSpecies]);

    const handleAnswer = (speciesId: string) => {
        if (selectedAnswer) return;

        playSound('click');
        setSelectedAnswer(speciesId);
        if (speciesId === currentTarget.id) {
            playSound('correct');
            setScore(prev => prev + 10);
        } else {
            playSound('wrong');
        }

        setTimeout(() => {
            nextQuestion();
        }, 1200);
    };
    
    const resetGame = () => {
        setQuestionNumber(0);
        setScore(0);
        setIsFinished(false);
        setSelectedAnswer(null);
        const newTarget = guessableSpecies[Math.floor(Math.random() * guessableSpecies.length)];
        setCurrentTarget(newTarget);
        setOptions(generateOptions(newTarget));
    };
    
    if (isFinished) {
        return (
            <ResultDialog
                title="Tebakan Selesai!"
                score={score}
                message="Kamu punya mata yang jeli!"
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }

    return (
        <div className="p-8 bg-white rounded-2xl shadow-lg max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Siapakah Aku? ({questionNumber + 1}/{TOTAL_QUESTIONS})</h2>
            <div className="bg-gray-200 rounded-lg w-48 h-48 mx-auto mb-6 flex items-center justify-center">
                <span className="text-8xl text-gray-800" style={{filter: 'brightness(0)'}}>{currentTarget.emoji}</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {options.map(option => {
                    const isSelected = selectedAnswer === option.id;
                    const isCorrect = isSelected && option.id === currentTarget.id;
                    const isWrong = isSelected && option.id !== currentTarget.id;
                    
                    let buttonClass = "bg-sky-500 hover:bg-sky-600";
                    if (isCorrect) buttonClass = "bg-green-500";
                    if (isWrong) buttonClass = "bg-red-500";
                    
                    return (
                        <button
                            key={option.id}
                            onClick={() => handleAnswer(option.id)}
                            disabled={!!selectedAnswer}
                            className={`p-4 rounded-lg text-white font-bold text-lg transition-all ${buttonClass} disabled:opacity-75`}
                        >
                            {option.name}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default GuessGame;
