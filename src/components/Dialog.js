'use client';
import { useEffect, useRef } from 'react';
import { IconClose } from './Icons';

// Native <dialog>: focus trap, Esc and backdrop close come from the platform.
export default function Dialog({ open, onClose, label, className = '', children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`dlg ${className}`}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="dlg-body">
        <button type="button" className="dlg-close" onClick={onClose} aria-label="Close"><IconClose /></button>
        {open ? children : null}
      </div>
    </dialog>
  );
}
