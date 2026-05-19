import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  visible: boolean;
  onHide: () => void;
  type?: 'success' | 'info' | 'warning';
}

export default function Toast({ message, visible, onHide, type = 'success' }: ToastProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onHide, 2500);
      return () => clearTimeout(timer);
    }
  }, [visible, onHide]);

  const colors = {
    success: 'bg-islamic-green text-white',
    info: 'bg-islamic-teal text-white',
    warning: 'bg-amber-600 text-white',
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className={`fixed top-4 left-4 right-4 z-50 flex items-center gap-3
            rounded-2xl px-4 py-3 shadow-lg ${colors[type]}`}
          style={{ maxWidth: 380, margin: '0 auto' }}
          onClick={onHide}
        >
          <CheckCircle size={20} className="flex-shrink-0" />
          <span className="flex-1 text-sm font-semibold">{message}</span>
          <X size={16} className="flex-shrink-0 opacity-70" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
