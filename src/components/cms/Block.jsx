import { Pencil } from 'lucide-react';

/** A small round icon button (hover tools of a block). */
export function Tool({ label, onClick, disabled, danger, children }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={`tool ${danger ? 'tool-danger' : ''}`}
    >
      {children}
    </button>
  );
}

export const Badge = ({ children, tone = 'warn' }) => <span className={`cms-badge cms-badge-${tone}`}>{children}</span>;

/**
 * One part of a page: shown as on the site, with a dashed outline and tools
 * on hover; click it to edit it in place, then Done.
 */
export function Block({ label, editing, onEdit, onDone, badge, tools, view, form, className = '' }) {
  if (editing)
    return (
      <div className={`block-editing ${className}`}>
        <div className="block-editing-head">
          <Pencil size={16} strokeWidth={1.8} />
          <span>{label}</span>
          {badge && <Badge>{badge}</Badge>}
        </div>
        <div className="block-editing-body">{form}</div>
        <div className="block-editing-foot">
          {tools}
          <span style={{ flex: 1 }} />
          <button type="button" className="btn btn-primary" onClick={onDone}>Done</button>
        </div>
      </div>
    );

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={'Edit ' + label}
      onClick={onEdit}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onEdit();
        }
      }}
      className={`block ${className}`}
    >
      {badge && <span className="block-badge"><Badge>{badge}</Badge></span>}
      <div className="block-tools">
        <Tool label={'Edit ' + label} onClick={onEdit}><Pencil strokeWidth={1.8} /></Tool>
        {tools}
      </div>
      {view}
    </div>
  );
}
