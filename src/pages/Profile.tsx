import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '@/contexts/GameContext';
import { achievements } from '@/data/words';
import XPBar from '@/components/game/XPBar';

const Profile = () => {
  const navigate = useNavigate();
  const { level, wordsLearned, accuracy, quizzesCompleted, coins, streak, earnedAchievements } = useGame();

  const stats = [
    { label: 'Words Learned', value: wordsLearned.length, emoji: '📖' },
    { label: 'Quizzes Done', value: quizzesCompleted, emoji: '🎮' },
    { label: 'Accuracy', value: `${accuracy}%`, emoji: '🎯' },
    { label: 'Coins', value: coins, emoji: '🪙' },
    { label: 'Streak', value: `${streak} days`, emoji: '🔥' },
    { label: 'Level', value: level, emoji: '⭐' },
  ];

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-lg mx-auto">
        <button onClick={() => navigate('/')} className="mb-4 text-sm font-fredoka text-muted-foreground hover:text-foreground transition-colors">← Back</button>

        <XPBar />

        {/* Avatar */}
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mt-6 text-center">
          <div className="w-24 h-24 mx-auto rounded-full game-gradient flex items-center justify-center text-5xl shadow-lg">
            🧑‍🎓
          </div>
          <h1 className="text-2xl font-fredoka font-bold mt-3">Word Explorer</h1>
          <p className="text-sm text-muted-foreground">Level {level} Adventurer</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="game-card p-3 text-center"
            >
              <span className="text-xl">{s.emoji}</span>
              <div className="font-fredoka font-bold text-lg mt-1">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <h2 className="text-xl font-fredoka font-bold mt-8 mb-3">🏅 Achievements</h2>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((a, i) => {
            const earned = earnedAchievements.some(e => e.id === a.id);
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`game-card p-3 flex items-center gap-3 ${earned ? 'border-game-yellow/40' : 'opacity-50 grayscale'}`}
              >
                <span className="text-2xl">{a.emoji}</span>
                <div>
                  <div className="font-fredoka font-semibold text-xs">{a.name}</div>
                  <div className="text-xs text-muted-foreground">{a.description}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Profile;
