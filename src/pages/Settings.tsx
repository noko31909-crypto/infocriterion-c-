import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGame } from '@/contexts/GameContext';

const Settings = () => {
  const navigate = useNavigate();
  const { difficulty, setDifficulty, soundEnabled, setSoundEnabled } = useGame();

  const difficulties: Array<'easy' | 'medium' | 'hard'> = ['easy', 'medium', 'hard'];

  return (
    <div className="min-h-screen p-4 pb-20">
      <div className="max-w-lg mx-auto">
        <button onClick={() => navigate('/')} className="mb-4 text-sm font-fredoka text-muted-foreground hover:text-foreground">← Back</button>

        <h1 className="text-3xl font-fredoka font-bold mb-6">⚙️ Settings</h1>

        <div className="space-y-4">
          {/* Sound */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="game-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-fredoka font-semibold">🔊 Sound Effects</div>
                <div className="text-xs text-muted-foreground">Toggle game sounds</div>
              </div>
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`w-14 h-8 rounded-full transition-colors relative ${soundEnabled ? 'bg-accent' : 'bg-muted'}`}
              >
                <div className={`w-6 h-6 bg-card rounded-full shadow-md absolute top-1 transition-all ${soundEnabled ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </motion.div>

          {/* Difficulty */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="game-card p-4">
            <div className="font-fredoka font-semibold mb-3">🎯 Difficulty</div>
            <div className="flex gap-2">
              {difficulties.map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`flex-1 py-2 rounded-xl font-fredoka text-sm font-semibold transition-all capitalize ${
                    difficulty === d ? 'game-gradient text-primary-foreground shadow-md' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Language (decorative) */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="game-card p-4">
            <div className="font-fredoka font-semibold mb-3">🌍 Language</div>
            <div className="flex gap-2">
              {['English', 'Español', 'Français'].map((lang, i) => (
                <button
                  key={lang}
                  className={`flex-1 py-2 rounded-xl font-fredoka text-sm font-semibold transition-all ${
                    i === 0 ? 'game-gradient text-primary-foreground shadow-md' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Reset */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="game-card p-4">
            <button
              onClick={() => {
                if (confirm('Reset all progress? This cannot be undone.')) {
                  localStorage.removeItem('wordquest-state');
                  window.location.reload();
                }
              }}
              className="w-full py-3 rounded-xl font-fredoka font-semibold text-sm bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
            >
              🗑️ Reset All Progress
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
