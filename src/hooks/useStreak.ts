import { useState, useEffect, useCallback } from 'react';
import {
  getCurrentStreak,
  getTotalActiveDays,
  getEarnedBadges,
  awardBadgeIfEligible,
} from '../services/db-storage';
import type { EarnedBadge } from '../services/db-storage';

export function useStreak() {
  const [streak, setStreak] = useState(0);
  const [totalDays, setTotalDays] = useState(0);
  const [earnedBadges, setEarnedBadges] = useState<EarnedBadge[]>([]);
  const [newBadge, setNewBadge] = useState<EarnedBadge | null>(null);

  const refresh = useCallback(async () => {
    const [s, d, badges] = await Promise.all([
      getCurrentStreak(),
      getTotalActiveDays(),
      getEarnedBadges(),
    ]);
    setStreak(s);
    setTotalDays(d);
    setEarnedBadges(badges);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const checkBadge = useCallback(async (currentStreak: number) => {
    const badge = await awardBadgeIfEligible(currentStreak);
    if (badge) {
      setNewBadge(badge);
      setEarnedBadges(await getEarnedBadges());
    }
  }, []);

  const clearNewBadge = useCallback(() => {
    setNewBadge(null);
  }, []);

  return {
    streak,
    totalDays,
    earnedBadges,
    newBadge,
    refresh,
    checkBadge,
    clearNewBadge,
  };
}
