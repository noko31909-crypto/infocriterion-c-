import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { words } from '@/data/words';
import { useGame } from '@/contexts/GameContext';

const DailyChallenge = () => {
  const navigate = useNavigate();
  const { wordsLearned, learnWord, completeDailyChallenge, dailyChallengeCompleted } = useGame();

  // Pick 5 unlearned words (or random if all learned)
  const [challengeWords] = useState(() => {
    const unlearned = words.filter(w => !wordsLearned.includes(w.id));
    const pool = unlearned.length >= 5 ? unlearned : words;
    return [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
  });

  const [learnedToday, setLearnedToday] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleLearn = (wordId: string) => {
    if (!learnedToday.includes(wordId)) {
      setLearnedToday(p => [...p, wordId]);
      learnWord(wordId);
    }
    setSelectedId(wordId);
  };

  const isDone = learnedToday.length >= 5;

  if (isDone && !dailyChallengeCompleted) {
    completeDailyChallenge();
  }

  const selected = challengeWords.find(w => w.id === selectedId);

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-lg mx-auto">
        <button onClick={() => navigate('/')} className="mb-4 text-sm font-fredoka text-muted-foreground">← Back</button>

        <h1 className="text-3xl font-fredoka font-bold mb-1">🌟 Daily Challenge</h1>
        <p className="text-sm text-muted-foreground mb-6">Learn all 5 words to earn +50 XP and +25 coins!</p>

        <div className="flex gap-2 mb-6">
          {challengeWords.map((_, i) => (
            <div key={i} className={`flex-1 h-2 rounded-full ${i < learnedToday.length ? 'game-gradient' : 'bg-muted'}`} />
          ))}
        </div>

        {isDone ? (
          <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="game-card p-8 text-center">
            <span className="text-5xl block mb-3">🎉</span>
            <h2 className="text-2xl font-fredoka font-bold">Challenge Complete!</h2>
            <p className="text-sm text-muted-foreground mt-2">+50 XP • +25 coins earned</p>
            <button onClick={() => navigate('/')} className="mt-6 game-button game-gradient text-primary-foreground">Back to Menu</button>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {challengeWords.map((word, i) => {
              const done = learnedToday.includes(word.id);
              const isSelected = selectedId === word.id;
              return (
                <motion.div key={word.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                  <button
                    onClick={() => handleLearn(word.id)}
                    className={`game-card-hover w-full p-4 text-left flex items-center gap-3 ${done ? 'border-game-green/40 bg-accent/5' : ''}`}
                  >
                    <span className="text-3xl">{word.emoji}</span>
                    <div className="flex-1">
                      <div className="font-fredoka font-semibold">{word.word}</div>
                      {isSelected && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="mt-2 text-sm text-muted-foreground">
                          <p>{word.definition}</p>
                          <p className="italic mt-1">"{word.example}"</p>
                        </motion.div>
                      )}
                    </div>
                    {done && <span className="text-game-green text-lg">✓</span>}
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyChallenge;
