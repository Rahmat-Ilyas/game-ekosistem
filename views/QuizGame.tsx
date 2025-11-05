
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { quizQuestions } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { useSound } from '../hooks/useSound';

const TIME_PER_QUESTION = 30;

interface QuizGameProps {
  onBack: () => void;
}

const QuizGame: React.FC<QuizGameProps> = ({ onBack }) => {
  const { updateBestScore } = useGame();
  const { playSound } = useSound();
  
  const shuffledQuestions = useMemo(() => [...quizQuestions].sort(() => Math.random() - 0.5), []);
  
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const currentQuestion = shuffledQuestions[questionIndex];

  const nextQuestion = useCallback(() => {
    setSelectedAnswer(null);
    if (questionIndex < shuffledQuestions.length - 1) {
      setQuestionIndex(prev => prev + 1);
      setTimeLeft(TIME_PER_QUESTION);
    } else {
      setIsGameOver(true);
      updateBestScore('quiz', score);
    }
  }, [questionIndex, shuffledQuestions.length, updateBestScore, score]);

  useEffect(() => {
    if (isGameOver) return;

    if (timeLeft === 0) {
      nextQuestion();
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isGameOver, nextQuestion]);

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return;

    playSound('click');
    setSelectedAnswer(answer);
    if (answer === currentQuestion.correctAnswer) {
      playSound('correct');
      setScore(prev => prev + 10);
    } else {
      playSound('wrong');
    }
    setTimeout(() => {
        nextQuestion();
    }, 1000);
  };
  
  const resetGame = () => {
      setQuestionIndex(0);
      setScore(0);
      setTimeLeft(TIME_PER_QUESTION);
      setIsGameOver(false);
      setSelectedAnswer(null);
  }

  if (isGameOver) {
    return (
      <ResultDialog
        title="Kuis Selesai!"
        score={score}
        message="Pengetahuanmu tentang ekosistem hebat!"
        onRetry={resetGame}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="p-8 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <div className="text-lg font-bold">Skor: <span className="text-green-600">{score}</span></div>
        <div className="text-lg font-bold">Waktu: <span className="text-red-500">{timeLeft}s</span></div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
        <div className="bg-red-500 h-4 rounded-full" style={{ width: `${(timeLeft / TIME_PER_QUESTION) * 100}%`, transition: 'width 1s linear' }}></div>
      </div>
      <h3 className="text-2xl font-semibold text-center mb-6">{currentQuestion.question}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentQuestion.options.map(option => {
          const isSelected = selectedAnswer === option;
          const isCorrect = isSelected && option === currentQuestion.correctAnswer;
          const isWrong = isSelected && option !== currentQuestion.correctAnswer;
          
          let buttonClass = "bg-sky-500 hover:bg-sky-600";
          if (isCorrect) buttonClass = "bg-green-500";
          if (isWrong) buttonClass = "bg-red-500";
          
          return (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              disabled={!!selectedAnswer}
              className={`p-4 rounded-lg text-white font-bold text-lg transition-all ${buttonClass} disabled:opacity-75`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizGame;
