import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle } from 'lucide-react';

export type ConfirmModalVariant = 'danger' | 'default';

export interface ConfirmModalProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ConfirmModalVariant;
  onConfirm: () => void;
  onCancel: () => void;
}

// Reusable dark-glass confirmation/notification dialog matching the admin
// panel's design (see the login screen in AdminPanel.tsx). Used in place of
// window.confirm()/window.alert() everywhere in the admin. When cancelLabel
// is omitted, only the primary button is shown (acknowledgement / alert
// mode); otherwise it renders as a two-button Cancel/Confirm dialog.
export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  description,
  confirmLabel = 'Sil',
  cancelLabel,
  variant = 'danger',
  onConfirm,
  onCancel,
}) => {
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    confirmButtonRef.current?.focus();

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onCancel();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
            aria-describedby={description ? 'confirm-modal-description' : undefined}
            className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/20 max-w-sm w-full relative shadow-[0_0_60px_rgba(0,240,255,0.2)]"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00f0ff] to-[#a855f7] p-0.5 mx-auto mb-4 shadow-[0_0_25px_rgba(0,240,255,0.4)]">
              <div className="w-full h-full rounded-[14px] bg-[#090a10] flex items-center justify-center">
                <AlertTriangle className="w-7 h-7 text-[#00f0ff]" />
              </div>
            </div>

            <h3 id="confirm-modal-title" className="text-lg font-black text-white uppercase text-center tracking-wide">
              {title}
            </h3>
            {description && (
              <p id="confirm-modal-description" className="text-xs text-gray-400 text-center mt-2">
                {description}
              </p>
            )}

            <div className="mt-6 flex gap-3">
              {cancelLabel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  {cancelLabel}
                </button>
              )}
              <button
                ref={confirmButtonRef}
                type="button"
                onClick={onConfirm}
                className={`flex-1 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-colors ${
                  variant === 'danger'
                    ? 'bg-red-500/90 hover:bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]'
                    : 'bg-[#00f0ff] hover:bg-[#33f3ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                }`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
