import { useEffect, useRef, type ReactNode } from 'react';

export function Dialog({ children, title, onClose }: {
  children: ReactNode;
  title: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} role="dialog" aria-label={title} onCancel={onClose}
      onClick={event => { if (event.target === ref.current) onClose(); }}
      className="dialog-panel">
      <div className="flex min-h-0 flex-col overflow-y-auto overscroll-contain p-4 sm:p-6">
        {children}
      </div>
    </dialog>
  );
}
