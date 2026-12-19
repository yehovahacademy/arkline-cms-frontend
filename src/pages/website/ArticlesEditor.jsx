import Topbar from '@/components/layout/Topbar';
import { Block } from '@/components/cms/Block';
import SiteFrame from '@/components/cms/SiteFrame';
import { useSiteEditor } from '@/components/cms/useSiteEditor';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Trash2 } from 'lucide-react';
import { Badge, Tool } from '@/components/cms/Block';
import ConfirmDialog from '@/components/cms/ConfirmDialog';
import { AddButton, ImageField, TextArea, TextInput, Toggle } from '@/components/cms/fields';
import ArticleCard from '@/components/website/ArticleCard';

const same = (a, b) => JSON.stringify({ ...a, updatedAt: 0 }) === JSON.stringify({ ...b, updatedAt: 0 });

/**
 * The articles of the "Our Articles" carousel, as cards in the site's order.
 * Click a card to edit it in place; hover for move / hide / delete.
 */
export default function ArticlesEditor() {
  const ed = useSiteEditor();
  const articles = ed.draft.articles;
  const [pendingDelete, setPendingDelete] = useState(null);
  const setArticles = (list) => ed.set(['articles'], list);
  const update = (i, patch) => ed.set(['articles', i], { ...articles[i], ...patch, updatedAt: new Date().toISOString() });

  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= articles.length) return;
    const list = [...articles];
    [list[i], list[j]] = [list[j], list[i]];
    setArticles(list);
  };

  const badge = (a) => {
    const before = ed.live.articles.find((x) => x.id === a.id);
    if (!before) return 'New';
    return same(before, a) ? null : 'Changed';
  };

  return (
    <>
      <Topbar crumb="Arkline Website" title="Articles" />
      <p className="page-hint">
        Shown in the “Our Articles” carousel on the Home page, in this order. Click an article to edit it; hover it to move, hide or delete it.
      </p>
      <article className="page-card">
        <AddButton
          label="Add article"
          onClick={() => {
            const id = ed.addArticle({ title: 'New article', category: 'Market Commentary', excerpt: '', image: '', href: '', accent: '#1a4d8f', published: true });
            ed.setEditing(id);
          }}
        />
        {articles.length === 0 && <p className="empty-note">No articles yet. The carousel is hidden on the site until you add one.</p>}
        <div className="article-grid">
          {articles.map((a, i) => (
            <Block
              key={a.id}
              label={a.title || 'Untitled article'}
              className={`block-tight ${a.published ? '' : 'is-hidden'}`}
              badge={badge(a)}
              editing={ed.editing === a.id}
              onEdit={() => ed.setEditing(a.id)}
              onDone={() => ed.setEditing(null)}
              tools={
                <>
                  <Tool label="Move earlier" disabled={i === 0} onClick={() => move(i, -1)}><ArrowLeft strokeWidth={1.8} /></Tool>
                  <Tool label="Move later" disabled={i === articles.length - 1} onClick={() => move(i, 1)}><ArrowRight strokeWidth={1.8} /></Tool>
                  <Tool label={a.published ? 'Hide on the site' : 'Show on the site'} onClick={() => update(i, { published: !a.published })}>
                    {a.published ? <EyeOff strokeWidth={1.8} /> : <Eye strokeWidth={1.8} />}
                  </Tool>
                  <Tool label="Delete article" danger onClick={() => setPendingDelete(i)}><Trash2 strokeWidth={1.8} /></Tool>
                </>
              }
              view={
                <div className="article-tile">
                  {!a.published && <span className="hidden-tag"><Badge tone="muted"><EyeOff size={12} strokeWidth={2} /> Hidden</Badge></span>}
                  <div className="site site-frame"><ArticleCard article={a} /></div>
                </div>
              }
              form={
                <div className="article-form">
                  <div className="article-form-fields">
                    <div className="f-grid2">
                      <TextInput label="Title" value={a.title} onChange={(v) => update(i, { title: v })} />
                      <TextInput label="Category" hint="On the picture." value={a.category ?? ''} placeholder="Market Commentary" onChange={(v) => update(i, { category: v })} />
                    </div>
                    <TextArea label="Summary" hint={`${a.excerpt.length} characters · one or two sentences`} rows={3} value={a.excerpt} onChange={(v) => update(i, { excerpt: v })} />
                    <ImageField label="Cover image" value={a.image} onChange={(v) => update(i, { image: v })} />
                    <div className="f-grid2">
                      <TextInput label="“Read more” link" placeholder="https://… where the article is" value={a.href === '#' ? '' : a.href} onChange={(v) => update(i, { href: v })} />
                      <label className="f-field">
                        <span className="f-label">Accent colour</span>
                        <input type="color" className="f-color" value={a.accent} onChange={(e) => update(i, { accent: e.target.value })} />
                      </label>
                    </div>
                    <Toggle label="Show on the site" checked={a.published} onChange={(v) => update(i, { published: v })} />
                  </div>
                  <div className="article-form-preview">
                    <span className="f-label">Preview</span>
                    <div className="site site-frame"><ArticleCard article={a} /></div>
                  </div>
                </div>
              }
            />
          ))}
        </div>
      </article>

      <ConfirmDialog
        open={pendingDelete !== null}
        tone="danger"
        confirmLabel="Delete"
        title={pendingDelete !== null ? `Delete “${articles[pendingDelete]?.title || 'Untitled article'}”?` : ''}
        description="It will be removed from the site when you publish. You can still undo before then with Discard."
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          setArticles(articles.filter((_, k) => k !== pendingDelete));
          setPendingDelete(null);
          ed.setEditing(null);
          ed.showToast('Article deleted');
        }}
      />
    </>
  );
}
