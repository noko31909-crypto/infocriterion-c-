import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWordsByCategory, words as allWords, categories } from '@/data/words';
import { useGame } from '@/contexts/GameContext';

interface Question {
  word: typeof allWords[0];
  options: string[];
  correctIndex: number;
}

const generateQuestions = (categoryId: string, count = 5): Question[] => {
  const catWords = getWordsByCategory(categoryId);
  const shuffled = [...catWords].sort(() => Math.random() - 0.5).slice(0, count);

  return shuffled.map(word => {
    const wrong = allWords
      .filter(w => w.id !== word.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(w => w.definition);
    const options = [...wrong, word.definition].sort(() => Math.random() - 0.5);
    return { word, options, correctIndex: options.indexOf(word.definition) };
  });
};

const QuizMode = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const { completeQuiz, addCoins, learnWord } = useGame();
  const cat = categories.find(c => c.id === categoryId);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  useEffect(() => {
    setQuestions(generateQuestions(categoryId || '', 5));
  }, [categoryId]);

  useEffect(() => {
    if (finished || selected !== null || questions.length === 0) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          handleAnswer(-1);
          return 15;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [current, finished, selected, questions]);

  const handleAnswer = useCallback((index: number) => {
    if (selected !== null) return;
    setSelected(index);
    const q = questions[current];
    const isCorrect = index === q.correctIndex;
    if (isCorrect) {
      setScore(s => s + 1);
      learnWord(q.word.id);
    }
    setFeedback(isCorrect ? 'correct' : 'wrong');

    setTimeout(() => {
      if (current + 1 >= questions.length) {
        const finalScore = isCorrect ? score + 1 : score;
        completeQuiz(finalScore, questions.length);
        addCoins(finalScore * 5);
        setFinished(true);
      } else {
        setCurrent(c => c + 1);
        setSelected(null);
        setFeedback(null);
        setTimeLeft(15);
      }
    }, 1200);
  }, [selected, current, questions, score, completeQuiz, addCoins, learnWord]);

  if (questions.length === 0) return null;

  if (finished) {
    const stars = score === questions.length ? 3 : score >= questions.length * 0.6 ? 2 : score >= 1 ? 1 : 0;
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="game-card p-8 text-center max-w-sm w-full">
          <h2 className="text-3xl font-fredoka font-bold mb-2">Quiz Complete! 🎉</h2>
          <div className="text-4xl my-4">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</div>
          <p className="text-lg font-nunito font-semibold">{score}/{questions.length} correct</p>
          <p className="text-sm text-muted-foreground mt-1">+{score * 20} XP • +{score * 5} coins</p>
          <div className="flex gap-3 mt-6">
            <button onClick={() => { setFinished(false); setCurrent(0); setScore(0); setSelected(null); setFeedback(null); setTimeLeft(15); setQuestions(generateQuestions(categoryId || '', 5)); }} className="flex-1 game-button game-gradient text-primary-foreground text-sm">
              Play Again
            </button>
            <button onClick={() => navigate('/')} className="flex-1 game-button bg-muted text-foreground text-sm">
              Menu
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="min-h-screen p-4 flex flex-col">
      <div className="max-w-lg mx-auto w-full flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => navigate('/categories?mode=quiz')} className="text-sm font-fredoka text-muted-foreground">← Quit</button>
          <span className="font-fredoka text-sm font-semibold">{current + 1}/{questions.length}</span>
          <span className="font-fredoka text-sm font-semibold text-game-orange">Score: {score}</span>
        </div>

        {/* Timer */}
        <div className="h-3 bg-muted rounded-full overflow-hidden mb-6">
          <motion.div
            className={`h-full rounded-full ${timeLeft > 5 ? 'bg-accent' : 'bg-destructive'}`}
            animate={{ width: `${(timeLeft / 15) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={current} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="flex-1 flex flex-col">
            <div className="game-card p-6 text-center mb-6">
              <span className="text-4xl block mb-3">{q.word.emoji}</span>
              <h2 className="text-2xl font-fredoka font-bold">{q.word.word}</h2>
              <p className="text-sm text-muted-foreground mt-1">What does this word mean?</p>
            </div>

            <div className="flex flex-col gap-3">
              {q.options.map((opt, i) => {
                let extraClass = '';
                if (selected !== null) {
                  if (i === q.correctIndex) extraClass = 'border-game-green bg-accent/10 ring-2 ring-game-green';
                  else if (i === selected && selected !== q.correctIndex) extraClass = 'border-destructive bg-destructive/10 ring-2 ring-destructive shake';
                }
                return (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => handleAnswer(i)}
                    disabled={selected !== null}
                    className={`game-card p-4 text-left text-sm font-nunito font-medium transition-all ${selected === null ? 'hover:border-primary/40 hover:shadow-md cursor-pointer' : ''} ${extraClass}`}
                  >
                    <span className="font-fredoka text-primary mr-2">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </motion.button>
                );
              })}
            </div>

            {feedback && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`mt-4 text-center font-fredoka text-lg font-bold ${feedback === 'correct' ? 'text-game-green' : 'text-destructive'}`}
              >
                {feedback === 'correct' ? '✅ Correct!' : `❌ The answer was: ${q.options[q.correctIndex].slice(0, 40)}...`}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default QuizMode;
