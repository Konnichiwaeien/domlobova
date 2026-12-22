'use client';

import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useDialog } from '../use-dialog';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const LegalModal = ({ isOpen, onClose, title, children }: LegalModalProps) => {
  const dialog = useDialog(isOpen, onClose);
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-99999 flex items-center justify-center p-4 md:p-8"
          ref={dialog} role="dialog" aria-modal="true" aria-label={title}
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 shrink-0">
              <h3 className="font-heading text-xl md:text-2xl font-black text-brand-brown pr-8 leading-tight">
                {title}
              </h3>
              <button type="button" aria-label="Закрыть"
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div
              data-lenis-prevent
              className="overflow-y-auto px-8 pb-8 text-sm md:text-base text-brand-brown leading-relaxed legal-content overscroll-contain"
            >
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
