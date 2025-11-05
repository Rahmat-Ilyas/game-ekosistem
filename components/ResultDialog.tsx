
import React, { ReactNode } from 'react';
import { useSound } from '../hooks/useSound';

interface ResultDialogProps {
  title: string;
  score: number;
  message: string;
  onRetry: () => void;
  onBack: () => void;
  children?: ReactNode;
}

export const ResultDialog: React.FC<ResultDialogProps> = ({ title, score, message, onRetry, onBack, children }) => {
  const { playSound } = useSound();

  const handleRetry = () => {
    playSound('click');
    onRetry();
  };

  const handleBack = () => {
    playSound('click');
    onBack();
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 shadow-2xl text-center max-w-sm w-full animate-fade-in-up">
        <h2 className="text-3xl font-bold text-sky-600">{title}</h2>
        <div className="my-6">
          <p className="text-lg text-gray-600">Skor Kamu:</p>
          <p className="text-6xl font-bold text-amber-500">{score}</p>
        </div>
        <p className="text-gray-700 mb-6">{message}</p>
        {children}
        <div className="flex gap-4 justify-center mt-8">
          <button
            onClick={handleRetry}
            className="bg-green-500 text-white font-bold py-3 px-6 rounded-full hover:bg-green-600 transition-transform hover:scale-105"
          >
            Coba Lagi
          </button>
          <button
            onClick={handleBack}
            className="bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-full hover:bg-gray-300 transition-transform hover:scale-105"
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
};
