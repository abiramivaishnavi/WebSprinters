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

const STORAGE_KEY = 'flowraData';
const USER_KEY = 'lastUserType';


// ✅ LOAD STATE (FINAL FIX)
export function loadState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const lastUserType = localStorage.getItem(USER_KEY) as AppState['userType'];

    if (!stored || !lastUserType) {
      return { ...DEFAULT_STATE };
    }

    const allData = JSON.parse(stored);

    if (!allData[lastUserType]) {
      return { ...DEFAULT_STATE };
    }

    return {
      ...DEFAULT_STATE,
      ...allData[lastUserType],
      userType: lastUserType
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}


// ✅ SAVE STATE (FINAL FIX)
export function saveState(state: AppState) {
  try {
    const userType = state.userType;
    if (!userType) return;

    const stored = localStorage.getItem(STORAGE_KEY);
    const allData = stored ? JSON.parse(stored) : {};

    allData[userType] = state;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
    localStorage.setItem(USER_KEY, userType);
  } catch (e) {
    console.error("Error saving state", e);
  }
}


// ✅ THEME (SAFE)
export function getTheme(): 'light' | 'dark' {
  const stored = localStorage.getItem(STORAGE_KEY);
  const userType = localStorage.getItem(USER_KEY);

  if (stored && userType) {
    try {
      const allData = JSON.parse(stored);
      if (allData[userType]?.theme) {
        return allData[userType].theme;
      }
    } catch {}
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}


// ✅ STREAK (UNCHANGED)
export function updateStreak(state: AppState): AppState {
  const today = new Date().toISOString().split('T')[0];
  if (state.lastActiveDate === today) return state;

  const newState = { ...state, lastActiveDate: today };

  if (!state.lastActiveDate) {
    newState.streak = 1;
  } else {
    const last = new Date(state.lastActiveDate);
    const now = new Date(today);
    const diff = Math.floor(
      (now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diff === 1) {
      newState.streak = state.streak + 1;
    } else if (diff > 1) {
      newState.streak = 1;
    }
  }

  newState.dailyMoodAfterLog = [];
  return newState;
}


// ✅ CATEGORY TAGS
export const CATEGORIES: Record<string, string[]> = {
  student: ['Study', 'Assignment', 'Exam', 'Revision'],
  professional: ['Meeting', 'Report', 'Email', 'Deadline'],
  'self-improvement': ['Habit', 'Goal', 'Wellness', 'Reading'],
};


// ✅ MOOD LIMITS
export const MOOD_LIMITS: Record<string, number> = {
  tired: 2,
  normal: 3,
  focused: 5,
  overwhelmed: 1,
  stressed: 2,
};