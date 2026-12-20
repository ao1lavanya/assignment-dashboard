import { useEffect } from 'react';

// Reusable accessible dialog: closes on Escape
export default function ConfirmModal({ title, message, confirmText = 'Confirm', danger, onConfirm, onCancel }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="dlg-title" className="card fade-in w-full max-w-sm">
        <h2 id="dlg-title" className="mb-2 text-lg font-semibold">{title}</h2>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">{message}</p>
        <div className="flex justify-end gap-2">
          <button className="btn-ghost" onClick={onCancel}>Cancel</button>
          <button autoFocus className={danger ? 'btn-danger' : 'btn-primary'} onClick={onConfirm}>{confirmText}</button>
        </div>
      </div>
    </div>
  );
}
