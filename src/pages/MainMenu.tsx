import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FloatingIcons from '@/components/game/FloatingIcons';
import XPBar from '@/components/game/XPBar';
import { useGame } from '@/contexts/GameContext';

const MainMenu = () => {
  const navigate = useNavigate();
  const { level, dailyChallengeCompleted } = useGame();

  const menuItems = [
    { label: '🎮  Play Quiz', path: '/categories?mode=quiz', color: 'game-gradient' },
    { label: '📖  Learn Words', path: '/categories?mode=learn', color: 'game-gradient-warm' },
    { label: '🧩  Sorting Game', path: '/sorting', color: 'game-gradient-cool' },
    { label: '📊  Categories', path: '/categories', color: 'game-gradient-sunset' },
  ];

  const secondaryItems = [
    { label: '👤 Profile', path: '/profile' },
    { label: '🏆 Leaderboard', path: '/leaderboard' },
    { label: '⚙️ Settings', path: '/settings' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <FloatingIcons />

      <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          className="text-center relative"
        >
          <h1 className="text-5xl md:text-6xl font-fredoka font-bold text-primary leading-tight drop-shadow-md">
            Word
            <span className="text-secondary">Quest</span>
          </h1>
          <p className="text-muted-foreground font-nunito font-semibold mt-2 text-sm tracking-wide">
            📚 English Dictionary Adventure ✨
          </p>
        </motion.div>

        <XPBar />

        {!dailyChallengeCompleted && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigate('/daily')}
            className="w-full game-card-hover p-4 flex items-center gap-3 border-2 border-game-yellow/40 bg-game-yellow/5"
          >
            <span className="text-2xl">🌟</span>
            <div className="text-left">
              <div className="font-fredoka font-semibold text-sm">Daily Challenge</div>
              <div className="text-xs text-muted-foreground">Learn 5 new words today!</div>
            </div>
            <span className="ml-auto text-game-yellow font-fredoka text-sm">+50 XP</span>
          </motion.button>
        )}

        <div className="w-full flex flex-col gap-3">
          {menuItems.map((item, i) => (
            <motion.button
              key={item.path}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 * i + 0.3 }}
              onClick={() => navigate(item.path)}
              className={`game-button w-full text-primary-foreground ${item.color}`}
            >
              {item.label}
            </motion.button>
          ))}
        </div>

        <div className="flex gap-3 w-full">
          {secondaryItems.map((item, i) => (
            <motion.button
              key={item.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * i + 0.8 }}
              onClick={() => navigate(item.path)}
              className="game-card-hover flex-1 py-3 px-2 text-center font-fredoka text-sm font-semibold text-foreground"
            >
              {item.label}
            </motion.button>
          ))}
        </div>

        {level < 3 && (
          <p className="text-xs text-muted-foreground text-center">
            🔒 Reach level 3 to unlock Nature • Level 5 for Objects
          </p>
        )}
      </div>
    </div>
  );
};

export default MainMenu;
