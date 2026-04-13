import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { achievements as allAchievements } from '@/data/words';

interface GameState {
  xp: number;
  level: number;
  wordsLearned: string[];
  quizzesCompleted: number;
  totalCorrect: number;
  totalAnswered: number;
  coins: number;
  streak: number;
  lastPlayDate: string | null;
  unlockedCategories: string[];
  achievementsEarned: string[];
  dailyChallengeCompleted: boolean;
  dailyChallengeDate: string | null;
  difficulty: 'easy' | 'medium' | 'hard';
  soundEnabled: boolean;
}

interface GameContextType extends GameState {
  addXP: (amount: number) => void;
  learnWord: (wordId: string) => void;
  completeQuiz: (correct: number, total: number) => void;
  addCoins: (amount: number) => void;
  completeDailyChallenge: () => void;
  setDifficulty: (d: 'easy' | 'medium' | 'hard') => void;
  setSoundEnabled: (s: boolean) => void;
  xpForNextLevel: number;
  accuracy: number;
  earnedAchievements: typeof allAchievements;
}

const defaultState: GameState = {
  xp: 0, level: 1, wordsLearned: [], quizzesCompleted: 0,
  totalCorrect: 0, totalAnswered: 0, coins: 0, streak: 0,
  lastPlayDate: null, unlockedCategories: ['animals', 'food'],
  achievementsEarned: [], dailyChallengeCompleted: false,
  dailyChallengeDate: null, difficulty: 'easy', soundEnabled: true,
};

const GameContext = createContext<GameContextType | null>(null);

const XP_PER_LEVEL = 100;

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('wordquest-state');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Check streak
      const today = new Date().toDateString();
      if (parsed.lastPlayDate && parsed.lastPlayDate !== today) {
        const last = new Date(parsed.lastPlayDate);
        const diff = Math.floor((Date.now() - last.getTime()) / 86400000);
        if (diff > 1) parsed.streak = 0;
      }
      // Reset daily challenge if new day
      if (parsed.dailyChallengeDate !== today) {
        parsed.dailyChallengeCompleted = false;
        parsed.dailyChallengeDate = today;
      }
      return parsed;
    }
    return { ...defaultState, dailyChallengeDate: new Date().toDateString() };
  });

  useEffect(() => {
    localStorage.setItem('wordquest-state', JSON.stringify(state));
  }, [state]);

  const addXP = useCallback((amount: number) => {
    setState(s => {
      let newXP = s.xp + amount;
      let newLevel = s.level;
      const needed = newLevel * XP_PER_LEVEL;
      while (newXP >= needed) {
        newXP -= needed;
        newLevel++;
      }
      const newUnlocked = [...s.unlockedCategories];
      if (newLevel >= 3 && !newUnlocked.includes('nature')) newUnlocked.push('nature');
      if (newLevel >= 5 && !newUnlocked.includes('objects')) newUnlocked.push('objects');
      return { ...s, xp: newXP, level: newLevel, unlockedCategories: newUnlocked, lastPlayDate: new Date().toDateString() };
    });
  }, []);

  const learnWord = useCallback((wordId: string) => {
    setState(s => {
      if (s.wordsLearned.includes(wordId)) return s;
      const today = new Date().toDateString();
      let newStreak = s.streak;
      if (s.lastPlayDate !== today) newStreak = s.lastPlayDate ? newStreak + 1 : 1;
      return { ...s, wordsLearned: [...s.wordsLearned, wordId], lastPlayDate: today, streak: newStreak };
    });
    addXP(10);
  }, [addXP]);

  const completeQuiz = useCallback((correct: number, total: number) => {
    setState(s => ({ ...s, quizzesCompleted: s.quizzesCompleted + 1, totalCorrect: s.totalCorrect + correct, totalAnswered: s.totalAnswered + total }));
    addXP(correct * 20);
  }, [addXP]);

  const addCoins = useCallback((amount: number) => {
    setState(s => ({ ...s, coins: s.coins + amount }));
  }, []);

  const completeDailyChallenge = useCallback(() => {
    setState(s => ({ ...s, dailyChallengeCompleted: true }));
    addXP(50);
    addCoins(25);
  }, [addXP, addCoins]);

  const setDifficulty = useCallback((d: 'easy' | 'medium' | 'hard') => {
    setState(s => ({ ...s, difficulty: d }));
  }, []);

  const setSoundEnabled = useCallback((soundEnabled: boolean) => {
    setState(s => ({ ...s, soundEnabled }));
  }, []);

  const accuracy = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
  const xpForNextLevel = state.level * XP_PER_LEVEL;

  const earnedAchievements = allAchievements.filter(a => {
    switch (a.type) {
      case 'words': return state.wordsLearned.length >= a.requirement;
      case 'quizzes': return state.quizzesCompleted >= a.requirement;
      case 'accuracy': return accuracy >= a.requirement && state.totalAnswered > 0;
      case 'level': return state.level >= a.requirement;
      case 'streak': return state.streak >= a.requirement;
      default: return false;
    }
  });

  return (
    <GameContext.Provider value={{ ...state, addXP, learnWord, completeQuiz, addCoins, completeDailyChallenge, setDifficulty, setSoundEnabled, xpForNextLevel, accuracy, earnedAchievements }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be inside GameProvider');
  return ctx;
};
