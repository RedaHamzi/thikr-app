import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Flame, CalendarDays } from 'lucide-react';
import { useStreak } from '../hooks/useStreak';
import { BADGE_DEFINITIONS } from '../services/badges';
import BadgeCard from '../components/BadgeCard';
import IslamicHeader from '../components/IslamicHeader';

export default function BadgesPage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const { streak, totalDays, earnedBadges, refresh } = useStreak();

  useEffect(() => {
    refresh();
  }, [refresh]);

  const highestBadge = earnedBadges.length > 0
    ? BADGE_DEFINITIONS.find(b => b.type === earnedBadges[earnedBadges.length - 1]?.badgeType)
    : null;

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      <IslamicHeader title={t('badges.title')} compact />

      {/* Stats Section */}
      <div
        className="px-4 py-4 space-y-4"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        <div className="flex gap-3 max-w-md mx-auto w-full">
          {/* Streak card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex-1 rounded-2xl p-4 flex flex-col items-center"
            style={{
              background: 'linear-gradient(135deg, #1B5E20, #2E7D32)',
              boxShadow: '0 4px 20px rgba(27,94,32,0.3)',
            }}
          >
            <Flame size={24} className="text-islamic-gold-light mb-1" />
            <span className="text-white text-3xl font-bold">{streak}</span>
            <span className="text-white/80 text-xs mt-1 text-center">{t('badges.current_streak')}</span>
          </motion.div>

          {/* Total days card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-1 rounded-2xl p-4 flex flex-col items-center"
            style={{
              background: 'linear-gradient(135deg, #D4AF37, #F5D061)',
              boxShadow: '0 4px 20px rgba(212,175,55,0.3)',
            }}
          >
            <CalendarDays size={24} className="text-white mb-1" />
            <span className="text-white text-3xl font-bold">{totalDays}</span>
            <span className="text-white/80 text-xs mt-1 text-center">{t('badges.total_days')}</span>
          </motion.div>
        </div>

        {/* Highest badge display */}
        {highestBadge && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="max-w-md mx-auto w-full"
          >
            <div
              className="rounded-2xl p-4 flex items-center gap-3"
              style={{
                background: `linear-gradient(135deg, ${highestBadge.color}20, transparent)`,
                border: `2px solid ${highestBadge.color}40`,
              }}
              dir={isRtl ? 'rtl' : 'ltr'}
            >
              <span className="text-4xl badge-earned">{highestBadge.icon}</span>
              <div>
                <p className="text-xs text-gray-500">{t('badges.earned')}</p>
                <p
                  className="font-bold text-sm"
                  style={{ color: highestBadge.color }}
                >
                  {t(highestBadge.titleKey)}
                </p>
                {earnedBadges.length > 0 && (
                  <p className="text-xs text-gray-400">
                    {isRtl ? highestBadge.descriptionAr : highestBadge.descriptionEn}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Badges List */}
        <div className="max-w-md mx-auto w-full space-y-3 pb-4">
          <p className="text-xs text-gray-400 text-center mb-2">{t('badges.subtitle')}</p>

          {BADGE_DEFINITIONS.map((def, index) => {
            const earned = earnedBadges.find(b => b.badgeType === def.type);
            return (
              <BadgeCard
                key={def.type}
                definition={def}
                earned={earned}
                currentStreak={streak}
                index={index}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
