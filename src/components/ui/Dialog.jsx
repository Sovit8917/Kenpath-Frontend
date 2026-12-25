import { useId, useLayoutEffect, useRef } from 'react';

/** Native modal dialog: focus is trapped while open and returned to the opener on close. */
export default function Dialog({ title, onClose, busy = false, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    dialog.querySelector('[data-autofocus]')?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) onClose();
      }}
      // Browsers may force-close on a repeated Escape; keep React state in step.
      onClose={() => {
        if (!ref.current.open) onClose();
      }}
    >
      <h2 id={titleId}>{title}</h2>
      {children}
    </dialog>
  );
}
