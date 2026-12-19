import { useEffect, useId, useRef } from 'react';

/**
 * Modal confirmation (native <dialog>: focus stays inside, Escape cancels).
 * tone: 'primary' | 'danger'
 */
export default function ConfirmDialog({ open, title, description, confirmLabel = 'Confirm', tone = 'primary', confirmDisabled = false, onConfirm, onCancel, children }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="cms-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
    >
      <h2 id={titleId}>{title}</h2>
      {description && <p className="cms-dialog-text">{description}</p>}
      {children}
      <div className="cms-dialog-actions">
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        <button type="button" className={`btn btn-${tone}`} disabled={confirmDisabled} onClick={onConfirm}>{confirmLabel}</button>
      </div>
    </dialog>
  );
}
