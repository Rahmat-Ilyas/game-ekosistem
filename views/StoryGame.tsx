
import React, { useState } from 'react';
import { storyData } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { StoryNode } from '../types';
import { useSound } from '../hooks/useSound';

const StoryGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { unlockEnding, updateBestScore } = useGame();
    const { playSound } = useSound();
    const [currentNode, setCurrentNode] = useState<StoryNode>(storyData['start']);
    const [isFinished, setIsFinished] = useState(false);

    const handleChoice = (nextId: string) => {
        playSound('click');
        const nextNode = storyData[nextId];
        if (nextNode) {
            setCurrentNode(nextNode);
            if (nextNode.ending) {
                if (nextNode.ending === 'seimbang') {
                    playSound('correct');
                } else {
                    playSound('wrong');
                }
                unlockEnding(nextNode.ending);
                updateBestScore('story', nextNode.ending === 'seimbang' ? 100 : 20);
                setIsFinished(true);
            }
        }
    };
    
    const resetGame = () => {
        setCurrentNode(storyData['start']);
        setIsFinished(false);
    }
    
    if (isFinished && currentNode.ending) {
        const isBalanced = currentNode.ending === 'seimbang';
        return (
            <ResultDialog
                title={isBalanced ? "Ekosistem Seimbang!" : "Ekosistem Terganggu!"}
                score={isBalanced ? 100 : 20}
                message={currentNode.text}
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }

    return (
        <div className="p-8 bg-white rounded-2xl shadow-lg max-w-xl mx-auto text-center">
            <p className="text-xl text-gray-700 mb-8 min-h-[100px]">{currentNode.text}</p>
            <div className="flex flex-col gap-4">
                {currentNode.choices?.map(choice => (
                    <button
                        key={choice.nextId}
                        onClick={() => handleChoice(choice.nextId)}
                        className="bg-amber-500 text-white font-bold py-3 px-6 rounded-full hover:bg-amber-600 transition-transform hover:scale-105"
                    >
                        {choice.text}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default StoryGame;
