import React, { useState, useEffect, useCallback } from 'react';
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
  Plus,
  X,
  ListOrdered,
  Pencil,
} from 'lucide-react';
import {
  getStats,
  clearAllData,
  setLanguage,
  getThikrList,
  addThikr,
  deleteThikr,
} from '../services/db-storage';
import type { Thikr } from '../data/thikr-list';
import IslamicHeader from '../components/IslamicHeader';
import Toast from '../components/Toast';

// ─── Add Thikr Modal ─────────────────────────────────────────────────────────

interface AddThikrModalProps {
  isRtl: boolean;
  onClose: () => void;
  onAdded: (t: Thikr) => void;
}

function AddThikrModal({ isRtl, onClose, onAdded }: AddThikrModalProps) {
  const { t } = useTranslation();
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [translation, setTranslation] = useState('');
  const [targetCount, setTargetCount] = useState('');
  const [errors, setErrors] = useState<{ nameAr?: string; targetCount?: string }>({});
  const [saving, setSaving] = useState(false);

  const validate = () => {
    const e: typeof errors = {};
    if (!nameAr.trim()) e.nameAr = t('athkar.error_name_required');
    if (targetCount && (isNaN(Number(targetCount)) || Number(targetCount) <= 0)) {
      e.targetCount = t('athkar.error_target');
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const added = await addThikr({
        nameAr: nameAr.trim(),
        nameEn: nameEn.trim(),
        transliterationEn: translation.trim() || undefined,
        targetCount: targetCount ? Number(targetCount) : undefined,
      });
      onAdded(added);
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 flex items-end justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 120, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
        className="bg-white rounded-3xl w-full max-w-sm overflow-hidden"
        onClick={e => e.stopPropagation()}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}
        >
          <div className="flex items-center gap-2">
            <Pencil size={18} className="text-islamic-gold-light" />
            <h3 className="font-bold text-white text-base">{t('athkar.add')}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center btn-press-sm"
          >
            <X size={16} className="text-white" />
          </button>
        </div>

        {/* Form */}
        <div className="px-5 py-4 space-y-4">
          {/* Arabic Name */}
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">
              {t('athkar.name_ar')} *
            </label>
            <input
              type="text"
              value={nameAr}
              onChange={e => { setNameAr(e.target.value); setErrors(p => ({ ...p, nameAr: undefined })); }}
              placeholder="سبحان الله..."
              dir="rtl"
              className="w-full px-4 py-3 rounded-xl border-2 border-islamic-border
                         font-arabic text-right text-islamic-dark bg-islamic-cream/50
                         focus:outline-none focus:border-islamic-green transition-colors text-base"
            />
            {errors.nameAr && (
              <p className="text-red-500 text-xs mt-1">{errors.nameAr}</p>
            )}
          </div>

          {/* English Name */}
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">
              {t('athkar.name_en')}
            </label>
            <input
              type="text"
              value={nameEn}
              onChange={e => setNameEn(e.target.value)}
              placeholder="SubhanAllah..."
              dir="ltr"
              className="w-full px-4 py-3 rounded-xl border-2 border-islamic-border
                         text-islamic-dark bg-islamic-cream/50
                         focus:outline-none focus:border-islamic-green transition-colors"
            />
          </div>

          {/* Translation */}
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">
              {t('athkar.translation')}
            </label>
            <input
              type="text"
              value={translation}
              onChange={e => setTranslation(e.target.value)}
              placeholder={isRtl ? 'الترجمة...' : 'Translation...'}
              className="w-full px-4 py-3 rounded-xl border-2 border-islamic-border
                         text-islamic-dark bg-islamic-cream/50
                         focus:outline-none focus:border-islamic-green transition-colors"
            />
          </div>

          {/* Target Count */}
          <div>
            <label className="text-xs font-semibold text-gray-500 mb-1 block">
              {t('athkar.target')}
            </label>
            <input
              type="number"
              inputMode="numeric"
              value={targetCount}
              onChange={e => { setTargetCount(e.target.value); setErrors(p => ({ ...p, targetCount: undefined })); }}
              placeholder="33"
              min="1"
              className="w-full px-4 py-3 rounded-xl border-2 border-islamic-border
                         text-islamic-dark bg-islamic-cream/50
                         focus:outline-none focus:border-islamic-green transition-colors"
            />
            {errors.targetCount && (
              <p className="text-red-500 text-xs mt-1">{errors.targetCount}</p>
            )}
          </div>
        </div>

        {/* Footer buttons */}
        <div className="px-5 pb-5 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-500 font-semibold btn-press"
          >
            {t('history.confirm_no')}
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex-1 py-3 rounded-2xl font-bold text-white btn-press"
            style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}
          >
            {saving ? '...' : t('athkar.save_btn')}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Settings Page ────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [stats, setStats] = useState({ totalCount: 0, totalSessions: 0, streak: 0, bestStreak: 0 });
  const [thikrList, setThikrList] = useState<Thikr[]>([]);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const [s, list] = await Promise.all([getStats(), getThikrList()]);
    setStats(s);
    setThikrList(list);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLanguageChange = async (lang: string) => {
    await setLanguage(lang);
    await i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  };

  const handleClearData = async () => {
    await clearAllData();
    setShowClearConfirm(false);
    setToastMsg(isRtl ? 'تم مسح البيانات' : 'Data cleared');
    setToastVisible(true);
    await loadData();
  };

  const handleDeleteThikr = async (id: string) => {
    if (thikrList.length <= 1) {
      setToastMsg(t('athkar.cannot_delete_last'));
      setToastVisible(true);
      return;
    }
    setDeletingId(id);
    try {
      await deleteThikr(id);
      setThikrList(prev => prev.filter(t => t.id !== id));
      setToastMsg(t('athkar.delete_success'));
      setToastVisible(true);
    } catch {
      setToastMsg(t('athkar.cannot_delete_last'));
      setToastVisible(true);
    } finally {
      setDeletingId(null);
    }
  };

  const handleThikrAdded = (newThikr: Thikr) => {
    setThikrList(prev => [...prev, newThikr]);
    setShowAddModal(false);
    setToastMsg(t('athkar.add_success'));
    setToastVisible(true);
  };

  const Arrow = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      <Toast message={toastMsg} visible={toastVisible} onHide={() => setToastVisible(false)} />
      <IslamicHeader title={t('settings.title')} compact />

      <div
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4 w-full"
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

        {/* Manage Athkar Section */}
        <section>
          <SectionTitle icon={<ListOrdered size={16} />} label={t('athkar.manage')} />
          <div className="islamic-card overflow-hidden">
            {/* Add button */}
            <button
              onClick={() => setShowAddModal(true)}
              className="w-full flex items-center gap-3 px-4 py-3 border-b border-islamic-border/50 btn-press-sm"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}
              >
                <Plus size={16} className="text-white" />
              </div>
              <span className="font-semibold text-islamic-green text-sm">{t('athkar.add')}</span>
            </button>

            {/* Thikr list items */}
            <AnimatePresence initial={false}>
              {thikrList.map((thikr, index) => (
                <motion.div
                  key={thikr.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex items-center gap-3 px-4 py-3 ${
                    index < thikrList.length - 1 ? 'border-b border-islamic-border/50' : ''
                  }`}
                >
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-arabic font-bold text-sm text-islamic-dark truncate" dir="rtl">
                      {thikr.nameAr}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      {!isRtl && thikr.nameEn && (
                        <span className="text-xs text-gray-400 truncate">{thikr.nameEn}</span>
                      )}
                      {thikr.targetCount && (
                        <span className="text-xs bg-islamic-green/10 text-islamic-green px-2 py-0.5 rounded-full font-semibold">
                          ×{thikr.targetCount}
                        </span>
                      )}
                      {!thikr.isDefault && (
                        <span className="text-xs bg-islamic-gold/10 text-islamic-gold px-2 py-0.5 rounded-full font-semibold">
                          {isRtl ? 'مخصص' : 'Custom'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={() => handleDeleteThikr(thikr.id)}
                    disabled={thikrList.length <= 1 || deletingId === thikr.id}
                    className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center btn-press-sm transition-colors ${
                      thikrList.length <= 1
                        ? 'bg-gray-100 opacity-30'
                        : 'bg-red-50 text-red-400'
                    }`}
                  >
                    {deletingId === thikr.id ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-red-300 border-t-transparent rounded-full"
                      />
                    ) : (
                      <Trash2 size={14} />
                    )}
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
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

      {/* Add Thikr Modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddThikrModal
            isRtl={isRtl}
            onClose={() => setShowAddModal(false)}
            onAdded={handleThikrAdded}
          />
        )}
      </AnimatePresence>

      {/* Clear Data Confirm Dialog */}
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

// ─── Sub-components ───────────────────────────────────────────────────────────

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
