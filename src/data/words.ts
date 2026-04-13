export interface Word {
  id: string;
  word: string;
  definition: string;
  example: string;
  emoji: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
  gradientClass: string;
  description: string;
}

export const categories: Category[] = [
  { id: 'animals', name: 'Animals', emoji: '🐾', color: 'game-orange', gradientClass: 'game-gradient-warm', description: 'Learn about creatures big and small!' },
  { id: 'food', name: 'Food', emoji: '🍕', color: 'game-green', gradientClass: 'game-gradient-cool', description: 'Delicious words to feast on!' },
  { id: 'nature', name: 'Nature', emoji: '🌿', color: 'game-cyan', gradientClass: 'game-gradient-cool', description: 'Explore the natural world!' },
  { id: 'objects', name: 'Objects', emoji: '🎒', color: 'game-purple', gradientClass: 'game-gradient', description: 'Everyday things around you!' },
];

export const words: Word[] = [
  // Animals
  { id: 'a1', word: 'Elephant', definition: 'A very large animal with a long trunk, big ears, and thick skin.', example: 'The elephant sprayed water with its trunk.', emoji: '🐘', category: 'animals', difficulty: 'easy' },
  { id: 'a2', word: 'Dolphin', definition: 'A smart sea mammal that swims fast and jumps out of water.', example: 'We saw a dolphin leap out of the ocean.', emoji: '🐬', category: 'animals', difficulty: 'easy' },
  { id: 'a3', word: 'Penguin', definition: 'A black and white bird that cannot fly but swims very well.', example: 'The penguin waddled across the ice.', emoji: '🐧', category: 'animals', difficulty: 'easy' },
  { id: 'a4', word: 'Butterfly', definition: 'An insect with large, colorful wings that flies during the day.', example: 'A beautiful butterfly landed on the flower.', emoji: '🦋', category: 'animals', difficulty: 'medium' },
  { id: 'a5', word: 'Chameleon', definition: 'A lizard that can change its skin color to match its surroundings.', example: 'The chameleon turned green on the leaf.', emoji: '🦎', category: 'animals', difficulty: 'hard' },
  { id: 'a6', word: 'Giraffe', definition: 'The tallest animal on Earth with a very long neck and spotted pattern.', example: 'The giraffe ate leaves from the top of the tree.', emoji: '🦒', category: 'animals', difficulty: 'easy' },
  { id: 'a7', word: 'Octopus', definition: 'A sea creature with a soft body and eight long arms.', example: 'The octopus changed color to hide from predators.', emoji: '🐙', category: 'animals', difficulty: 'medium' },
  { id: 'a8', word: 'Parrot', definition: 'A colorful tropical bird that can learn to copy human speech.', example: 'The parrot repeated everything I said!', emoji: '🦜', category: 'animals', difficulty: 'easy' },

  // Food
  { id: 'f1', word: 'Strawberry', definition: 'A small, red, sweet fruit with tiny seeds on the outside.', example: 'I picked fresh strawberries from the garden.', emoji: '🍓', category: 'food', difficulty: 'easy' },
  { id: 'f2', word: 'Broccoli', definition: 'A green vegetable that looks like a small tree.', example: 'Mom says broccoli is good for you.', emoji: '🥦', category: 'food', difficulty: 'medium' },
  { id: 'f3', word: 'Sandwich', definition: 'Two slices of bread with filling like cheese, meat, or vegetables.', example: 'I made a cheese sandwich for lunch.', emoji: '🥪', category: 'food', difficulty: 'easy' },
  { id: 'f4', word: 'Pineapple', definition: 'A large tropical fruit with spiky skin and sweet yellow flesh.', example: 'We cut up a pineapple for dessert.', emoji: '🍍', category: 'food', difficulty: 'medium' },
  { id: 'f5', word: 'Cinnamon', definition: 'A sweet-smelling spice made from tree bark, used in baking.', example: 'The cookies were flavored with cinnamon.', emoji: '✨', category: 'food', difficulty: 'hard' },
  { id: 'f6', word: 'Avocado', definition: 'A green fruit with a large seed inside and creamy texture.', example: 'I spread avocado on my toast.', emoji: '🥑', category: 'food', difficulty: 'medium' },
  { id: 'f7', word: 'Pancake', definition: 'A flat, round cake made from batter and cooked in a pan.', example: 'We had pancakes with maple syrup.', emoji: '🥞', category: 'food', difficulty: 'easy' },
  { id: 'f8', word: 'Watermelon', definition: 'A large green fruit with sweet, juicy red flesh and black seeds.', example: 'Nothing beats cold watermelon on a hot day.', emoji: '🍉', category: 'food', difficulty: 'easy' },

  // Nature
  { id: 'n1', word: 'Mountain', definition: 'A very tall and large natural formation of rock and earth.', example: 'We hiked up the mountain to see the view.', emoji: '⛰️', category: 'nature', difficulty: 'easy' },
  { id: 'n2', word: 'Rainbow', definition: 'An arc of colors that appears in the sky after rain.', example: 'A beautiful rainbow appeared after the storm.', emoji: '🌈', category: 'nature', difficulty: 'easy' },
  { id: 'n3', word: 'Volcano', definition: 'A mountain with an opening where hot lava can come out.', example: 'The volcano erupted with bright orange lava.', emoji: '🌋', category: 'nature', difficulty: 'medium' },
  { id: 'n4', word: 'Tornado', definition: 'A powerful spinning column of air that touches the ground.', example: 'The tornado destroyed several houses.', emoji: '🌪️', category: 'nature', difficulty: 'medium' },
  { id: 'n5', word: 'Constellation', definition: 'A group of stars that forms a pattern in the night sky.', example: 'We found the Big Dipper constellation.', emoji: '⭐', category: 'nature', difficulty: 'hard' },
  { id: 'n6', word: 'Waterfall', definition: 'A place where water flows over a steep drop in a river.', example: 'The waterfall was so tall we could hear it from far away.', emoji: '💧', category: 'nature', difficulty: 'easy' },
  { id: 'n7', word: 'Glacier', definition: 'A huge, slow-moving mass of ice found in cold areas.', example: 'The glacier has been melting due to climate change.', emoji: '🏔️', category: 'nature', difficulty: 'hard' },
  { id: 'n8', word: 'Ocean', definition: 'A very large body of salt water that covers most of the Earth.', example: 'Whales live deep in the ocean.', emoji: '🌊', category: 'nature', difficulty: 'easy' },

  // Objects
  { id: 'o1', word: 'Telescope', definition: 'A tube-shaped instrument used to see faraway objects like stars.', example: 'We looked at the moon through a telescope.', emoji: '🔭', category: 'objects', difficulty: 'medium' },
  { id: 'o2', word: 'Umbrella', definition: 'A folding device used to protect from rain or sun.', example: 'I forgot my umbrella and got soaked!', emoji: '☂️', category: 'objects', difficulty: 'easy' },
  { id: 'o3', word: 'Compass', definition: 'A tool with a magnetic needle that always points north.', example: 'We used a compass to find our way in the forest.', emoji: '🧭', category: 'objects', difficulty: 'medium' },
  { id: 'o4', word: 'Backpack', definition: 'A bag with straps that you carry on your back.', example: 'I packed my backpack for the school trip.', emoji: '🎒', category: 'objects', difficulty: 'easy' },
  { id: 'o5', word: 'Microscope', definition: 'A scientific instrument that makes very tiny things look big.', example: 'We used a microscope to see plant cells.', emoji: '🔬', category: 'objects', difficulty: 'hard' },
  { id: 'o6', word: 'Candle', definition: 'A stick of wax with a string in the middle that you burn for light.', example: 'We lit a candle when the power went out.', emoji: '🕯️', category: 'objects', difficulty: 'easy' },
  { id: 'o7', word: 'Globe', definition: 'A round model of Earth showing countries and oceans.', example: 'I found Australia on the globe.', emoji: '🌍', category: 'objects', difficulty: 'easy' },
  { id: 'o8', word: 'Hourglass', definition: 'A glass timer with sand that flows from top to bottom.', example: 'We flipped the hourglass to start the game.', emoji: '⏳', category: 'objects', difficulty: 'medium' },
];

export const getWordsByCategory = (categoryId: string) =>
  words.filter(w => w.category === categoryId);

export const getWordsByDifficulty = (difficulty: string) =>
  words.filter(w => w.difficulty === difficulty);

export const achievements = [
  { id: 'first_word', name: 'First Steps', description: 'Learn your first word', emoji: '👶', requirement: 1, type: 'words' as const },
  { id: 'ten_words', name: 'Word Explorer', description: 'Learn 10 words', emoji: '🗺️', requirement: 10, type: 'words' as const },
  { id: 'twenty_words', name: 'Vocabulary Hero', description: 'Learn 20 words', emoji: '🦸', requirement: 20, type: 'words' as const },
  { id: 'first_quiz', name: 'Quiz Starter', description: 'Complete your first quiz', emoji: '📝', requirement: 1, type: 'quizzes' as const },
  { id: 'five_quizzes', name: 'Quiz Master', description: 'Complete 5 quizzes', emoji: '🏆', requirement: 5, type: 'quizzes' as const },
  { id: 'perfect_score', name: 'Perfect!', description: 'Get 100% on a quiz', emoji: '💯', requirement: 100, type: 'accuracy' as const },
  { id: 'level_5', name: 'Rising Star', description: 'Reach level 5', emoji: '⭐', requirement: 5, type: 'level' as const },
  { id: 'streak_3', name: 'On Fire!', description: 'Get a 3-day streak', emoji: '🔥', requirement: 3, type: 'streak' as const },
];

export const leaderboardData = [
  { name: 'WordWizard99', score: 4850, level: 12, avatar: '🧙' },
  { name: 'SuperLearner', score: 4200, level: 10, avatar: '🦸' },
  { name: 'BookWorm42', score: 3750, level: 9, avatar: '📚' },
  { name: 'VocabNinja', score: 3100, level: 8, avatar: '🥷' },
  { name: 'SmartCookie', score: 2800, level: 7, avatar: '🍪' },
  { name: 'BrainPower', score: 2400, level: 6, avatar: '🧠' },
  { name: 'StarPupil', score: 2100, level: 5, avatar: '⭐' },
  { name: 'QuizChamp', score: 1800, level: 5, avatar: '🏅' },
  { name: 'WordNerd', score: 1500, level: 4, avatar: '🤓' },
  { name: 'HappyReader', score: 1200, level: 3, avatar: '😊' },
];
