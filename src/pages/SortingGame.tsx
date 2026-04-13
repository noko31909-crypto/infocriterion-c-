import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, useDraggable, useDroppable, closestCenter } from '@dnd-kit/core';
import { words, categories } from '@/data/words';
import { useGame } from '@/contexts/GameContext';

const ROUND_SIZE = 8;

const getRandomWords = () => {
  const cats = ['animals', 'food', 'nature', 'objects'];
  const picked: typeof words = [];
  cats.forEach(cat => {
    const catWords = words.filter(w => w.category === cat).sort(() => Math.random() - 0.5).slice(0, 2);
    picked.push(...catWords);
  });
  return picked.sort(() => Math.random() - 0.5).slice(0, ROUND_SIZE);
};

const DraggableWord = ({ word, isPlaced }: { word: typeof words[0]; isPlaced: boolean }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: word.id, data: word });
  const style = transform ? { transform: `translate(${transform.x}px, ${transform.y}px)` } : undefined;

  if (isPlaced) return null;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={`game-card px-4 py-2 cursor-grab active:cursor-grabbing select-none flex items-center gap-2 text-sm font-fredoka font-semibold ${isDragging ? 'opacity-50 shadow-xl' : 'hover:shadow-md'}`}
    >
      <span>{word.emoji}</span>
      <span>{word.word}</span>
    </motion.div>
  );
};

const DropZone = ({ categoryId, name, emoji, placedWords, feedbackMap }: {
  categoryId: string; name: string; emoji: string;
  placedWords: typeof words;
  feedbackMap: Record<string, 'correct' | 'wrong'>;
}) => {
  const { isOver, setNodeRef } = useDroppable({ id: categoryId });

  return (
    <div
      ref={setNodeRef}
      className={`game-card p-3 min-h-[100px] transition-all ${isOver ? 'border-primary border-2 bg-primary/5 shadow-lg scale-[1.02]' : ''}`}
    >
      <div className="text-center mb-2">
        <span className="text-xl">{emoji}</span>
        <span className="font-fredoka font-semibold text-xs block">{name}</span>
      </div>
      <div className="flex flex-wrap gap-1 justify-center">
        <AnimatePresence>
          {placedWords.map(w => (
            <motion.span
              key={w.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`text-xs px-2 py-1 rounded-full font-semibold ${
                feedbackMap[w.id] === 'correct' ? 'bg-accent/20 text-accent' : 'bg-destructive/20 text-destructive'
              }`}
            >
              {w.emoji} {w.word}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const SortingGame = () => {
  const navigate = useNavigate();
  const { addXP, addCoins, learnWord } = useGame();
  const [roundWords] = useState(getRandomWords);
  const [placed, setPlaced] = useState<Record<string, typeof words>>({ animals: [], food: [], nature: [], objects: [] });
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [score, setScore] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const placedIds = Object.values(placed).flat().map(w => w.id);

  const handleDragStart = (event: DragStartEvent) => setActiveId(event.active.id as string);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;
    const word = active.data.current as typeof words[0];
    const targetCat = over.id as string;

    const isCorrect = word.category === targetCat;
    setFeedbackMap(m => ({ ...m, [word.id]: isCorrect ? 'correct' : 'wrong' }));
    setPlaced(p => ({ ...p, [targetCat]: [...p[targetCat], word] }));
    if (isCorrect) {
      setScore(s => s + 1);
      learnWord(word.id);
    }

    // Check if done
    const totalPlaced = Object.values(placed).flat().length + 1;
    if (totalPlaced >= roundWords.length) {
      const finalScore = isCorrect ? score + 1 : score;
      setTimeout(() => {
        addXP(finalScore * 15);
        addCoins(finalScore * 3);
        setFinished(true);
      }, 500);
    }
  }, [placed, roundWords, score, addXP, addCoins, learnWord]);

  const activeWord = roundWords.find(w => w.id === activeId);

  if (finished) {
    const stars = score === roundWords.length ? 3 : score >= roundWords.length * 0.6 ? 2 : 1;
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="game-card p-8 text-center max-w-sm w-full">
          <h2 className="text-3xl font-fredoka font-bold mb-2">Sorting Done! 🧩</h2>
          <div className="text-4xl my-4">{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</div>
          <p className="text-lg font-nunito font-semibold">{score}/{roundWords.length} correct</p>
          <p className="text-sm text-muted-foreground mt-1">+{score * 15} XP • +{score * 3} coins</p>
          <div className="flex gap-3 mt-6">
            <button onClick={() => navigate(0 as any)} className="flex-1 game-button game-gradient text-primary-foreground text-sm">Again</button>
            <button onClick={() => navigate('/')} className="flex-1 game-button bg-muted text-foreground text-sm">Menu</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => navigate('/')} className="text-sm font-fredoka text-muted-foreground">← Menu</button>
          <span className="font-fredoka text-sm font-semibold text-game-orange">Score: {score}/{roundWords.length}</span>
        </div>

        <h1 className="text-2xl font-fredoka font-bold mb-1">🧩 Sort the Words</h1>
        <p className="text-sm text-muted-foreground mb-4">Drag each word to its correct category!</p>

        <DndContext collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          {/* Words to sort */}
          <div className="flex flex-wrap gap-2 mb-6 min-h-[60px] p-3 bg-muted/50 rounded-2xl">
            {roundWords.map(w => (
              <DraggableWord key={w.id} word={w} isPlaced={placedIds.includes(w.id)} />
            ))}
            {placedIds.length === roundWords.length && (
              <span className="text-sm text-muted-foreground font-nunito italic m-auto">All words sorted!</span>
            )}
          </div>

          {/* Drop zones */}
          <div className="grid grid-cols-2 gap-3">
            {categories.map(cat => (
              <DropZone
                key={cat.id}
                categoryId={cat.id}
                name={cat.name}
                emoji={cat.emoji}
                placedWords={placed[cat.id] || []}
                feedbackMap={feedbackMap}
              />
            ))}
          </div>

          <DragOverlay>
            {activeWord && (
              <div className="game-card px-4 py-2 shadow-2xl flex items-center gap-2 text-sm font-fredoka font-semibold">
                <span>{activeWord.emoji}</span>
                <span>{activeWord.word}</span>
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
};

export default SortingGame;
