import Topbar from '@/components/layout/Topbar';
import { Block } from '@/components/cms/Block';
import SiteFrame from '@/components/cms/SiteFrame';
import { useSiteEditor } from '@/components/cms/useSiteEditor';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Trash2 } from 'lucide-react';
import { Tool } from '@/components/cms/Block';
import ConfirmDialog from '@/components/cms/ConfirmDialog';
import { AddButton, ItemList, TextInput } from '@/components/cms/fields';
import { noNav } from '@/components/website/SitePreview';
import { reorder, side, startDrag } from '@/components/cms/dnd';

/**
 * The site's footer: logo, name and text, then link columns (add, move, delete).
 * Drag a column to reorder the columns; drag a link to reorder it or move it to another column.
 */
export default function FooterEditor() {
  const ed = useSiteEditor();
  const footer = ed.draft.footer;
  const [pendingDelete, setPendingDelete] = useState(null);
  const columns = footer.columns;
  const setColumns = (list) => ed.set(['footer', 'columns'], list);
  const liveColumns = ed.live.footer.columns;

  // What is being dragged: { type: 'col', col } or { type: 'link', col, link }; and where it would drop.
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(null);
  const endDrag = () => { setDrag(null); setOver(null); };
  const hover = (next) => { if (JSON.stringify(next) !== JSON.stringify(over)) setOver(next); };

  /** Moves a link to column `toCol`, before index `toLink`. */
  const moveLink = (fromCol, fromLink, toCol, toLink) => {
    if (fromCol === toCol) {
      const links = reorder(columns[fromCol].links, fromLink, toLink);
      if (links !== columns[fromCol].links) setColumns(columns.map((c, k) => (k === fromCol ? { ...c, links } : c)));
      return;
    }
    const link = columns[fromCol].links[fromLink];
    setColumns(columns.map((c, k) => {
      if (k === fromCol) return { ...c, links: c.links.filter((_, n) => n !== fromLink) };
      if (k === toCol) { const links = [...c.links]; links.splice(toLink, 0, link); return { ...c, links }; }
      return c;
    }));
    ed.showToast(`Moved “${link.label}” to ${columns[toCol].heading || 'another column'}`);
  };

  const colDrop = (i) => ({
    onDragOver: (e) => {
      if (!drag) return;
      e.preventDefault();
      if (drag.type === 'col') hover({ col: i, side: side(e, 'x') });
      else hover({ col: i, into: true });
    },
    onDragLeave: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(null); },
    onDrop: (e) => {
      if (!drag) return;
      e.preventDefault();
      if (drag.type === 'col') setColumns(reorder(columns, drag.col, side(e, 'x') === 'before' ? i : i + 1));
      else moveLink(drag.col, drag.link, i, columns[i].links.length);
      endDrag();
    },
  });

  const linkDrag = (i, k) => ({
    draggable: true,
    onDragStart: (e) => { e.stopPropagation(); startDrag(e); setDrag({ type: 'link', col: i, link: k }); },
    onDragEnd: endDrag,
    onDragOver: (e) => {
      if (drag?.type !== 'link') return;
      e.preventDefault();
      e.stopPropagation();
      hover({ col: i, link: k, side: side(e) });
    },
    onDrop: (e) => {
      if (drag?.type !== 'link') return;
      e.preventDefault();
      e.stopPropagation();
      moveLink(drag.col, drag.link, i, side(e) === 'before' ? k : k + 1);
      endDrag();
    },
    className: [
      drag?.type === 'link' && drag.col === i && drag.link === k ? 'is-dragging' : '',
      over && over.link === k && over.col === i && drag?.type === 'link' ? 'drop-' + over.side : '',
    ].join(' '),
  });

  const moveColumn = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= columns.length) return;
    const list = [...columns];
    [list[i], list[j]] = [list[j], list[i]];
    setColumns(list);
  };

  return (
    <>
      <Topbar crumb="Arkline Website" title="Footer" />
      <p className="page-hint">Shown at the bottom of every page. Click the brand or a column to edit it. Drag a column to reorder the columns, or drag a link to reorder it or move it to another column.</p>
      <article className="page-card">
        <div className="site site-frame">
          <footer className="site-footer cms-footer-board" style={{ gridTemplateColumns: `42% repeat(${Math.max(columns.length, 1)}, 1fr)` }}>
            <Block
              {...ed.block('brand', { label: 'Logo, name and text', paths: [['footer', 'logo'], ['footer', 'brandName'], ['footer', 'tagline']] })}
              className="block-tight"
              view={
                <div className="site-footer-brand">
                  <div className="site-brand">
                    <img src={footer.logo} alt="" className="site-logo-md" />
                    <span>{footer.brandName}</span>
                  </div>
                  <p>{footer.tagline}</p>
                </div>
              }
              form={
                <>
                  {ed.image('Logo', ['footer', 'logo'])}
                  {ed.text('Name', ['footer', 'brandName'])}
                  {ed.area('Text under it', ['footer', 'tagline'], { rows: 2 })}
                </>
              }
            />
            {columns.map((col, i) => {
              const before = liveColumns[i];
              const id = 'col-' + i;
              const isEditing = ed.editing === id;
              const colClass = [
                'drag-col',
                drag?.type === 'col' && drag.col === i ? 'is-dragging' : '',
                over?.col === i && drag?.type === 'col' ? 'drop-' + over.side : '',
                over?.col === i && over.into ? 'drop-into' : '',
              ].join(' ');
              return (
                <div
                  key={i}
                  className={colClass}
                  draggable={!isEditing}
                  onDragStart={(e) => { startDrag(e); setDrag({ type: 'col', col: i }); }}
                  onDragEnd={endDrag}
                  {...(isEditing ? {} : colDrop(i))}
                >
                <Block
                  label={col.heading || 'Column'}
                  className="block-tight"
                  badge={!before ? 'New' : JSON.stringify(before) === JSON.stringify(col) ? null : 'Changed'}
                  editing={isEditing}
                  onEdit={() => ed.setEditing(id)}
                  onDone={() => ed.setEditing(null)}
                  tools={
                    <>
                      <Tool label="Move column left" disabled={i === 0} onClick={() => moveColumn(i, -1)}><ArrowLeft strokeWidth={1.8} /></Tool>
                      <Tool label="Move column right" disabled={i === columns.length - 1} onClick={() => moveColumn(i, 1)}><ArrowRight strokeWidth={1.8} /></Tool>
                      <Tool label="Delete column" danger onClick={() => setPendingDelete(i)}><Trash2 strokeWidth={1.8} /></Tool>
                    </>
                  }
                  view={
                    <div className="site-footer-col">
                      <h4>{col.heading}</h4>
                      {col.links.map((l, k) => <a key={k} href={l.href} onClick={noNav} {...linkDrag(i, k)}>{l.label}</a>)}
                      {col.links.length === 0 && <span className="drag-empty">Drop links here</span>}
                    </div>
                  }
                  form={
                    <>
                      <TextInput label="Column title" value={col.heading} onChange={(v) => ed.set(['footer', 'columns', i, 'heading'], v)} />
                      <ItemList
                        label="Links"
                        kind="link"
                        fields={[{ key: 'label', label: 'Text' }, { key: 'href', label: 'Link' }]}
                        newItem={{ label: 'New link', href: '#' }}
                        items={col.links}
                        onChange={(v) => ed.set(['footer', 'columns', i, 'links'], v)}
                      />
                    </>
                  }
                />
                </div>
              );
            })}
          </footer>
        </div>
        <AddButton
          label="Add column"
          onClick={() => {
            setColumns([...columns, { heading: 'NEW COLUMN', links: [{ label: 'New link', href: '#' }] }]);
            ed.setEditing('col-' + columns.length);
          }}
        />
      </article>

      <ConfirmDialog
        open={pendingDelete !== null}
        tone="danger"
        confirmLabel="Delete"
        title={pendingDelete !== null ? `Delete the “${columns[pendingDelete]?.heading}” column?` : ''}
        description="It will be removed from the site when you publish. You can still undo before then with Discard."
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          setColumns(columns.filter((_, k) => k !== pendingDelete));
          setPendingDelete(null);
          ed.setEditing(null);
          ed.showToast('Column deleted');
        }}
      />
    </>
  );
}
