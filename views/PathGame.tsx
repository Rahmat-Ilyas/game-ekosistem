
import React, { useState, useMemo } from 'react';
import { speciesData, foodChain } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { Species, SpeciesRole } from '../types';
import { useSound } from '../hooks/useSound';

const GRID_SIZE = 4;
const TARGET_CONNECTIONS = 3;

interface Node extends Species {
  x: number;
  y: number;
}

const generateNodes = (): Node[] => {
    const producers = speciesData.filter(s => s.role === SpeciesRole.PRODUSEN).slice(0, 2);
    const consumers1 = speciesData.filter(s => s.role === SpeciesRole.KONSUMEN_1).slice(0, 2);
    const consumers2 = speciesData.filter(s => s.role === SpeciesRole.KONSUMEN_2).slice(0, 1);
    const consumers3 = speciesData.filter(s => s.role === SpeciesRole.KONSUMEN_3).slice(0, 1);
    
    const levelSpecies = [...producers, ...consumers1, ...consumers2, ...consumers3].sort(() => Math.random() - 0.5);
    
    const positions = new Set<string>();
    const nodes: Node[] = [];

    levelSpecies.forEach(species => {
        let x, y;
        do {
            x = Math.floor(Math.random() * GRID_SIZE);
            y = Math.floor(Math.random() * GRID_SIZE);
        } while (positions.has(`${x},${y}`));
        positions.add(`${x},${y}`);
        nodes.push({ ...species, x, y });
    });
    return nodes;
};

const PathGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();
    const [nodes, setNodes] = useState<Node[]>(generateNodes());
    const [connections, setConnections] = useState<[string, string][]>([]);
    const [selectedNode, setSelectedNode] = useState<string | null>(null);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const handleNodeClick = (nodeId: string) => {
        playSound('click');
        if (!selectedNode) {
            setSelectedNode(nodeId);
        } else if (selectedNode !== nodeId) {
            const newConnections = [...connections, [selectedNode, nodeId] as [string, string]];
            setConnections(newConnections);
            setSelectedNode(null);
        } else {
            setSelectedNode(null);
        }
    };
    
    const validatePaths = () => {
        playSound('click');
        let correctPaths = 0;
        connections.forEach(([fromId, toId]) => {
            const toNode = getNodeById(toId);
            const eaterList = foodChain[toNode?.name.toLowerCase() as keyof typeof foodChain] || foodChain[toId];

            if (eaterList && eaterList.includes(fromId)) {
                correctPaths++;
            }
        });

        const finalScore = Math.floor((correctPaths / connections.length) * 100) || 0;
        if (finalScore > 80) playSound('correct'); else playSound('wrong');
        setScore(finalScore);
        updateBestScore('path', finalScore);
        setIsFinished(true);
    };

    const resetGame = () => {
        setNodes(generateNodes());
        setConnections([]);
        setSelectedNode(null);
        setIsFinished(false);
        setScore(0);
    };
    
    const getNodeById = (id: string) => nodes.find(n => n.id === id);

    if (isFinished) {
        return (
            <ResultDialog
                title={score >= 80 ? "Benar Sekali!" : "Hampir Benar!"}
                score={score}
                message="Kamu telah mencoba menyusun rantai makanan."
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }
    
    return (
        <div className="p-4 bg-white rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-2">Buat Rantai Makanan!</h2>
            <p className="text-center text-gray-600 mb-4">Klik satu makhluk, lalu klik yang memakannya. Buat {TARGET_CONNECTIONS} hubungan.</p>
            <div className="relative w-full aspect-square max-w-lg mx-auto bg-green-100 rounded-lg grid" style={{gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`}}>
                {nodes.map(node => (
                    <div key={node.id} style={{ gridColumn: node.x + 1, gridRow: node.y + 1 }} className="flex items-center justify-center p-1">
                        <div className="flex flex-col items-center text-center">
                            <button 
                                onClick={() => handleNodeClick(node.id)}
                                className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl transition-all duration-300 shadow-md ${selectedNode === node.id ? 'bg-amber-400 scale-110 ring-4 ring-amber-300' : 'bg-white'}`}
                            >
                                {node.emoji}
                            </button>
                            <p className="mt-1 text-xs font-bold text-gray-800">{node.name}</p>
                        </div>
                    </div>
                ))}
                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                            <polygon points="0 0, 10 3.5, 0 7" fill="black" />
                        </marker>
                    </defs>
                    {connections.map(([fromId, toId], i) => {
                        const fromNode = getNodeById(fromId);
                        const toNode = getNodeById(toId);
                        if (!fromNode || !toNode) return null;
                        
                        const x1 = ((fromNode.x + 0.5) / GRID_SIZE) * 100;
                        const y1 = ((fromNode.y + 0.5) / GRID_SIZE) * 100;
                        const x2 = ((toNode.x + 0.5) / GRID_SIZE) * 100;
                        const y2 = ((toNode.y + 0.5) / GRID_SIZE) * 100;

                        const dx = x2 - x1;
                        const dy = y2 - y1;
                        const dist = Math.sqrt(dx*dx + dy*dy);
                        if(dist === 0) return null;

                        const radius = 6.25; // Node radius in percent (w-16 is 4rem, container is max-w-lg 32rem -> 2rem/32rem -> 6.25%)
                        
                        const startX = x1 + (dx / dist) * radius;
                        const startY = y1 + (dy / dist) * radius;
                        const endX = x2 - (dx / dist) * radius;
                        const endY = y2 - (dy / dist) * radius;


                        return (
                            <line key={i} x1={`${startX}%`} y1={`${startY}%`} x2={`${endX}%`} y2={`${endY}%`} stroke="black" strokeWidth="3" markerEnd="url(#arrowhead)" />
                        );
                    })}
                </svg>
            </div>
            <div className="text-center mt-4">
                <button 
                  onClick={validatePaths}
                  disabled={connections.length === 0}
                  className="bg-green-500 text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 disabled:bg-gray-400 transition"
                >
                    Periksa Jawaban
                </button>
            </div>
        </div>
    );
};

export default PathGame;
