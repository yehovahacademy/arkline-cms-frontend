import { useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2, GripVertical } from 'lucide-react';
import { reorder, side, startDrag } from './dnd';
import { Tool } from './Block';

const MAX_IMAGE_BYTES = 1.5 * 1024 * 1024;

export function Label({ children, hint }) {
  return (
    <span className="f-label">
      {children}
      {hint && <span className="f-hint">{hint}</span>}
    </span>
  );
}

export function TextInput({ label, hint, value, onChange, ...rest }) {
  return (
    <label className="f-field">
      <Label hint={hint}>{label}</Label>
      <input className="f-input" value={value ?? ''} onChange={(e) => onChange(e.target.value)} {...rest} />
    </label>
  );
}

export function TextArea({ label, hint, value, onChange, rows = 3 }) {
  return (
    <label className="f-field">
      <Label hint={hint}>{label}</Label>
      <textarea className="f-input" rows={rows} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export function Toggle({ label, checked, onChange }) {
  return (
    <label className="f-toggle">
      <button type="button" role="switch" aria-checked={checked} className={`switch ${checked ? 'on' : ''}`} onClick={() => onChange(!checked)}>
        <span />
      </button>
      {label}
    </label>
  );
}

/** An image: a path / URL, or an uploaded file kept in the draft (as data). */
export function ImageField({ label, hint, value = '', onChange }) {
  const fileRef = useRef(null);
  const [error, setError] = useState('');
  const uploaded = value.startsWith('data:');

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (!f.type.startsWith('image/')) return setError('Choose an image file.');
    if (f.size > MAX_IMAGE_BYTES) return setError('The image must be under 1.5 MB.');
    const reader = new FileReader();
    reader.onload = () => {
      setError('');
      onChange(reader.result);
    };
    reader.readAsDataURL(f);
  };

  return (
    <div className="f-field">
      <Label hint={hint}>{label}</Label>
      <div className="f-image">
        {value ? <img src={value} alt="" /> : <div className="f-image-empty">No image</div>}
        <div className="f-image-controls">
          <input className="f-input" value={uploaded ? 'Uploaded image' : value} disabled={uploaded} placeholder="/images/… or https://…" onChange={(e) => onChange(e.target.value)} />
          <div className="f-row">
            <button type="button" className="btn btn-sm" onClick={() => fileRef.current?.click()}>{value ? 'Replace' : 'Upload'}</button>
            {value && <button type="button" className="btn btn-sm btn-danger-text" onClick={() => onChange('')}>Remove</button>}
          </div>
        </div>
      </div>
      {error && <small className="f-error">{error}</small>}
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleFile} />
    </div>
  );
}

function move(list, i, dir) {
  const j = i + dir;
  if (j < 0 || j >= list.length) return list;
  const copy = [...list];
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

/** Drag a row by its handle to reorder a list. */
function useListDrag(items, onChange) {
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(null);
  const end = () => { setDrag(null); setOver(null); };
  return {
    row: (i) => ({
      className: 'f-list-row' + (drag === i ? ' is-dragging' : '') + (over?.i === i && drag !== null ? ' drop-' + over.side : ''),
      onDragOver: (e) => {
        if (drag === null) return;
        e.preventDefault();
        const s = side(e);
        if (over?.i !== i || over?.side !== s) setOver({ i, side: s });
      },
      onDrop: (e) => {
        if (drag === null) return;
        e.preventDefault();
        onChange(reorder(items, drag, side(e) === 'before' ? i : i + 1));
        end();
      },
    }),
    handle: (i) => (
      <span
        className="f-grip"
        draggable
        title="Drag to reorder"
        aria-hidden="true"
        onDragStart={(e) => { startDrag(e, e.currentTarget.parentElement); setDrag(i); }}
        onDragEnd={end}
      >
        <GripVertical size={15} strokeWidth={1.8} />
      </span>
    ),
  };
}

function RowTools({ index, length, onMove, onRemove, kind }) {
  return (
    <div className="row-tools">
      <Tool label="Move up" disabled={index === 0} onClick={() => onMove(-1)}><ArrowUp strokeWidth={1.8} /></Tool>
      <Tool label="Move down" disabled={index === length - 1} onClick={() => onMove(1)}><ArrowDown strokeWidth={1.8} /></Tool>
      <Tool label={'Delete ' + kind} danger onClick={onRemove}><Trash2 strokeWidth={1.8} /></Tool>
    </div>
  );
}

/** A list of texts (paragraphs, steps): edit, add, move, delete. */
export function StringList({ label, hint, items = [], onChange, kind = 'item', multiline = true }) {
  const update = (i, v) => onChange(items.map((t, k) => (k === i ? v : t)));
  const dnd = useListDrag(items, onChange);
  return (
    <div className="f-field">
      <Label hint={hint}>{label}</Label>
      <div className="f-list">
        {items.map((text, i) => (
          <div {...dnd.row(i)} key={i}>
            {items.length > 1 && dnd.handle(i)}
            {multiline ? (
              <textarea className="f-input" rows={3} value={text} onChange={(e) => update(i, e.target.value)} />
            ) : (
              <input className="f-input" value={text} onChange={(e) => update(i, e.target.value)} />
            )}
            <RowTools index={i} length={items.length} kind={kind} onMove={(d) => onChange(move(items, i, d))} onRemove={() => onChange(items.filter((_, k) => k !== i))} />
          </div>
        ))}
        <button type="button" className="f-add" onClick={() => onChange([...items, ''])}>
          <Plus size={15} strokeWidth={1.8} /> Add {kind}
        </button>
      </div>
    </div>
  );
}

/** A list of small records (stats, links): each row's fields side by side. */
export function ItemList({ label, hint, items = [], onChange, fields, newItem, kind = 'item' }) {
  const dnd = useListDrag(items, onChange);
  return (
    <div className="f-field">
      <Label hint={hint}>{label}</Label>
      <div className="f-list">
        {items.map((item, i) => (
          <div {...dnd.row(i)} key={i}>
            {items.length > 1 && dnd.handle(i)}
            <div className="f-item-fields" style={{ gridTemplateColumns: fields.map((f) => f.width ?? '1fr').join(' ') }}>
              {fields.map((f) => (
                <input
                  key={f.key}
                  className="f-input"
                  placeholder={f.label}
                  aria-label={f.label}
                  value={item[f.key] ?? ''}
                  onChange={(e) => onChange(items.map((it, k) => (k === i ? { ...it, [f.key]: e.target.value } : it)))}
                />
              ))}
            </div>
            <RowTools index={i} length={items.length} kind={kind} onMove={(d) => onChange(move(items, i, d))} onRemove={() => onChange(items.filter((_, k) => k !== i))} />
          </div>
        ))}
        <button type="button" className="f-add" onClick={() => onChange([...items, { ...newItem }])}>
          <Plus size={15} strokeWidth={1.8} /> Add {kind}
        </button>
      </div>
    </div>
  );
}

export function AddButton({ label, onClick }) {
  return (
    <button type="button" className="add-button" onClick={onClick}>
      <Plus size={16} strokeWidth={1.8} /> {label}
    </button>
  );
}
