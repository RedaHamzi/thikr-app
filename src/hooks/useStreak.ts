import { useState, useEffect, useCallback } from 'react';
import { getCurrentStreak, getTotalActiveDays, getEarnedBadges, awardBadgeIfEligible } from '../services/storage';
import type { EarnedBadge } from '../services/storage';

export function useStreak() {
  const [streak, setStreak] = useState(0);
  const [totalDays, setTotalDays] = useState(0);
  const [earnedBadges, setEarnedBadges] = useState<EarnedBadge[]>([]);
  const [newBadge, setNewBadge] = useState<EarnedBadge | null>(null);

  const refresh = useCallback(() => {
    setStreak(getCurrentStreak());
    setTotalDays(getTotalActiveDays());
    setEarnedBadges(getEarnedBadges());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const checkBadge = useCallback((currentStreak: number) => {
    const badge = awardBadgeIfEligible(currentStreak);
    if (badge) {
      setNewBadge(badge);
      setEarnedBadges(getEarnedBadges());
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
