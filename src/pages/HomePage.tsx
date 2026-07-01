import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { RotateCcw, Save, ChevronDown } from 'lucide-react';
import { useCounter } from '../hooks/useCounter';
import { useStreak } from '../hooks/useStreak';
import { addHistoryEntry, markTodayActive } from '../services/db-storage';
import IslamicHeader from '../components/IslamicHeader';
import Toast from '../components/Toast';

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const {
    thikrList,
    selectedThikr,
    setSelectedThikr,
    count,
    increment,
    decrement,
    reset,
    loading,
  } = useCounter();
  const { streak, refresh, checkBadge } = useStreak();

  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [popKey, setPopKey] = useState(0);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const counterBtnRef = useRef<HTMLButtonElement>(null);

  const currentThikr = thikrList.find(t => t.id === selectedThikr);
  const hasTarget = !!currentThikr?.targetCount;
  const progress = hasTarget ? Math.min(count / (currentThikr!.targetCount!), 1) : 0;

  const handleIncrement = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    increment();
    setPopKey(k => k + 1);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples(prev => [...prev, { id, x, y }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 600);
  }, [increment]);

  const handleSave = useCallback(async () => {
    if (count === 0) {
      setToastMsg(t('counter.nothing_to_save'));
      setToastVisible(true);
      return;
    }
    const thikr = thikrList.find(t => t.id === selectedThikr);
    if (!thikr) return;
    const now = new Date();
    await addHistoryEntry({
      thikrId: thikr.id,
      thikrNameAr: thikr.nameAr,
      thikrNameEn: thikr.nameEn,
      count,
      date: now.toISOString().split('T')[0],
      time: now.toTimeString().split(' ')[0],
    });
    await markTodayActive();
    await refresh();
    await checkBadge(streak);
    reset();
    setToastMsg(t('counter.saved_success'));
    setToastVisible(true);
  }, [count, selectedThikr, thikrList, reset, t, streak, refresh, checkBadge]);

  const handleThikrChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedThikr(e.target.value);
  }, [setSelectedThikr]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex gap-1">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-islamic-green"
              animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      <Toast
        message={toastMsg}
        visible={toastVisible}
        onHide={() => setToastVisible(false)}
      />

      <IslamicHeader />

      <div className="flex-1 flex flex-col px-4 py-4 gap-4 w-full">

        {/* Streak indicator */}
        {streak > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center"
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            <div className="flex items-center gap-2 bg-islamic-green-pale border border-islamic-green/20 px-4 py-2 rounded-full">
              <span className="text-lg">🔥</span>
              <span className="text-islamic-green font-bold text-sm">{streak}</span>
              <span className="text-islamic-green/70 text-xs">{t('badges.current_streak')}</span>
            </div>
          </motion.div>
        )}

        {/* Thikr Selector */}
        <div className="relative">
          <select
            value={selectedThikr}
            onChange={handleThikrChange}
            dir={isRtl ? 'rtl' : 'ltr'}
            className="w-full p-4 rounded-2xl bg-white border-2 border-islamic-border
                       text-islamic-dark text-base font-semibold
                       appearance-none shadow-sm focus:border-islamic-green
                       focus:outline-none transition-colors font-arabic"
            style={{ textAlignLast: 'center' }}
          >
            {thikrList.map(thikr => (
              <option key={thikr.id} value={thikr.id} dir="rtl">
                {thikr.nameAr}
                {thikr.targetCount ? ` (${thikr.targetCount})` : ''}
              </option>
            ))}
          </select>
          <ChevronDown
            size={18}
            className="absolute top-1/2 -translate-y-1/2 text-islamic-green pointer-events-none"
            style={{ [isRtl ? 'left' : 'right']: '16px' }}
          />
        </div>

        {/* Arabic name display */}
        <motion.div
          key={selectedThikr}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-gray-500 text-sm font-arabic" dir="rtl">
            {currentThikr?.nameAr}
          </p>
          {!isRtl && currentThikr?.transliterationEn && (
            <p className="text-gray-400 text-xs mt-0.5">{currentThikr.transliterationEn}</p>
          )}
        </motion.div>

        {/* Counter Button */}
        <div className="flex justify-center my-2">
          <button
            ref={counterBtnRef}
            onClick={handleIncrement}
            className="relative w-52 h-52 rounded-full overflow-hidden btn-press"
            style={{
              background: 'radial-gradient(circle at 35% 35%, rgba(212,175,55,0.12), transparent 55%), linear-gradient(145deg, #ffffff 0%, #f5f0e8 100%)',
              boxShadow: '0 8px 32px rgba(27,94,32,0.15), inset 0 2px 8px rgba(212,175,55,0.1), 0 0 0 3px rgba(212,175,55,0.25)',
            }}
          >
            {/* Ripple effects */}
            {ripples.map(ripple => (
              <motion.div
                key={ripple.id}
                className="absolute rounded-full bg-islamic-green/10 pointer-events-none"
                style={{ left: ripple.x - 60, top: ripple.y - 60, width: 120, height: 120 }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 2.5, opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
            ))}

            {/* Count display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={`count-${count}`}
                  initial={{ scale: 0.6, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 1.3, opacity: 0, y: -10 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  className="text-6xl font-bold text-islamic-dark tabular-nums leading-none"
                >
                  {count}
                </motion.span>
              </AnimatePresence>
              <span className="text-xs text-gray-400 mt-2">{t('counter.tap_hint')}</span>
            </div>

            {/* Outer ring decoration */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 208 208" fill="none">
              <circle
                cx="104" cy="104" r="98"
                stroke="rgba(212,175,55,0.3)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        {hasTarget && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-500" dir={isRtl ? 'rtl' : 'ltr'}>
              <span>{t('counter.target')}: {currentThikr!.targetCount}</span>
              <span>{Math.round(progress * 100)}%</span>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                animate={{ width: `${progress * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            {progress >= 1 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center text-islamic-green font-bold text-sm mt-1"
              >
                🎉 {t('badges.mashaallah')}
              </motion.div>
            )}
          </div>
        )}

        {/* Control Buttons Row */}
        <div className="flex items-center gap-3" dir={isRtl ? 'rtl' : 'ltr'}>
          {/* Decrement */}
          <button
            onClick={() => decrement()}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border-2
                       border-gray-200 text-gray-500 font-semibold text-sm btn-press"
          >
            <span className="text-xl leading-none">−</span>
            <span>1</span>
          </button>

          {/* Reset */}
          <button
            onClick={reset}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border-2
                       border-red-100 text-red-400 font-semibold text-sm btn-press"
          >
            <RotateCcw size={15} />
            <span>{t('counter.reset')}</span>
          </button>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 btn-press"
          style={{
            background: count > 0 ? 'linear-gradient(135deg, #1B5E20, #2E7D32)' : '#e5e7eb',
            color: count > 0 ? 'white' : '#9ca3af',
            boxShadow: count > 0 ? '0 4px 16px rgba(27,94,32,0.3)' : 'none',
          }}
        >
          <Save size={18} />
          {t('counter.save')}
        </button>
      </div>
    </div>
  );
}
