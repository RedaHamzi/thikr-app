import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Languages,
  Info,
  BarChart2,
  Flame,
  BookOpen,
  Calendar,
  Trash2,
  ChevronRight,
  ChevronLeft,
  Check,
} from 'lucide-react';
import { getStats, clearAllData, setLanguage } from '../services/storage';
import IslamicHeader from '../components/IslamicHeader';
import Toast from '../components/Toast';

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const stats = getStats();

  const handleLanguageChange = async (lang: string) => {
    setLanguage(lang);
    await i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  const handleClearData = () => {
    clearAllData();
    setShowClearConfirm(false);
    setToastMsg('تم مسح البيانات');
    setToastVisible(true);
  };

  const Arrow = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      <Toast message={toastMsg} visible={toastVisible} onHide={() => setToastVisible(false)} />
      <IslamicHeader title={t('settings.title')} compact />

      <div
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4 max-w-md mx-auto w-full"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Language Section */}
        <section>
          <SectionTitle icon={<Languages size={16} />} label={t('settings.language')} />
          <div className="islamic-card overflow-hidden">
            {[
              { code: 'ar', label: t('settings.arabic'), native: 'العربية' },
              { code: 'en', label: t('settings.english'), native: 'English' },
            ].map(lang => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className="w-full flex items-center justify-between px-4 py-4 border-b border-islamic-border/50 last:border-0 btn-press-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="text-base font-semibold text-islamic-dark">{lang.native}</span>
                </div>
                {i18n.language === lang.code && (
                  <Check size={18} className="text-islamic-green" />
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section>
          <SectionTitle icon={<BarChart2 size={16} />} label={t('settings.stats')} />
          <div className="islamic-card">
            <div className="grid grid-cols-2 divide-x divide-y divide-islamic-border/50">
              <StatItem
                icon={<span className="text-lg">📿</span>}
                value={stats.totalCount.toLocaleString()}
                label={t('settings.total_thikr')}
              />
              <StatItem
                icon={<BookOpen size={18} className="text-islamic-green" />}
                value={stats.totalSessions.toString()}
                label={t('settings.total_sessions')}
              />
              <StatItem
                icon={<Flame size={18} className="text-orange-500" />}
                value={stats.streak.toString()}
                label={t('badges.current_streak')}
              />
              <StatItem
                icon={<Calendar size={18} className="text-islamic-gold" />}
                value={stats.bestStreak.toString()}
                label={t('settings.best_streak')}
              />
            </div>
          </div>
        </section>

        {/* Data Section */}
        <section>
          <SectionTitle icon={<Trash2 size={16} />} label={t('settings.data')} />
          <div className="islamic-card overflow-hidden">
            <button
              onClick={() => setShowClearConfirm(true)}
              className="w-full flex items-center justify-between px-4 py-4 btn-press-sm text-red-500"
            >
              <span className="font-semibold text-sm">{t('settings.clear_data')}</span>
              <Arrow size={16} />
            </button>
          </div>
        </section>

        {/* About Section */}
        <section>
          <SectionTitle icon={<Info size={16} />} label={t('settings.about')} />
          <div className="islamic-card p-4">
            {/* App Logo */}
            <div className="flex flex-col items-center mb-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-2"
                style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}
              >
                📿
              </div>
              <h2 className="font-arabic font-bold text-islamic-dark text-lg" dir="rtl">
                عداد الأذكار
              </h2>
              <p className="text-xs text-gray-400">{t('settings.version')}</p>
            </div>
            <p className="text-sm text-gray-500 text-center leading-relaxed" dir={isRtl ? 'rtl' : 'ltr'}>
              {t('settings.about_text')}
            </p>

            {/* Islamic decorative separator */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="h-px w-10 bg-islamic-gold/30" />
              <span className="text-islamic-gold text-sm">◆</span>
              <div className="h-px w-10 bg-islamic-gold/30" />
            </div>
            <p className="text-xs text-gray-300 text-center mt-2" dir="rtl">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
            </p>
          </div>
        </section>
      </div>

      {/* Clear Confirm Dialog */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 p-4"
            onClick={() => setShowClearConfirm(false)}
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
              <div className="flex flex-col items-center text-center mb-5">
                <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-3">
                  <Trash2 size={26} className="text-red-500" />
                </div>
                <h3 className="font-bold text-islamic-dark text-lg mb-1">{t('settings.clear_data')}</h3>
                <p className="text-sm text-gray-500">{t('settings.clear_confirm')}</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-500 font-semibold btn-press"
                >
                  {t('history.confirm_no')}
                </button>
                <button
                  onClick={handleClearData}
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

function SectionTitle({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-2 px-1">
      <span className="text-islamic-green">{icon}</span>
      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</span>
    </div>
  );
}

function StatItem({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 p-4">
      {icon}
      <span className="text-xl font-bold text-islamic-dark">{value}</span>
      <span className="text-xs text-gray-400 text-center leading-tight">{label}</span>
    </div>
  );
}
