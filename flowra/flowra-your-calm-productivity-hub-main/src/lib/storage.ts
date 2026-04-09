export interface Task {
  id: string;
  title: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  completionStatus: 'full' | 'partial' | null;
  moodAfter: string | null;
  timeSpentSeconds: number;
  timerRunning?: boolean;
  timerStartedAt?: number | null;
}

export interface AppState {
  userType: 'student' | 'professional' | 'self-improvement' | null;
  mood: string | null;
  theme: 'light' | 'dark';
  tasks: Task[];
  points: number;
  streak: number;
  lastActiveDate: string | null;
  activeCharacter: string;
  dailyMoodAfterLog: string[];
}

const DEFAULT_STATE: AppState = {
  userType: null,
  mood: null,
  theme: 'dark',
  tasks: [],
  points: 0,
  streak: 0,
  lastActiveDate: null,
  activeCharacter: 'Focus Fox',
  dailyMoodAfterLog: [],
};

export function loadState(): AppState {
  try {
    const stored = localStorage.getItem('flowra');
    if (!stored) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(stored) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state: AppState) {
  localStorage.setItem('flowra', JSON.stringify(state));
}

export function getTheme(): 'light' | 'dark' {
  const stored = localStorage.getItem('flowra');
  if (stored) {
    try {
      const s = JSON.parse(stored);
      if (s.theme) return s.theme;
    } catch {}
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function updateStreak(state: AppState): AppState {
  const today = new Date().toISOString().split('T')[0];
  if (state.lastActiveDate === today) return state;

  const newState = { ...state, lastActiveDate: today };
  if (!state.lastActiveDate) {
    newState.streak = 1;
  } else {
    const last = new Date(state.lastActiveDate);
    const now = new Date(today);
    const diff = Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 1) {
      newState.streak = state.streak + 1;
    } else if (diff > 1) {
      newState.streak = 1;
    }
  }
  // Reset daily tasks tracking for new day
  newState.dailyMoodAfterLog = [];
  return newState;
}

export const CATEGORIES: Record<string, string[]> = {
  student: ['Study', 'Assignment', 'Exam', 'Revision'],
  professional: ['Meeting', 'Report', 'Email', 'Deadline'],
  'self-improvement': ['Habit', 'Goal', 'Wellness', 'Reading'],
};

export const MOOD_LIMITS: Record<string, number> = {
  tired: 2,
  normal: 3,
  focused: 5,
  overwhelmed: 1,
  stressed: 2,
};
