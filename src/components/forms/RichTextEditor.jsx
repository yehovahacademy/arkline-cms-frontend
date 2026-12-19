import { useEffect, useRef } from 'react';

const commands = [
  { cmd: 'bold', label: 'B' },
  { cmd: 'italic', label: 'I' },
  { cmd: 'underline', label: 'U' },
  { cmd: 'insertUnorderedList', label: '• List' },
  { cmd: 'insertOrderedList', label: '1. List' },
];

/**
 * Minimal contentEditable rich text editor.
 * Swap for TipTap / Quill / Lexical when richer editing is needed.
 */
export default function RichTextEditor({ value = '', onChange, placeholder = 'Start writing…' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) ref.current.innerHTML = value;
  }, [value]);

  const exec = (cmd) => {
    document.execCommand(cmd, false);
    ref.current?.focus();
    onChange?.(ref.current?.innerHTML ?? '');
  };

  return (
    <div className="rte">
      <div className="rte-toolbar">
        {commands.map(({ cmd, label }) => (
          <button key={cmd} type="button" className="btn btn-secondary btn-sm" onMouseDown={(e) => e.preventDefault()} onClick={() => exec(cmd)}>
            {label}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        className="rte-content"
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={(e) => onChange?.(e.currentTarget.innerHTML)}
      />
    </div>
  );
}
