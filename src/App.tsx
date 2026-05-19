import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import BottomNav from './components/BottomNav';
import HomePage from './pages/HomePage';
import HistoryPage from './pages/HistoryPage';
import BadgesPage from './pages/BadgesPage';
import SettingsPage from './pages/SettingsPage';

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="flex-1 overflow-hidden flex flex-col"
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <HomePage />
            </PageWrapper>
          }
        />
        <Route
          path="/history"
          element={
            <PageWrapper>
              <HistoryPage />
            </PageWrapper>
          }
        />
        <Route
          path="/badges"
          element={
            <PageWrapper>
              <BadgesPage />
            </PageWrapper>
          }
        />
        <Route
          path="/settings"
          element={
            <PageWrapper>
              <SettingsPage />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function AppContent() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const lang = i18n.language;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  return (
    <BrowserRouter>
      <div
        className="h-full flex flex-col"
        style={{
          maxWidth: 480,
          margin: '0 auto',
          background: 'var(--islamic-cream)',
          boxShadow: '0 0 40px rgba(0,0,0,0.1)',
        }}
      >
        <AppRoutes />
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

function LoadingScreen() {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-islamic-cream">
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-4"
        style={{ background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' }}
      >
        📿
      </div>
      <p className="font-arabic text-islamic-dark text-xl font-bold" dir="rtl">
        عداد الأذكار
      </p>
      <div className="mt-4 flex gap-1">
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

export default function App() {
  return <AppContent />;
}
