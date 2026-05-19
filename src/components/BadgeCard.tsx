import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import type { BadgeDefinition } from '../services/badges';
import type { EarnedBadge } from '../services/storage';

interface BadgeCardProps {
  definition: BadgeDefinition;
  earned?: EarnedBadge;
  currentStreak: number;
  index: number;
}

export default function BadgeCard({ definition, earned, currentStreak, index }: BadgeCardProps) {
  const { t, i18n } = useTranslation();
  const isEarned = !!earned;
  const isRtl = i18n.language === 'ar';
  const progress = Math.min(currentStreak / definition.requiredDays, 1);
  const daysRemaining = Math.max(0, definition.requiredDays - currentStreak);

  const earnedDate = earned
    ? new Date(earned.earnedAt).toLocaleDateString(isRtl ? 'ar-SA' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className={`islamic-card p-4 relative overflow-hidden ${isEarned ? 'badge-earned' : ''}`}
      style={
        isEarned
          ? {
              boxShadow: `0 4px 20px ${definition.glowColor}`,
              borderColor: definition.color + '60',
            }
          : {}
      }
    >
      {/* Earned shimmer effect */}
      {isEarned && (
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${definition.color}, transparent 60%)`,
          }}
        />
      )}

      <div className="flex items-center gap-4" dir={isRtl ? 'rtl' : 'ltr'}>
        {/* Badge Icon */}
        <div
          className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl
            ${isEarned ? '' : 'bg-gray-100'}`}
          style={
            isEarned
              ? {
                  background: `linear-gradient(135deg, ${definition.color}30, ${definition.color}10)`,
                  border: `2px solid ${definition.color}40`,
                }
              : {}
          }
        >
          {isEarned ? (
            <span>{definition.icon}</span>
          ) : (
            <Lock size={24} className="text-gray-400" />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3
              className="font-bold text-sm text-islamic-dark"
              style={{ color: isEarned ? definition.color : undefined }}
            >
              {t(definition.titleKey)}
            </h3>
            {isEarned && (
              <span className="text-xs bg-islamic-green-pale text-islamic-green px-2 py-0.5 rounded-full font-medium">
                {t('badges.earned')}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-500 mb-2">
            {isRtl ? definition.descriptionAr : definition.descriptionEn}
          </p>

          {/* Progress bar */}
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
              style={
                isEarned
                  ? { background: `linear-gradient(90deg, ${definition.color}, ${definition.color}aa)` }
                  : {}
              }
            />
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className="text-xs text-gray-400">
              {isEarned
                ? earnedDate
                : t('badges.days_remaining', { days: daysRemaining })}
            </span>
            <span className="text-xs font-semibold" style={{ color: isEarned ? definition.color : '#9ca3af' }}>
              {currentStreak}/{definition.requiredDays}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
