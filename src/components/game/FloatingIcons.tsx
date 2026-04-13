import { motion } from 'framer-motion';

const icons = ['🐘', '🍕', '🌿', '🎒', '📚', '⭐', '🦋', '🍓', '🌈', '🔭', 'A', 'B', 'C', '🐬', '🍉'];

const FloatingIcons = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    {icons.map((icon, i) => (
      <motion.div
        key={i}
        className="absolute text-2xl md:text-3xl opacity-20 select-none"
        initial={{
          x: `${(i * 17 + 5) % 90}vw`,
          y: `${(i * 23 + 10) % 90}vh`,
        }}
        animate={{
          y: [`${(i * 23 + 10) % 90}vh`, `${((i * 23 + 10) % 90) - 8}vh`, `${(i * 23 + 10) % 90}vh`],
          rotate: [0, i % 2 === 0 ? 15 : -15, 0],
        }}
        transition={{
          duration: 3 + (i % 3),
          repeat: Infinity,
          ease: 'easeInOut',
          delay: i * 0.3,
        }}
      >
        {icon}
      </motion.div>
    ))}
  </div>
);

export default FloatingIcons;
