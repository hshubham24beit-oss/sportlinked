export const sampleUser = {
  name: "Aisha Patel",
  email: "aisha@sportslinked.io",
  sport: "Football",
  position: "Attacking Midfielder",
  bio: "Pace-driven playmaker focused on progressive passes and late runs.",
  avatar:
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=400&q=60",
  achievements: ["U21 National Champion", "Player of the Month x3", "40+ career assists"],
  stats: {
    matches: 120,
    goals: 48,
    assists: 67,
    winRate: "72%"
  },
  reels: [
    {
      id: "reel-1",
      videoUrl:
        "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      caption: "Training day clips | agility + finishing"
    }
  ],
  matchHistory: [
    { opponent: "Bengaluru FC", result: "W 3-1", date: "Nov 30" },
    { opponent: "Kerala United", result: "D 1-1", date: "Nov 12" },
    { opponent: "Hyderabad City", result: "W 2-0", date: "Oct 28" }
  ],
  connections: 214,
  badges: ["Captain", "Verified"],
  notifications: [
    { id: "n1", message: "Coach Rivera viewed your reel", read: false },
    { id: "n2", message: "Rhea Chen boosted your highlight", read: true }
  ]
};

export const samplePosts = [
  {
    id: "p1",
    author: "Aisha Patel",
    authorRole: "AM | Bengaluru Sparks",
    title: "Performance Highlights vs Hyderabad",
    description:
      "12 progressive carries, 2 key passes, 1 goal. Focused on third-man runs.",
    media:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80",
    tags: ["#performance", "#midfielder", "#analytics"],
    boosts: 42,
    comments: 11,
    shares: 7,
    type: "highlight"
  },
  {
    id: "p2",
    author: "Rhea Chen",
    authorRole: "Strength Coach",
    title: "Rehab microdosing session",
    description:
      "3 x 8 split squats, 4 x 6 nordics, wobble board proprioception between sets.",
    media:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
    tags: ["#training", "#recovery"],
    boosts: 28,
    comments: 9,
    shares: 3,
    type: "sponsorship"
  }
];

export const sampleReels = [
  {
    id: "r1",
    author: "Aisha Patel",
    caption: "First touch drills into finishing | silent autoplay",
    videoUrl:
      "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    boosts: 88,
    comments: 26,
    shares: 14
  }
];

export const sampleTournaments = [
  {
    id: "t1",
    name: "South Asia Invitational",
    location: "Mumbai",
    startDate: "Dec 18",
    prize: "$40,000",
    status: "Registrations Open",
    tags: ["#tournament", "#5v5"]
  },
  {
    id: "t2",
    name: "NextGen Cup",
    location: "Bengaluru",
    startDate: "Jan 8",
    prize: "$60,000",
    status: "Knockouts",
    tags: ["#u23", "#scouted"]
  }
];

export const suggestedPlayers = [
  { id: "s1", name: "Leo Mendes", role: "Winger | Pune Rush", score: "🔥 92" },
  { id: "s2", name: "Mira Kulkarni", role: "CB | Mumbai Edge", score: "🛡️ 89" },
  { id: "s3", name: "Zayn Farooq", role: "GK | Delhi North", score: "🧤 86" }
];

