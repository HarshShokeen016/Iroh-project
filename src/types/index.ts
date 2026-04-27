export interface DailyLog {
  id: string;
  date: string; // ISO format YYYY-MM-DD
  mood: number; // 1-10
  energy: number; // 1-10
  discipline: number; // 1-10
  focus: number; // 1-10
  notes: string;
  wins: string;
  failures: string;
  urges: string;
}

export interface MentorMessage {
  id: string;
  role: 'user' | 'mentor';
  content: string;
  timestamp: string; // ISO format
}

export type ChakraName = 'Root' | 'Sacral' | 'Solar Plexus' | 'Heart' | 'Throat' | 'Third Eye' | 'Crown';

export interface ChakraAssessment {
  id: string;
  date: string;
  scores: Record<ChakraName, number>;
  reflections: Record<ChakraName, string>;
}

export interface ProofAction {
  id: string;
  action: string;
  completedAt: string; // ISO format
}

export interface IdentityStatement {
  id: string;
  statement: string;
  chakra: ChakraName;
  createdAt: string; // ISO format
  proofActions: ProofAction[];
}

export interface CrisisLog {
  id: string;
  timestamp: string;
  happened: string;
  feeling: string;
  story: string;
  truth: string;
  nextMove: string;
}

export interface RoutineCompletion {
  id: string;
  routineName: string;
  date: string;
}

export interface UserPreferences {
  theme: 'dark' | 'light' | 'system';
  username?: string;
  onboardingCompleted: boolean;
}
