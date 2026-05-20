export type MilestoneState = "completed" | "in-progress" | "locked";

export interface Milestone {
  id: string;
  phase: string;
  elo: number;
  title: string;
  description: string;
  state: MilestoneState;
}

export interface Module {
  id: string;
  milestoneId: string;
  name: string;
  durationMinutes: number;
  progressPercent: number;
  icon: string;
  description: string;
}

export interface Course {
  id: string;
  title: string;
  rating: number;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  description: string;
  image: string;
  durationHours: number;
  lessonsCount: number;
}

export interface Mentor {
  id: string;
  name: string;
  rating: number;
  image: string;
  role: string;
}

export interface Puzzle {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  fen: string;
  targetMoves: string[]; // e.g. ["e2e4", "e7e5"]
  annotations: string[]; // move notes
  hint: string;
  successMessage: string;
}
