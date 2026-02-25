/* Game data and types */
export interface Game {
  id: string
  title: string
  description: string
  tags: string[]
  theme: string
  price: number
  originalPrice?: number
  rating: number
  image: string
  platform: string[]
  featured?: boolean
}

export const categories = [
  "All",
  "Action",
  "RPG",
  "Racing",
  "Horror",
  "Sci-Fi",
  "Strategy",
  "Adventure",
  "Open World",
  "Multiplayer",
  "Indie",
  "Simulation",
]

export const defaultGames: Game[] = [
  {
    id: "1",
    title: "Stellar Odyssey",
    description: "Embark on a breathtaking journey across the cosmos. Discover alien civilizations, forge alliances, and shape the fate of the galaxy.",
    tags: ["Sci-Fi", "Adventure", "Open World"],
    theme: "Space Exploration",
    price: 59.99,
    originalPrice: 69.99,
    rating: 4.8,
    image: "/images/game-1.jpg",
    platform: ["PC", "PS5", "Xbox"],
    featured: true,
  },
  {
    id: "2",
    title: "Throne of Legends",
    description: "Rise from humble origins to claim the ultimate throne. A sprawling RPG epic with hundreds of hours of content.",
    tags: ["RPG", "Adventure", "Open World"],
    theme: "Medieval Fantasy",
    price: 49.99,
    rating: 4.9,
    image: "/images/game-2.jpg",
    platform: ["PC", "PS5"],
    featured: true,
  },
  {
    id: "3",
    title: "Neon Runners",
    description: "Hack, slash, and parkour through a neon-drenched cyberpunk metropolis. Fast-paced action meets deep storytelling.",
    tags: ["Action", "RPG", "Adventure"],
    theme: "Cyberpunk",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.6,
    image: "/images/game-3.jpg",
    platform: ["PC", "PS5", "Xbox", "Switch"],
    featured: true,
  },
  {
    id: "4",
    title: "Echoes of Fear",
    description: "Survive the night in a haunted Victorian mansion. Every shadow hides a secret, every sound a threat.",
    tags: ["Horror", "Adventure", "Indie"],
    theme: "Psychological Horror",
    price: 29.99,
    rating: 4.5,
    image: "/images/game-4.jpg",
    platform: ["PC", "PS5"],
  },
  {
    id: "5",
    title: "Apex Velocity",
    description: "Push the limits of speed in the most realistic racing simulator ever made. 200+ cars, 50+ tracks worldwide.",
    tags: ["Racing", "Simulation", "Multiplayer"],
    theme: "Street Racing",
    price: 44.99,
    originalPrice: 59.99,
    rating: 4.3,
    image: "/images/game-5.jpg",
    platform: ["PC", "PS5", "Xbox"],
  },
  {
    id: "6",
    title: "Arcane Realms Online",
    description: "Join millions of players in a living, breathing fantasy world. Free to play, endless to explore.",
    tags: ["RPG", "Multiplayer", "Open World"],
    theme: "High Fantasy",
    price: 0,
    rating: 4.7,
    image: "/images/game-6.jpg",
    platform: ["PC"],
  },
  {
    id: "7",
    title: "Last Frontier",
    description: "Fight for survival in a post-apocalyptic wasteland. Scavenge, craft, and build your way to safety.",
    tags: ["Action", "Open World", "Adventure"],
    theme: "Post-Apocalyptic",
    price: 54.99,
    rating: 4.4,
    image: "/images/game-7.jpg",
    platform: ["PC", "PS5", "Xbox"],
  },
  {
    id: "8",
    title: "Shadow Protocol",
    description: "Become the ultimate shadow operative. Stealth, strategy, and precision in a beautifully crafted world.",
    tags: ["Action", "Strategy", "Indie"],
    theme: "Stealth",
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.6,
    image: "/images/game-8.jpg",
    platform: ["PC", "PS5", "Switch"],
  },
]
