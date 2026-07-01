import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Trash2, BookOpen, BarChart2 } from 'lucide-react';
import { getHistory, clearHistory, getStats } from '../services/db-storage';
import type { ThikrSession } from '../services/db-storage';
import IslamicHeader from '../components/IslamicHeader';
import HistoryItem from '../components/HistoryItem';

export default function HistoryPage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [history, setHistory] = useState<ThikrSession[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [stats, setStats] = useState({ totalCount: 0, totalSessions: 0 });

  const loadHistory = useCallback(async () => {
    const [hist, s] = await Promise.all([getHistory(), getStats()]);
    setHistory(hist);
    setStats({ totalCount: s.totalCount, totalSessions: s.totalSessions });
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleClear = useCallback(async () => {
    await clearHistory();
    setHistory([]);
    setStats({ totalCount: 0, totalSessions: 0 });
    setShowConfirm(false);
  }, []);

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      <IslamicHeader title={t('history.title')} compact />

      {/* Stats bar */}
      {history.length > 0 && (
        <div
          className="bg-white border-b border-islamic-border px-4 py-3"
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <BarChart2 size={16} className="text-islamic-green" />
              <span className="text-sm text-gray-600">
                <span className="font-bold text-islamic-green">{stats.totalCount.toLocaleString()}</span>
                {' '}{t('history.total')}
              </span>
            </div>
            <span className="text-xs text-gray-400">
              {history.length} {t('history.sessions')}
            </span>
            <button
              onClick={() => setShowConfirm(true)}
              className="flex items-center gap-1 text-xs text-red-400 btn-press-sm"
            >
              <Trash2 size={13} />
              {t('history.clear_all')}
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-4 py-4 w-full">
        {history.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center h-full text-center py-16"
          >
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mb-4"
              style={{ background: 'linear-gradient(135deg, #E8F5E9, #FFF8E7)' }}
            >
              <BookOpen size={40} className="text-islamic-green/40" />
            </div>
            <p className="text-gray-500 font-semibold text-base mb-1">{t('history.empty')}</p>
            <p className="text-gray-400 text-sm">{t('history.empty_hint')}</p>
          </motion.div>
        ) : (
          <div className="space-y-3 pb-4">
            {history.map((session, index) => (
              <HistoryItem key={session.id} session={session} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* Confirm Dialog */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 p-4"
            onClick={() => setShowConfirm(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              className="bg-white rounded-3xl p-6 w-full max-w-sm"
              onClick={e => e.stopPropagation()}
              dir={isRtl ? 'rtl' : 'ltr'}
            >
              <h3 className="font-bold text-islamic-dark text-lg mb-4 text-center">
                {t('history.confirm_clear')}
              </h3>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-500 font-semibold btn-press"
                >
                  {t('history.confirm_no')}
                </button>
                <button
                  onClick={handleClear}
                  className="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold btn-press"
                >
                  {t('history.confirm_yes')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
