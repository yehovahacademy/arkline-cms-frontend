import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useWebsiteContent } from '@/context/WebsiteContentContext';
import { useToast } from '@/context/ToastContext';
import { Tool } from './Block';
import { ImageField, ItemList, StringList, TextArea, TextInput } from './fields';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Editing helpers for a page (like useSiteDoc in the Allvest CMS): which
 * block is open, "Changed" badges against the live copy, Restore, and form
 * fields wired to the draft by path, e.g. text('Heading', ['home', 'hero', 'title']).
 */
export function useSiteEditor() {
  const site = useWebsiteContent();
  const { draft, live, set, restore } = site;
  const showToast = useToast();
  const [editing, setEditing] = useState(null);

  const get = (path, root = draft) => path.reduce((node, key) => node?.[key], root);
  const changed = (paths) => (paths.some((p) => !same(get(p), get(p, live))) ? 'Changed' : null);

  const restoreTool = (paths, label) =>
    changed(paths) && (
      <Tool
        label={'Restore the live ' + label.toLowerCase()}
        onClick={() => {
          paths.forEach(restore);
          setEditing(null);
          showToast('Restored the live ' + label.toLowerCase());
        }}
      >
        <RotateCcw strokeWidth={1.8} />
      </Tool>
    );

  /** Props for <Block> editing the parts at `paths`. */
  const block = (id, { label, paths, tools }) => ({
    label,
    badge: changed(paths),
    tools: (
      <>
        {restoreTool(paths, label)}
        {tools}
      </>
    ),
    editing: editing === id,
    onEdit: () => setEditing(id),
    onDone: () => setEditing(null),
  });

  const text = (label, path, opts = {}) => <TextInput label={label} hint={opts.hint} placeholder={opts.placeholder} value={get(path)} onChange={(v) => set(path, v)} />;
  const area = (label, path, opts = {}) => <TextArea label={label} hint={opts.hint} rows={opts.rows} value={get(path)} onChange={(v) => set(path, v)} />;
  const image = (label, path, opts = {}) => <ImageField label={label} hint={opts.hint} value={get(path) ?? ''} onChange={(v) => set(path, v)} />;
  const strings = (label, path, kind, opts = {}) => <StringList label={label} hint={opts.hint} kind={kind} multiline={opts.multiline ?? true} items={get(path) ?? []} onChange={(v) => set(path, v)} />;
  const items = (label, path, { fields, newItem, kind, hint }) => <ItemList label={label} hint={hint} fields={fields} newItem={newItem} kind={kind} items={get(path) ?? []} onChange={(v) => set(path, v)} />;

  return { ...site, showToast, get, editing, setEditing, changed, block, text, area, image, strings, items };
}
