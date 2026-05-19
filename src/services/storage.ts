// Storage service using localStorage for web deployment

export interface ThikrSession {
  id: string;
  thikrId: string;
  thikrNameAr: string;
  thikrNameEn: string;
  count: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM:SS
  createdAt: string; // ISO string
}

export interface CurrentState {
  selectedThikr: string;
  count: number;
  lastUpdated: string;
}

export interface DailyStreak {
  date: string;
  hasThikr: boolean;
}

export interface EarnedBadge {
  id: string;
  badgeType: 'bronze' | 'silver' | 'gold' | 'special';
  earnedAt: string;
  streakCount: number;
}

const KEYS = {
  CURRENT_STATE: 'thikr_current_state',
  HISTORY: 'thikr_history',
  DAILY_STREAK: 'thikr_daily_streak',
  BADGES: 'thikr_badges',
  LANG: 'thikr_lang',
  SETTINGS: 'thikr_settings',
};

function getJson<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch {
    return defaultValue;
  }
}

function setJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Current Counter State ───────────────────────────────────────────────────

export function getCurrentState(): CurrentState {
  return getJson<CurrentState>(KEYS.CURRENT_STATE, {
    selectedThikr: 'subhanallah',
    count: 0,
    lastUpdated: new Date().toISOString(),
  });
}

export function saveCurrentState(state: CurrentState): void {
  setJson(KEYS.CURRENT_STATE, state);
}

// ─── History ─────────────────────────────────────────────────────────────────

export function getHistory(): ThikrSession[] {
  return getJson<ThikrSession[]>(KEYS.HISTORY, []);
}

export function addHistoryEntry(session: Omit<ThikrSession, 'id' | 'createdAt'>): ThikrSession {
  const history = getHistory();
  const newEntry: ThikrSession = {
    ...session,
    id: `session_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  history.unshift(newEntry);
  setJson(KEYS.HISTORY, history);
  return newEntry;
}

export function clearHistory(): void {
  setJson(KEYS.HISTORY, []);
}

// ─── Daily Streak ─────────────────────────────────────────────────────────────

export function getDailyStreak(): DailyStreak[] {
  return getJson<DailyStreak[]>(KEYS.DAILY_STREAK, []);
}

export function markTodayActive(): void {
  const today = new Date().toISOString().split('T')[0];
  const streaks = getDailyStreak();
  const existing = streaks.find(s => s.date === today);
  if (!existing) {
    streaks.push({ date: today, hasThikr: true });
    setJson(KEYS.DAILY_STREAK, streaks);
  }
}

export function getCurrentStreak(): number {
  const streaks = getDailyStreak();
  const activeDates = streaks
    .filter(s => s.hasThikr)
    .map(s => s.date)
    .sort((a, b) => b.localeCompare(a));

  if (activeDates.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < activeDates.length; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    const checkStr = checkDate.toISOString().split('T')[0];

    if (activeDates.includes(checkStr)) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export function getTotalActiveDays(): number {
  const streaks = getDailyStreak();
  return streaks.filter(s => s.hasThikr).length;
}

// ─── Badges ──────────────────────────────────────────────────────────────────

export function getEarnedBadges(): EarnedBadge[] {
  return getJson<EarnedBadge[]>(KEYS.BADGES, []);
}

export function awardBadgeIfEligible(streak: number): EarnedBadge | null {
  const milestones: Array<{ type: EarnedBadge['badgeType']; days: number }> = [
    { type: 'bronze', days: 100 },
    { type: 'silver', days: 150 },
    { type: 'gold', days: 200 },
    { type: 'special', days: 300 },
  ];

  const existingBadges = getEarnedBadges();

  for (const milestone of milestones) {
    if (streak >= milestone.days) {
      const alreadyEarned = existingBadges.some(b => b.badgeType === milestone.type);
      if (!alreadyEarned) {
        const newBadge: EarnedBadge = {
          id: `badge_${Date.now()}`,
          badgeType: milestone.type,
          earnedAt: new Date().toISOString(),
          streakCount: streak,
        };
        existingBadges.push(newBadge);
        setJson(KEYS.BADGES, existingBadges);
        return newBadge;
      }
    }
  }
  return null;
}

// ─── Language ─────────────────────────────────────────────────────────────────

export function getLanguage(): string {
  return localStorage.getItem(KEYS.LANG) || 'ar';
}

export function setLanguage(lang: string): void {
  localStorage.setItem(KEYS.LANG, lang);
}

// ─── Stats ────────────────────────────────────────────────────────────────────

export function getStats() {
  const history = getHistory();
  const totalCount = history.reduce((sum, s) => sum + s.count, 0);
  const totalSessions = history.length;
  const streak = getCurrentStreak();
  const totalDays = getTotalActiveDays();

  // best streak - scan all active dates
  const streaks = getDailyStreak();
  const activeDates = streaks
    .filter(s => s.hasThikr)
    .map(s => s.date)
    .sort((a, b) => a.localeCompare(b));

  let bestStreak = 0;
  let currentRun = 0;
  for (let i = 0; i < activeDates.length; i++) {
    if (i === 0) {
      currentRun = 1;
    } else {
      const prev = new Date(activeDates[i - 1]);
      const curr = new Date(activeDates[i]);
      const diffDays = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
      if (diffDays === 1) {
        currentRun++;
      } else {
        currentRun = 1;
      }
    }
    bestStreak = Math.max(bestStreak, currentRun);
  }

  return { totalCount, totalSessions, streak, totalDays, bestStreak };
}

// ─── Clear All ────────────────────────────────────────────────────────────────

export function clearAllData(): void {
  const lang = getLanguage();
  Object.values(KEYS).forEach(key => localStorage.removeItem(key));
  setLanguage(lang);
}
