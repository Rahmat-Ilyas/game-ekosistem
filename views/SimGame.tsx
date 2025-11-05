
import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { useSound } from '../hooks/useSound';

const SimGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();
    const [producers, setProducers] = useState(50);
    const [herbivores, setHerbivores] = useState(20);
    const [predators, setPredators] = useState(5);
    const [round, setRound] = useState(0);
    const [stableRounds, setStableRounds] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [message, setMessage] = useState("Atur populasi awal dan jalankan simulasi!");

    const runRound = () => {
        playSound('click');
        let p = producers, h = herbivores, pr = predators;
        
        // Growth
        p = p * 1.1;
        
        // Consumption
        p = p - h * 0.4;
        h = h - pr * 0.3;
        
        // Reproduction based on food
        h = h + (h * (producers / (h * 5 + 1)) * 0.2);
        pr = pr + (pr * (herbivores / (pr * 4 + 1)) * 0.1);
        
        // Clamping values
        p = Math.max(0, Math.min(100, Math.round(p)));
        h = Math.max(0, Math.min(100, Math.round(h)));
        pr = Math.max(0, Math.min(100, Math.round(pr)));

        setProducers(p);
        setHerbivores(h);
        setPredators(pr);
        setRound(r => r + 1);

        const isStable = p > 30 && h > 10 && pr > 2 && p < 90 && h < 70 && pr < 40;

        if (isStable) {
            setStableRounds(s => s + 1);
            setMessage("Kondisi stabil! Pertahankan!");
        } else {
            setStableRounds(0);
            if(p === 0 || h === 0) setMessage("Salah satu populasi punah! Ekosistem runtuh.");
            else setMessage("Populasi tidak seimbang. Coba lagi!");
        }

        if (stableRounds + 1 >= 5) {
            playSound('correct');
            setIsFinished(true);
            updateBestScore('sim', 100);
        } else if (p === 0 || h === 0 || pr === 0) {
            playSound('wrong');
            setIsFinished(true);
            updateBestScore('sim', stableRounds * 20);
        }
    };
    
    const resetGame = () => {
        setProducers(50);
        setHerbivores(20);
        setPredators(5);
        setRound(0);
        setStableRounds(0);
        setIsFinished(false);
        setMessage("Atur populasi awal dan jalankan simulasi!");
    };

    if (isFinished) {
        return (
            <ResultDialog
                title={stableRounds >= 5 ? "Ekosistem Seimbang!" : "Ekosistem Runtuh!"}
                score={stableRounds * 20}
                message={stableRounds >= 5 ? `Kamu berhasil menjaga keseimbangan selama ${stableRounds} ronde!` : `Keseimbangan hanya bertahan ${stableRounds} ronde.`}
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }
    
    return (
        <div className="p-8 bg-white rounded-2xl shadow-lg max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-4">Simulasi Kebun (Ronde {round})</h2>
            <div className="space-y-4 mb-6">
                <div>
                    <label className="font-bold">🌿 Produsen: {producers}</label>
                    <input type="range" min="1" max="100" value={producers} onChange={e => setProducers(+e.target.value)} className="w-full" disabled={round > 0} />
                </div>
                <div>
                    <label className="font-bold">🐰 Herbivora: {herbivores}</label>
                    <input type="range" min="1" max="100" value={herbivores} onChange={e => setHerbivores(+e.target.value)} className="w-full" disabled={round > 0} />
                </div>
                <div>
                    <label className="font-bold">🐍 Predator: {predators}</label>
                    <input type="range" min="1" max="100" value={predators} onChange={e => setPredators(+e.target.value)} className="w-full" disabled={round > 0} />
                </div>
            </div>
            <div className="text-center">
                <button onClick={runRound} className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600">
                    Jalankan Ronde
                </button>
            </div>
            <p className="mt-4 text-center text-lg font-semibold text-sky-700 h-8">{message}</p>
        </div>
    );
};

export default SimGame;
