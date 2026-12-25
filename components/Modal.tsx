'use client';

import { useEffect, type ReactNode } from 'react';

export default function Modal({
  open,
  onClose,
  labelledBy,
  wide,
  children,
}: {
  open: boolean;
  onClose?: () => void;
  labelledBy: string;
  wide?: boolean;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-[rgba(4,2,10,.74)] p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative my-auto w-full ${
          wide ? 'max-w-[620px]' : 'max-w-[440px]'
        } rounded-panel border border-[rgba(180,160,255,.22)] bg-panel p-6 shadow-[0_40px_120px_-30px_rgba(0,0,0,.95)]`}
      >
        {children}
      </div>
    </div>
  );
}
