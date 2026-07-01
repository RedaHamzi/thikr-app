import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Clock, Trophy, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', icon: Home, labelKey: 'nav.home' },
  { path: '/history', icon: Clock, labelKey: 'nav.history' },
  { path: '/badges', icon: Trophy, labelKey: 'nav.badges' },
  { path: '/settings', icon: Settings, labelKey: 'nav.settings' },
];

export default function BottomNav() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const isRtl = i18n.language === 'ar';

  return (
    <nav
      className="flex-shrink-0 bg-white border-t border-islamic-border safe-bottom"
      dir={isRtl ? 'rtl' : 'ltr'}
      style={{ boxShadow: '0 -4px 20px rgba(27, 94, 32, 0.08)' }}
    >
      <div className="flex items-center justify-around px-2 py-1">
        {navItems.map(item => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="flex-1 flex flex-col items-center btn-press-sm"
            >
              <div
                className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl w-full
                  ${isActive ? 'text-islamic-green' : 'text-gray-400'}`}
              >
                <div className="relative flex items-center justify-center">
                  <Icon
                    size={22}
                    className={`transition-colors duration-200 ${
                      isActive ? 'text-islamic-green' : 'text-gray-400'
                    }`}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 mx-auto w-1 h-1 rounded-full bg-islamic-green"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </div>
                <span
                  className={`text-xs font-medium transition-colors duration-200 ${
                    isActive ? 'text-islamic-green' : 'text-gray-400'
                  }`}
                >
                  {t(item.labelKey)}
                </span>
              </div>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
