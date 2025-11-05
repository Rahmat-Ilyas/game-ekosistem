import React, { createContext, useContext, ReactNode, useCallback, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Progress, Settings, GameModeId, User } from '../types';
import { auth, db, googleProvider } from '../firebase';
import { onAuthStateChanged, signInWithPopup, signOut, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

const defaultProgress: Progress = {
  bestScores: {
    quiz: 0, match: 0, path: 0, sim: 0, story: 0, guess: 0,
    foodweb: 0, impact: 0, detective: 0, adaptation: 0, lifecycle: 0, conservation: 0,
  },
  badges: [],
  unlockedEndings: [],
};

const defaultSettings: Settings = {
  isSoundOn: true,
};

interface GameContextType {
  user: User | null;
  progress: Progress;
  settings: Settings;
  loading: boolean;
  updateBestScore: (mode: GameModeId, score: number) => void;
  addBadge: (badge: string) => void;
  unlockEnding: (ending: string) => void;
  toggleSound: () => void;
  resetProgress: () => void;
  signInWithGoogle: () => void;
  signOutUser: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const [settings, setSettings] = useLocalStorage<Settings>('ecosystem-settings', defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
          setProgress(userDoc.data().progress as Progress);
        } else {
          await setDoc(userDocRef, { progress: defaultProgress });
          setProgress(defaultProgress);
        }
        setUser({ uid: firebaseUser.uid, displayName: firebaseUser.displayName });
      } else {
        setUser(null);
        setProgress(defaultProgress);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);
  
  const updateFirestoreProgress = async (newProgress: Partial<Progress>) => {
    if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        // Use setDoc with merge to create or update parts of the document
        await setDoc(userDocRef, { progress: newProgress }, { merge: true });
    }
  };

  const updateBestScore = useCallback(async (mode: GameModeId, score: number) => {
    if (!user) return;
    
    setProgress(prev => {
      if (score > (prev.bestScores[mode] || 0)) {
        const newBestScores = {
            ...prev.bestScores,
            [mode]: score,
        };
        const newProgress = { ...prev, bestScores: newBestScores };
        updateFirestoreProgress({ bestScores: newBestScores });
        return newProgress;
      }
      return prev;
    });
  }, [user]);
  
  const addBadge = useCallback(async (badge: string) => {
    if (!user) return;
    setProgress(prev => {
        if (!prev.badges.includes(badge)) {
            const newBadges = [...prev.badges, badge];
            updateFirestoreProgress({ badges: newBadges });
            return { ...prev, badges: newBadges };
        }
        return prev;
    });
  }, [user]);

  const unlockEnding = useCallback(async (ending: string) => {
    if (!user) return;
     setProgress(prev => {
        if (!prev.unlockedEndings.includes(ending)) {
            const newUnlockedEndings = [...prev.unlockedEndings, ending];
            updateFirestoreProgress({ unlockedEndings: newUnlockedEndings });
            return { ...prev, unlockedEndings: newUnlockedEndings };
        }
        return prev;
    });
  }, [user]);

  const toggleSound = useCallback(() => {
    setSettings(prev => ({ ...prev, isSoundOn: !prev.isSoundOn }));
  }, [setSettings]);
  
  const resetProgress = useCallback(async () => {
    if (user) {
        setProgress(defaultProgress);
        await setDoc(doc(db, 'users', user.uid), { progress: defaultProgress });
    }
  }, [user]);
  
  const signInWithGoogle = async () => {
      try {
          await signInWithPopup(auth, googleProvider);
      } catch (error) {
          console.error("Error signing in with Google: ", error);
      }
  };

  const signOutUser = async () => {
      try {
          await signOut(auth);
      } catch (error) {
          console.error("Error signing out: ", error);
      }
  };

  const value = { user, progress, settings, loading, updateBestScore, addBadge, unlockEnding, toggleSound, resetProgress, signInWithGoogle, signOutUser };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
