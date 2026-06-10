import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({ isOpen, onConfirm, onCancel, title, message }) {
  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onCancel();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overlay-enter"
      onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div
        className="bg-brand-card border border-neutral-800 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden dialog-enter"
        role="alertdialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-0 flex items-start gap-4">
          <div className="bg-red-500/15 p-3 rounded-xl shrink-0 shadow-lg shadow-red-500/5">
            <AlertTriangle className="w-6 h-6 text-red-400" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-brand-white mb-1.5 tracking-tight">{title}</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">{message}</p>
          </div>
          <button
            onClick={onCancel}
            className="text-neutral-500 hover:text-white transition-all duration-200 p-1.5 rounded-lg hover:bg-white/10 hover:rotate-90 shrink-0 active:scale-90"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="px-6 py-5 flex gap-3 justify-end">
          <button
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl font-medium text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-600 transition-all duration-200 active:scale-95"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 shadow-md shadow-red-600/20 hover:shadow-lg hover:shadow-red-600/35 active:scale-95 hover:-translate-y-0.5"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
