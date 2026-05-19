import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calendar, Clock, Hash } from 'lucide-react';
import type { ThikrSession } from '../services/storage';

interface HistoryItemProps {
  session: ThikrSession;
  index: number;
}

export default function HistoryItem({ session, index }: HistoryItemProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const formattedDate = new Date(session.date).toLocaleDateString(
    isRtl ? 'ar-SA' : 'en-US',
    { weekday: 'short', month: 'short', day: 'numeric' }
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.3), duration: 0.25 }}
      className="islamic-card p-3 flex items-center gap-3"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Count badge */}
      <div
        className="flex-shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #1B5E20, #2E7D32)',
          boxShadow: '0 2px 8px rgba(27,94,32,0.3)',
        }}
      >
        <span className="text-white text-lg font-bold leading-none">{session.count}</span>
        <span className="text-islamic-gold-light text-xs mt-0.5">×</span>
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        {/* Thikr name */}
        <p
          className="font-bold text-sm text-islamic-dark truncate mb-1 font-arabic"
          dir="rtl"
        >
          {session.thikrNameAr}
        </p>
        {!isRtl && (
          <p className="text-xs text-gray-500 truncate mb-1">{session.thikrNameEn}</p>
        )}

        {/* Meta info */}
        <div className="flex items-center gap-3 flex-wrap">
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Calendar size={11} />
            {formattedDate}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock size={11} />
            {session.time.slice(0, 5)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
