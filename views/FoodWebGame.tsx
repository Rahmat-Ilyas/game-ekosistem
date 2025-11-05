
import React, { useState } from 'react';
import { speciesData, foodChain } from '../data';
import { useGame } from '../context/GameContext';
import { ResultDialog } from '../components/ResultDialog';
import { Species, SpeciesRole } from '../types';
import { useSound } from '../hooks/useSound';

interface Node extends Species {
  x: number;
  y: number;
}

const generateWebNodes = (): Node[] => {
    const producers = speciesData.filter(s => s.role === SpeciesRole.PRODUSEN);
    const consumers1 = speciesData.filter(s => s.role === SpeciesRole.KONSUMEN_1);
    const consumers2 = speciesData.filter(s => s.role === SpeciesRole.KONSUMEN_2);
    const consumers3 = speciesData.filter(s => s.role === SpeciesRole.KONSUMEN_3);
    const decomposers = speciesData.filter(s => s.role === SpeciesRole.PENGURAI);

    const levelSpecies = [...producers, ...consumers1, ...consumers2, ...consumers3, ...decomposers];
    const nodes: Node[] = [];
    const GRID_SIZE = 5;

    const positions = new Set<string>();
    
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

const FoodWebGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const { updateBestScore } = useGame();
    const { playSound } = useSound();
    const [nodes, setNodes] = useState<Node[]>(generateWebNodes());
    const [connections, setConnections] = useState<[string, string][]>([]);
    const [selectedNode, setSelectedNode] = useState<string | null>(null);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const getNodeById = (id: string) => nodes.find(n => n.id === id);

    const handleNodeClick = (nodeId: string) => {
        playSound('click');
        const clickedNode = getNodeById(nodeId);
        if (!clickedNode) return;
        
        if (!selectedNode) {
            if (clickedNode.role !== SpeciesRole.PENGURAI) {
                 setSelectedNode(nodeId);
            }
        } else if (selectedNode !== nodeId) {
            const newConnection: [string, string] = [selectedNode, nodeId];
            if (!connections.some(c => c[0] === newConnection[0] && c[1] === newConnection[1])) {
                 setConnections(prev => [...prev, newConnection]);
            }
            setSelectedNode(null);
        } else {
            setSelectedNode(null);
        }
    };
    
    const validateWeb = () => {
        playSound('click');
        let correctConnections = 0;

        connections.forEach(([fromId, toId]) => {
            const fromNode = getNodeById(fromId);
            const toNode = getNodeById(toId);
            if (!fromNode || !toNode) return;
            
            const eaterList = foodChain[toNode.id as keyof typeof foodChain];
            if (eaterList && eaterList.includes(fromNode.id)) {
                correctConnections++;
            }
            if (toNode.role === SpeciesRole.PENGURAI && fromNode.role !== SpeciesRole.PRODUSEN) {
                 correctConnections++;
            }
        });
        
        const finalScore = Math.max(0, Math.min(100, Math.floor((correctConnections / (connections.length || 1)) * 100)));
        if (finalScore > 80) playSound('correct'); else playSound('wrong');
        setScore(finalScore);
        updateBestScore('foodweb', finalScore);
        setIsFinished(true);
    };

    const resetGame = () => {
        setNodes(generateWebNodes());
        setConnections([]);
        setSelectedNode(null);
        setIsFinished(false);
        setScore(0);
    };

    if (isFinished) {
        return (
            <ResultDialog
                title="Jaring Makanan Dibuat!"
                score={score}
                message={`Kamu membuat ${connections.length} hubungan dan ${score}% di antaranya benar.`}
                onRetry={resetGame}
                onBack={onBack}
            />
        );
    }
    
    return (
        <div className="p-4 bg-white rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-center mb-2">Buat Jaring-Jaring Makanan!</h2>
            <p className="text-center text-gray-600 mb-4">Hubungkan sebanyak mungkin makhluk hidup dengan benar.</p>
            <div className="relative w-full aspect-square max-w-2xl mx-auto bg-green-100 rounded-lg grid grid-cols-5">
                {nodes.map(node => (
                    <div key={node.id} style={{ gridColumn: node.x + 1, gridRow: node.y + 1 }} className="flex items-center justify-center p-1">
                        <div className="flex flex-col items-center text-center">
                            <button 
                                onClick={() => handleNodeClick(node.id)}
                                className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl transition-all duration-300 shadow-md ${selectedNode === node.id ? 'bg-amber-400 scale-110 ring-4 ring-amber-300' : 'bg-white'}`}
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
                            <polygon points="0 0, 10 3.5, 0 7" fill="#334155" />
                        </marker>
                    </defs>
                    {connections.map(([fromId, toId], i) => {
                        const fromNode = getNodeById(fromId);
                        const toNode = getNodeById(toId);
                        if (!fromNode || !toNode) return null;
                        
                        const GRID_SIZE = 5;
                        const x1 = ((fromNode.x + 0.5) / GRID_SIZE) * 100;
                        const y1 = ((fromNode.y + 0.5) / GRID_SIZE) * 100;
                        const x2 = ((toNode.x + 0.5) / GRID_SIZE) * 100;
                        const y2 = ((toNode.y + 0.5) / GRID_SIZE) * 100;

                        const dx = x2 - x1;
                        const dy = y2 - y1;
                        const dist = Math.sqrt(dx*dx + dy*dy);
                        if(dist === 0) return null;

                        const radius = 5.5; 
                        
                        const startX = x1 + (dx / dist) * radius;
                        const startY = y1 + (dy / dist) * radius;
                        const endX = x2 - (dx / dist) * radius;
                        const endY = y2 - (dy / dist) * radius;

                        return (
                            <line key={i} x1={`${startX}%`} y1={`${startY}%`} x2={`${endX}%`} y2={`${endY}%`} stroke="#334155" strokeWidth="2" markerEnd="url(#arrowhead)" />
                        );
                    })}
                </svg>
            </div>
            <div className="text-center mt-4">
                <button 
                  onClick={validateWeb}
                  disabled={connections.length === 0}
                  className="bg-green-500 text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 disabled:bg-gray-400 transition"
                >
                    Periksa Jaring Makanan
                </button>
            </div>
        </div>
    );
};

export default FoodWebGame;
