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

/** The site's footer: logo, name and text, then link columns (add, move, delete). */
export default function FooterEditor() {
  const ed = useSiteEditor();
  const footer = ed.draft.footer;
  const [pendingDelete, setPendingDelete] = useState(null);
  const columns = footer.columns;
  const setColumns = (list) => ed.set(['footer', 'columns'], list);
  const liveColumns = ed.live.footer.columns;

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
      <p className="page-hint">Shown at the bottom of every page. Click the brand or a column to edit it; hover a column to move or delete it.</p>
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
              return (
                <Block
                  key={i}
                  label={col.heading || 'Column'}
                  className="block-tight"
                  badge={!before ? 'New' : JSON.stringify(before) === JSON.stringify(col) ? null : 'Changed'}
                  editing={ed.editing === id}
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
                      {col.links.map((l, k) => <a key={k} href={l.href} onClick={noNav}>{l.label}</a>)}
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
