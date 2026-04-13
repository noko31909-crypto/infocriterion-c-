import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories, getWordsByCategory } from '@/data/words';
import { useGame } from '@/contexts/GameContext';
import XPBar from '@/components/game/XPBar';

const Categories = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'learn';
  const { unlockedCategories, wordsLearned } = useGame();

  const getCategoryProgress = (catId: string) => {
    const catWords = getWordsByCategory(catId);
    const learned = catWords.filter(w => wordsLearned.includes(w.id)).length;
    return Math.round((learned / catWords.length) * 100);
  };

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-lg mx-auto">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => navigate('/')}
          className="mb-4 text-sm font-fredoka text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Back to Menu
        </motion.button>

        <XPBar />

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-fredoka font-bold mt-6 mb-2 text-game-shadow"
        >
          {mode === 'quiz' ? '🎮 Choose Quiz' : mode === 'learn' ? '📖 Choose Category' : '📊 Categories'}
        </motion.h1>

        <div className="grid grid-cols-2 gap-4 mt-6">
          {categories.map((cat, i) => {
            const unlocked = unlockedCategories.includes(cat.id);
            const progress = getCategoryProgress(cat.id);

            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => unlocked && navigate(mode === 'quiz' ? `/quiz/${cat.id}` : `/learn/${cat.id}`)}
                disabled={!unlocked}
                className={`game-card-hover p-5 flex flex-col items-center gap-2 text-center ${!unlocked ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
              >
                <span className="text-4xl">{unlocked ? cat.emoji : '🔒'}</span>
                <span className="font-fredoka font-semibold text-base">{cat.name}</span>
                <span className="text-xs text-muted-foreground">{cat.description}</span>
                {unlocked && (
                  <div className="w-full mt-2">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className={`h-full ${cat.gradientClass} rounded-full transition-all`} style={{ width: `${progress}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground mt-1">{progress}%</span>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Categories;
