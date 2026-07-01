// ─── Full async storage service backed by SQLite ──────────────────────────────
// Replaces the old localStorage-based storage.ts entirely.

import { getDb, getSqliteConn } from './db';
import { Capacitor } from '@capacitor/core';
import type { Thikr } from '../data/thikr-list';

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function save(): Promise<void> {
  if (Capacitor.getPlatform() === 'web') {
    await getSqliteConn().saveToStore('thikr_app');
  }
}

function genId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// ─── Thikr list ───────────────────────────────────────────────────────────────

export async function getThikrList(): Promise<Thikr[]> {
  const db = getDb();
  const res = await db.query('SELECT * FROM thikr ORDER BY sort_order ASC, id ASC;');
  return (res.values ?? []).map(row => ({
    id: row.id as string,
    nameAr: row.name_ar as string,
    nameEn: row.name_en as string,
    transliterationEn: row.translation as string || undefined,
    targetCount: row.target_count as number | undefined,
    sortOrder: row.sort_order as number,
    isDefault: (row.is_default as number) === 1,
  }));
}

export async function addThikr(
  data: Pick<Thikr, 'nameAr' | 'nameEn' | 'transliterationEn' | 'targetCount'>,
): Promise<Thikr> {
  const db = getDb();
  // Get next sort order
  const orderRes = await db.query('SELECT COALESCE(MAX(sort_order), -1) as mx FROM thikr;');
  const nextOrder = ((orderRes.values?.[0]?.mx as number) ?? -1) + 1;
  const id = genId('custom');

  await db.run(
    `INSERT INTO thikr (id, name_ar, name_en, translation, target_count, sort_order, is_default)
     VALUES (?, ?, ?, ?, ?, ?, 0);`,
    [
      id,
      data.nameAr,
      data.nameEn ?? '',
      data.transliterationEn ?? '',
      data.targetCount ?? null,
      nextOrder,
    ],
  );
  await save();

  return {
    id,
    nameAr: data.nameAr,
    nameEn: data.nameEn ?? '',
    transliterationEn: data.transliterationEn,
    targetCount: data.targetCount,
    sortOrder: nextOrder,
    isDefault: false,
  };
}

export async function deleteThikr(id: string): Promise<void> {
  const db = getDb();
  const countRes = await db.query('SELECT COUNT(*) as cnt FROM thikr;');
  const cnt = (countRes.values?.[0]?.cnt as number) ?? 0;
  if (cnt <= 1) throw new Error('cannot_delete_last');
  await db.run('DELETE FROM thikr WHERE id = ?;', [id]);
  await save();
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ThikrSession {
  id: string;
  thikrId: string;
  thikrNameAr: string;
  thikrNameEn: string;
  count: number;
  date: string;
  time: string;
  createdAt: string;
}

export interface CurrentState {
  selectedThikrId: string;
  count: number;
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

// ─── Current counter state ────────────────────────────────────────────────────

export async function getCurrentState(): Promise<CurrentState> {
  const db = getDb();
  const res = await db.query(
    `SELECT key, value FROM setting WHERE key IN ('current_thikr_id', 'current_count');`,
  );
  const map: Record<string, string> = {};
  (res.values ?? []).forEach((r: any) => { map[r.key] = r.value; });
  return {
    selectedThikrId: map['current_thikr_id'] ?? '',
    count: parseInt(map['current_count'] ?? '0', 10),
  };
}

export async function saveCurrentState(state: CurrentState): Promise<void> {
  const db = getDb();
  await db.run(
    `INSERT OR REPLACE INTO setting (key, value) VALUES ('current_thikr_id', ?), ('current_count', ?);`,
    [state.selectedThikrId, String(state.count)],
  );
  await save();
}

// ─── History ──────────────────────────────────────────────────────────────────

export async function getHistory(): Promise<ThikrSession[]> {
  const db = getDb();
  const res = await db.query(
    'SELECT * FROM thikr_session ORDER BY created_at DESC;',
  );
  return (res.values ?? []).map(row => ({
    id: row.id as string,
    thikrId: row.thikr_id as string,
    thikrNameAr: row.thikr_name_ar as string,
    thikrNameEn: row.thikr_name_en as string,
    count: row.count as number,
    date: row.date as string,
    time: row.time as string,
    createdAt: row.created_at as string,
  }));
}

export async function addHistoryEntry(
  session: Omit<ThikrSession, 'id' | 'createdAt'>,
): Promise<ThikrSession> {
  const db = getDb();
  const id = genId('session');
  const createdAt = new Date().toISOString();
  await db.run(
    `INSERT INTO thikr_session (id, thikr_id, thikr_name_ar, thikr_name_en, count, date, time, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
    [id, session.thikrId, session.thikrNameAr, session.thikrNameEn, session.count, session.date, session.time, createdAt],
  );
  await save();
  return { ...session, id, createdAt };
}

export async function clearHistory(): Promise<void> {
  const db = getDb();
  await db.run('DELETE FROM thikr_session;');
  await save();
}

// ─── Daily streak ─────────────────────────────────────────────────────────────

export async function markTodayActive(): Promise<void> {
  const db = getDb();
  const today = new Date().toISOString().split('T')[0];
  await db.run(
    `INSERT OR IGNORE INTO daily_streak (date, has_thikr) VALUES (?, 1);`,
    [today],
  );
  await save();
}

export async function getCurrentStreak(): Promise<number> {
  const db = getDb();
  const res = await db.query(
    `SELECT date FROM daily_streak WHERE has_thikr = 1 ORDER BY date DESC;`,
  );
  const dates = (res.values ?? []).map((r: any) => r.date as string);
  if (dates.length === 0) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < dates.length; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    const checkStr = checkDate.toISOString().split('T')[0];
    if (dates.includes(checkStr)) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export async function getTotalActiveDays(): Promise<number> {
  const db = getDb();
  const res = await db.query(
    `SELECT COUNT(*) as cnt FROM daily_streak WHERE has_thikr = 1;`,
  );
  return (res.values?.[0]?.cnt as number) ?? 0;
}

export async function getBestStreak(): Promise<number> {
  const db = getDb();
  const res = await db.query(
    `SELECT date FROM daily_streak WHERE has_thikr = 1 ORDER BY date ASC;`,
  );
  const dates = (res.values ?? []).map((r: any) => r.date as string);
  if (dates.length === 0) return 0;

  let best = 0;
  let run = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const curr = new Date(dates[i]);
    const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      run++;
    } else {
      run = 1;
    }
    best = Math.max(best, run);
  }
  return Math.max(best, run);
}

// ─── Badges ───────────────────────────────────────────────────────────────────

export async function getEarnedBadges(): Promise<EarnedBadge[]> {
  const db = getDb();
  const res = await db.query('SELECT * FROM badge ORDER BY earned_at ASC;');
  return (res.values ?? []).map(row => ({
    id: row.id as string,
    badgeType: row.badge_type as EarnedBadge['badgeType'],
    earnedAt: row.earned_at as string,
    streakCount: row.streak_count as number,
  }));
}

export async function awardBadgeIfEligible(streak: number): Promise<EarnedBadge | null> {
  const milestones: Array<{ type: EarnedBadge['badgeType']; days: number }> = [
    { type: 'bronze', days: 100 },
    { type: 'silver', days: 150 },
    { type: 'gold', days: 200 },
    { type: 'special', days: 300 },
  ];
  const existing = await getEarnedBadges();
  const db = getDb();

  for (const m of milestones) {
    if (streak >= m.days && !existing.some(b => b.badgeType === m.type)) {
      const newBadge: EarnedBadge = {
        id: genId('badge'),
        badgeType: m.type,
        earnedAt: new Date().toISOString(),
        streakCount: streak,
      };
      await db.run(
        `INSERT INTO badge (id, badge_type, earned_at, streak_count) VALUES (?, ?, ?, ?);`,
        [newBadge.id, newBadge.badgeType, newBadge.earnedAt, newBadge.streakCount],
      );
      await save();
      return newBadge;
    }
  }
  return null;
}

// ─── Language setting ─────────────────────────────────────────────────────────

export async function getLanguage(): Promise<string> {
  const db = getDb();
  const res = await db.query(`SELECT value FROM setting WHERE key = 'lang';`);
  return (res.values?.[0]?.value as string) ?? 'ar';
}

export async function setLanguage(lang: string): Promise<void> {
  const db = getDb();
  await db.run(
    `INSERT OR REPLACE INTO setting (key, value) VALUES ('lang', ?);`,
    [lang],
  );
  await save();
}

// ─── Stats ────────────────────────────────────────────────────────────────────

export async function getStats() {
  const db = getDb();
  const countRes = await db.query('SELECT COALESCE(SUM(count), 0) as total FROM thikr_session;');
  const sessRes = await db.query('SELECT COUNT(*) as cnt FROM thikr_session;');
  const streak = await getCurrentStreak();
  const totalDays = await getTotalActiveDays();
  const bestStreak = await getBestStreak();
  return {
    totalCount: (countRes.values?.[0]?.total as number) ?? 0,
    totalSessions: (sessRes.values?.[0]?.cnt as number) ?? 0,
    streak,
    totalDays,
    bestStreak,
  };
}

// ─── Clear all data ───────────────────────────────────────────────────────────

export async function clearAllData(): Promise<void> {
  const db = getDb();
  const lang = await getLanguage();

  await db.run('DELETE FROM thikr_session;');
  await db.run('DELETE FROM daily_streak;');
  await db.run('DELETE FROM badge;');
  await db.run('DELETE FROM setting;');
  // Reset current state but keep language
  await db.run(
    `INSERT OR REPLACE INTO setting (key, value) VALUES ('lang', ?);`,
    [lang],
  );
  await save();
}
