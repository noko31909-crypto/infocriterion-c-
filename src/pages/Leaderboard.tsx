import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { leaderboardData } from '@/data/words';
import { useGame } from '@/contexts/GameContext';

const Leaderboard = () => {
  const navigate = useNavigate();
  const { level, wordsLearned } = useGame();
  const playerScore = wordsLearned.length * 50 + level * 100;

  const allEntries = [...leaderboardData, { name: 'You ⬅️', score: playerScore, level, avatar: '🧑‍🎓' }]
    .sort((a, b) => b.score - a.score);

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-lg mx-auto">
        <button onClick={() => navigate('/')} className="mb-4 text-sm font-fredoka text-muted-foreground hover:text-foreground">← Back</button>

        <h1 className="text-3xl font-fredoka font-bold mb-6">🏆 Leaderboard</h1>

        <div className="space-y-2">
          {allEntries.map((entry, i) => {
            const isPlayer = entry.name.includes('You');
            return (
              <motion.div
                key={entry.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`game-card p-4 flex items-center gap-3 ${isPlayer ? 'border-primary border-2 bg-primary/5' : ''}`}
              >
                <span className={`w-8 text-center font-fredoka font-bold text-lg ${i === 0 ? 'text-game-yellow' : i === 1 ? 'text-muted-foreground' : i === 2 ? 'text-game-orange' : 'text-muted-foreground'}`}>
                  {i < 3 ? ['🥇', '🥈', '🥉'][i] : `${i + 1}`}
                </span>
                <span className="text-2xl">{entry.avatar}</span>
                <div className="flex-1">
                  <div className="font-fredoka font-semibold text-sm">{entry.name}</div>
                  <div className="text-xs text-muted-foreground">Level {entry.level}</div>
                </div>
                <span className="font-fredoka font-bold text-primary">{entry.score.toLocaleString()}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
