import { Milestone, Module, Course, Mentor, Puzzle } from "@/types";

export const milestones: Milestone[] = [
  {
    id: "m1",
    phase: "Phase 01",
    elo: 800,
    title: "The Foundation",
    description: "Mastering the geometry of the board and piece coordination.",
    state: "completed",
  },
  {
    id: "m2",
    phase: "Phase 02",
    elo: 1200,
    title: "Strategic Core",
    description: "Understanding pawn structures, space, and simple coordination.",
    state: "in-progress",
  },
  {
    id: "m3",
    phase: "Phase 03",
    elo: 1600,
    title: "Intermediate Depth",
    description: "Theoretical endgames, tactical calculations, and pawn storms.",
    state: "locked",
  },
  {
    id: "m4",
    phase: "Phase 04",
    elo: 2000,
    title: "Expert Strategy",
    description: "Deep opening preparation, prophylaxis, and master-level dynamics.",
    state: "locked",
  },
  {
    id: "m5",
    phase: "Phase 05",
    elo: 2400,
    title: "Grandmastery",
    description: "The final ascent into elite strategic dominance and match prep.",
    state: "locked",
  },
];

export const modules: Module[] = [
  {
    id: "mod1",
    milestoneId: "m2",
    name: "Opening Principles",
    durationMinutes: 45,
    progressPercent: 60,
    icon: "grid_view",
    description: "Master the core concepts that define modern opening theory, focusing on development and center control.",
  },
  {
    id: "mod2",
    milestoneId: "m2",
    name: "King Safety & Storms",
    durationMinutes: 60,
    progressPercent: 15,
    icon: "shield",
    description: "Learn to evaluate defensive positions and coordinate aggressive pawn storms without compromising security.",
  },
  {
    id: "mod3",
    milestoneId: "m2",
    name: "Tactical Sharpness",
    durationMinutes: 30,
    progressPercent: 0,
    icon: "auto_fix_high",
    description: "High-intensity pattern recognition training focusing on complex middle-game combinations.",
  },
  {
    id: "mod4",
    milestoneId: "m2",
    name: "Endgame Essentials",
    durationMinutes: 55,
    progressPercent: 0,
    icon: "chess",
    description: "Conversion techniques for rook endgames and basic pawn majorities.",
  },
];

export const courses: Course[] = [
  {
    id: "c1",
    title: "The Catalan Deep Dive",
    rating: 4.9,
    level: "Intermediate",
    description: "Master the subtle pressures of the fianchettoed bishop system and dominate positional play.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4j0hIGnzXITkjokwAZo5L2W0ntTSF401mBNFEj1oWEuYxjN1xNLjbYuUpknwTeOF-pqh_YDubRiUW5XgE4mGkAG2wpNvb7pFrnCLIYUbFhahk1t7qBkgxIKWtTzqHVC4FldCJ5CgBEOAf9qP2TXk6LDKgRDW6QeLDeblbFkJUE6fG7WHyDGNpsE9vn-ibtz6QYo9oeLv4iWx9B-Or_Qp0O1YoFn40x129AkafCK3sdL0Sy4KOjrzYH0ukVRH83klN4FzI6pOJdoY",
    durationHours: 12,
    lessonsCount: 24,
  },
  {
    id: "c2",
    title: "Endgame Precision",
    rating: 5.0,
    level: "Advanced",
    description: "Calculate complex theoretical rook and minor piece endings with engine-like surgical accuracy.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_N4T0f3q1VudTp8srL3IeH15ZLeAf6lmaRXKMdRWF--yEUIYCizY94lWXjTsG0BT-_WGgw6NR55dNQcZas1K89HySDDnTk4R5DV-5SPonA6SKYu1b2NWuOcW-LOd1A3zQttRowfpJX2KS7yhC_rlsrPnSdJmi3bB1XOXnziehDjoA31kIlyoOiD_-t2TPXXfP8N3tJ9i8XOS5YMTaT-66ua6qZEqskW8JJuHrEl78GfB7GPXGh3K65YxEArCTI-mtIBPpOucsgW0",
    durationHours: 8,
    lessonsCount: 18,
  },
  {
    id: "c3",
    title: "Tactical Patterns",
    rating: 4.8,
    level: "All Levels",
    description: "Build an absolute mental library of 100 essential tactical motifs (forks, pins, skewers).",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCz3QqJKGCDsWFkBOX2HC3vYZUqZ6xwcXfmUJf3if43y6CtKjxbERJxmSaxYgsf0i-t0_AgCaoPekghNKKq1--pgzhjfuatxxqlZgNvBgqnir579r3wDt7K9CW1Tq5IH5jwSmuqaCcK14bMLvvnQyAgBM2l-9A1NI1_2I26tHjOqpvz1I42HrGadhif4fL5b_78GH-JLJnj7UavY2TNtCmTo00wPYG1nOs9vBg3zWu0XPz6KVlzSc_b07PqwIpwd_4SJK2DLZO3kto",
    durationHours: 15,
    lessonsCount: 40,
  },
];

export const mentors: Mentor[] = [
  {
    id: "m1",
    name: "GM Julian Vane",
    rating: 2680,
    role: "Weekly Live Seminars",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmZck-vRvmd9YW0DN10478YoWeIT3EUph08yVhkYK8rxNYJlJzsYurN0W04pQjKXFleZhJ7fnxN8nyBrWgGfb_ymFPodXJapnmxxpHRWHfmcLwynfO8yWdFzGJTFmcBlhHVdHwB2fe1n2FfJvyeeDs8odWDiNyYwT62OUKphDtkSmraQswfBq3nuDM95aBFnJ-rdIkYeOzKOU8zW9GWVjCBDKeG1VCpa0BLyZWk2NjHTKKuyej6VMEi3pXa9pk2mSo9ZNilQosa18",
  },
  {
    id: "m2",
    name: "WGM Elena Rossi",
    rating: 2450,
    role: "Opening Preparation",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmcAM843lasuHgH_riL2WKVEduvN_eEmdiS0J3PnIvzNIxDTS_FhD_rrBaOgROGbGj8Ahy9MNpntnuHPQyXKf7Wq1Rof4AzUtLkmFIWRYN211K83_cwpTshWMkFgTRE6BOfUAnBrGDbfRVq4oN9_ui6GcssU6ifTn1Q37Dfgyk1abjr5Lira5NEwOI8OWXJhUjvJI6J9k3bLlGwImDhDEL3SSNy0dbWPgTw7vBbJjLyxHNsbkMV8IHOTaSHcb-rg0AlJizAbZK2Xw",
  },
  {
    id: "m3",
    name: "GM Arthur Chen",
    rating: 2710,
    role: "Endgame Mastery",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC82UY92VTpJvaq4fXkyzxAIj1hKJiEHEVRZtF_KsxGE3_J4ajzqwpjUuygz6kmBdafQw2XTExJBKudoG0SY2w6yM5sa6SnauhkSSugb-c7BR5FRk3LQG_xuSGfhEZFQgAmFTAat5TVW6bRukLkml6uys0kRHPKNmoYSB7VvlDnGAmUMDZDeXqCaYwpz7BVkGs_TDkIWULz1C-E040t2uCBCHwMF4OlvWUlpnZoNTO4uV-JM7pQPUA7gcTdbFDV15xtEM-d5cTlRPo",
  },
  {
    id: "m4",
    name: "IM Sarah Miller",
    rating: 2390,
    role: "Middle-Game Tactics",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsOUi1_pgDPdaQazBN7_5mQeeJ_kPvR4POMlr1uNXsH-OVSy5t81NK1_jkpbQ7uOaG9WsP0QHS1ifegeK5LE_M8Fxj6nKocXfWkaxi5O6K-uIChi_CqbGBysW0G8kiwMvrDRGWOWG79-Ue-fhnBZv4us3AuL61KsVLBlkd-twIkXc_9nxXhM-xpy1EarQrlSpgsXKnIhd3r8fThSW3aaiQ53gvybyQ62QttTXwh-jNtE3egkrdtgI5HUcf6Rf5Ng_AV4dPurifMRk",
  },
];

export const puzzles: Puzzle[] = [
  {
    id: "puz1",
    title: "Scholar's Mate Threat",
    difficulty: "easy",
    fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    targetMoves: ["f3f7"],
    annotations: ["1. Qxf7# - Checkmate! f7 was only defended by the King."],
    hint: "Identify the critical mating threat against the weak f7 square.",
    successMessage: "Correct! That is Scholar's Mate. Great observation!",
  },
  {
    id: "puz2",
    title: "Exploiting the Absolute Pin",
    difficulty: "medium",
    fen: "r1bqkbnr/pp1p1ppp/2n1p3/2p5/4P3/2N2N2/PPPPQPPP/R1B1KB1R b KQkq - 3 4",
    targetMoves: ["d7d5", "e4d5"],
    annotations: [
      "1... d5 - Striking in the center.",
      "2. exd5 - The e-pawn captures, but the c6 knight remains pinned against the King by White's Queen."
    ],
    hint: "Look at the alignment of the black king and white queen.",
    successMessage: "Excellent! The pawn strike creates leverage against the pinned knight.",
  },
  {
    id: "puz3",
    title: "Back Rank Checkmate",
    difficulty: "hard",
    fen: "6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1",
    targetMoves: ["d1d8"],
    annotations: ["1. Rd8# - Classic Back-Rank Checkmate!"],
    hint: "The enemy king is trapped behind a wall of its own pawns.",
    successMessage: "Stunning conversion! A critical pattern to finalize games.",
  },
];
