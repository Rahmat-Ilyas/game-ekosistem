export type GameModeId = 'quiz' | 'match' | 'path' | 'sim' | 'story' | 'guess' | 'foodweb' | 'impact' | 'detective' | 'adaptation' | 'lifecycle' | 'conservation';
export type View = 'home' | 'guide' | 'modes' | 'game';

export interface User {
  uid: string;
  displayName: string | null;
}

export enum SpeciesRole {
  PRODUSEN = 'Produsen',
  KONSUMEN_1 = 'Konsumen I',
  KONSUMEN_2 = 'Konsumen II',
  KONSUMEN_3 = 'Konsumen III',
  PENGURAI = 'Pengurai',
}

export interface Species {
  id: string;
  name: string;
  role: SpeciesRole;
  emoji: string;
  silhouette?: string;
  sound?: string;
  // Clues for Detective Mode
  clues?: {
    habitat: string;
    diet: string;
    fact: string;
  };
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface StoryChoice {
  text: string;
  nextId: string;
}

export interface StoryNode {
  id: string;
  text: string;
  choices?: StoryChoice[];
  ending?: 'seimbang' | 'terganggu';
}

export interface Progress {
  bestScores: Record<GameModeId, number>;
  badges: string[];
  unlockedEndings: string[];
}

export interface Settings {
  isSoundOn: boolean;
}

export interface ImpactEvent {
    id: string;
    title: string;
    description: string;
    choices: [ImpactChoice, ImpactChoice, ImpactChoice, ImpactChoice];
}

export interface ImpactChoice {
    text: string;
    outcome: {
        producers: number; // change factor
        herbivores: number;
        predators: number;
        message: string;
    };
    isCorrect?: boolean;
}

export interface AdaptationItem {
    species: Species;
    habitat: string;
    habitatEmoji: string;
    adaptations: {
        text: string;
        isCorrect: boolean;
    }[];
}

export interface LifecycleItem {
    name: string;
    emoji: string;
    stages: string[];
}

export interface ConservationScenario {
    id: string;
    title: string;
    problem: string;
    emoji: string;
    solutions: {
        text: string;
        isCorrect: boolean;
        explanation: string;
    }[];
}