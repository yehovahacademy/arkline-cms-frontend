import { useState } from 'react';
import { ArrowDown, ArrowUp, Trash2 } from 'lucide-react';
import { newTextSection } from '@/data/websiteContent';
import TextBlock from '@/components/website/TextBlock';
import { Block, Tool } from './Block';
import ConfirmDialog from './ConfirmDialog';
import { AddButton, StringList, TextInput } from './fields';
import SiteFrame from './SiteFrame';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * A page's sections in order, each a Block: click to edit, hover to move or
 * delete. Deleted built-in sections keep their content and can be added back;
 * "Text section" creates a new heading + paragraphs block.
 * @param ed - useSiteEditor()
 * @param {string} page - 'home' | 'about' | 'contact'
 * @param defs - { [type]: { label, keys, view(), form() } }
 * @param {string} [layout] - SiteFrame layout for text sections
 */
export default function SectionList({ ed, page, defs, layout }) {
  const sections = ed.get([page, 'sections']) ?? [];
  const liveSections = ed.get([page, 'sections'], ed.live) ?? [];
  const [pendingDelete, setPendingDelete] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const setSections = (list) => ed.set([page, 'sections'], list);
  const missing = Object.keys(defs).filter((type) => !sections.some((s) => s.type === type));

  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= sections.length) return;
    const list = [...sections];
    [list[i], list[j]] = [list[j], list[i]];
    setSections(list);
  };
  const add = (type) => {
    const section = type === 'text' ? newTextSection() : { id: type, type };
    setSections([...sections, section]);
    setMenuOpen(false);
    ed.setEditing(section.id);
  };
  const labelOf = (s) => (s.type === 'text' ? s.heading || 'Text section' : defs[s.type]?.label);

  return (
    <>
      {sections.length === 0 && <p className="empty-note">This page has no sections. Add one below.</p>}
      {sections.map((s, i) => {
        const tools = (
          <>
            <Tool label="Move section up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp strokeWidth={1.8} /></Tool>
            <Tool label="Move section down" disabled={i === sections.length - 1} onClick={() => move(i, 1)}><ArrowDown strokeWidth={1.8} /></Tool>
            <Tool label="Delete section" danger onClick={() => setPendingDelete(s)}><Trash2 strokeWidth={1.8} /></Tool>
          </>
        );
        if (s.type === 'text') {
          const before = liveSections.find((x) => x.id === s.id);
          const path = [page, 'sections', i];
          return (
            <Block
              key={s.id}
              label={labelOf(s)}
              badge={!before ? 'New' : same(before, s) ? null : 'Changed'}
              tools={tools}
              editing={ed.editing === s.id}
              onEdit={() => ed.setEditing(s.id)}
              onDone={() => ed.setEditing(null)}
              view={<SiteFrame layout={layout}><TextBlock section={s} /></SiteFrame>}
              form={
                <>
                  <TextInput label="Heading" hint="Leave empty for no heading." value={s.heading} onChange={(v) => ed.set([...path, 'heading'], v)} />
                  <StringList label="Paragraphs" kind="paragraph" items={s.paragraphs} onChange={(v) => ed.set([...path, 'paragraphs'], v)} />
                </>
              }
            />
          );
        }
        const def = defs[s.type];
        if (!def) return null;
        return (
          <Block
            key={s.id}
            {...ed.block(s.id, { label: def.label, paths: def.keys.map((k) => [page, k]), tools })}
            view={def.view()}
            form={def.form()}
          />
        );
      })}

      <div className="add-section">
        <AddButton label="Add section" onClick={() => setMenuOpen((o) => !o)} />
        {menuOpen && (
          <div className="add-section-menu" role="menu">
            {missing.map((type) => (
              <button key={type} type="button" role="menuitem" onClick={() => add(type)}>
                <strong>{defs[type].label}</strong>
                <span>Removed earlier · comes back with its content</span>
              </button>
            ))}
            <button type="button" role="menuitem" onClick={() => add('text')}>
              <strong>Text section</strong>
              <span>A new heading with paragraphs</span>
            </button>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        tone="danger"
        confirmLabel="Delete"
        title={pendingDelete ? `Delete “${labelOf(pendingDelete)}”?` : ''}
        description={
          pendingDelete?.type === 'text'
            ? 'It will be removed from the site when you publish. You can still undo before then with Discard.'
            : 'It will be removed from the site when you publish. Its content is kept, so you can add it back with “Add section”.'
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          setSections(sections.filter((x) => x.id !== pendingDelete.id));
          setPendingDelete(null);
          ed.setEditing(null);
          ed.showToast('Section deleted');
        }}
      />
    </>
  );
}
