import { useGame } from '@/contexts/GameContext';
import { motion } from 'framer-motion';

const XPBar = () => {
  const { xp, level, xpForNextLevel, coins, streak } = useGame();
  const progress = (xp / xpForNextLevel) * 100;

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="w-full max-w-lg mx-auto"
    >
      <div className="flex items-center justify-between mb-1 text-sm font-nunito font-semibold">
        <div className="flex items-center gap-3">
          <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-fredoka">
            LVL {level}
          </span>
          {streak > 0 && (
            <span className="text-game-orange text-xs">🔥 {streak} day streak</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-game-yellow text-xs">🪙 {coins}</span>
          <span className="text-muted-foreground text-xs">{xp}/{xpForNextLevel} XP</span>
        </div>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full game-gradient rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
    </motion.div>
  );
};

export default XPBar;
