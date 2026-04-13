import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWordsByCategory, categories } from '@/data/words';
import { useGame } from '@/contexts/GameContext';
import XPBar from '@/components/game/XPBar';

const LearnMode = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const { learnWord, wordsLearned } = useGame();
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  const cat = categories.find(c => c.id === categoryId);
  const catWords = getWordsByCategory(categoryId || '');
  const active = catWords.find(w => w.id === selectedWord);

  const handleSpeak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-lg mx-auto">
        <button onClick={() => navigate('/categories?mode=learn')} className="mb-4 text-sm font-fredoka text-muted-foreground hover:text-foreground transition-colors">
          ← Back
        </button>
        <XPBar />

        <h1 className="text-3xl font-fredoka font-bold mt-6 mb-2">
          {cat?.emoji} {cat?.name}
        </h1>
        <p className="text-sm text-muted-foreground mb-6">Tap a word to learn it!</p>

        <div className="grid grid-cols-2 gap-3">
          {catWords.map((word, i) => {
            const learned = wordsLearned.includes(word.id);
            return (
              <motion.button
                key={word.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => {
                  setSelectedWord(word.id);
                  learnWord(word.id);
                }}
                className={`game-card-hover p-4 flex flex-col items-center gap-2 ${learned ? 'border-game-green/40 bg-accent/10' : ''}`}
              >
                <span className="text-3xl">{word.emoji}</span>
                <span className="font-fredoka font-semibold text-sm">{word.word}</span>
                {learned && <span className="text-xs text-game-green">✓ Learned</span>}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedWord(null)}
            >
              <motion.div
                initial={{ scale: 0.8, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 30 }}
                onClick={e => e.stopPropagation()}
                className="game-card p-6 w-full max-w-sm"
              >
                <div className="text-center mb-4">
                  <span className="text-5xl block mb-2">{active.emoji}</span>
                  <h2 className="text-2xl font-fredoka font-bold">{active.word}</h2>
                  <button
                    onClick={() => handleSpeak(active.word)}
                    className="mt-2 text-sm text-primary font-semibold hover:underline"
                  >
                    🔊 Listen
                  </button>
                </div>

                <div className="space-y-3 text-left">
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Definition</span>
                    <p className="text-sm mt-1">{active.definition}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Example</span>
                    <p className="text-sm mt-1 italic text-muted-foreground">"{active.example}"</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      active.difficulty === 'easy' ? 'bg-accent/20 text-accent' :
                      active.difficulty === 'medium' ? 'bg-secondary/20 text-secondary' :
                      'bg-destructive/20 text-destructive'
                    }`}>
                      {active.difficulty}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedWord(null)}
                  className="mt-6 w-full game-button game-gradient text-primary-foreground text-base"
                >
                  Got it! ✨
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LearnMode;
