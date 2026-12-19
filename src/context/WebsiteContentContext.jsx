import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CONTENT_VERSION, defaultWebsiteContent } from '@/data/websiteContent';
import { PAGE_PARTS, WEBSITE_PAGES } from '@/config/websitePages';

/*
 * The Arkline Website's content as two copies, like the Allvest CMS:
 * - draft: what the editors change (kept in this browser as you type);
 * - live: what was last published.
 * Publish copies draft -> live; Discard copies live -> draft.
 * There is no backend for it yet: swap load/persist for API calls when there is.
 */

const STORAGE_KEY = 'arkline_cms_v2';
const OLD_KEY = 'arkline_website_content_v1';
const WebsiteContentContext = createContext(null);

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const clone = (v) => JSON.parse(JSON.stringify(v));

/** Fill in fields added in newer versions (e.g. sections) from the defaults. */
function withDefaults(saved) {
  const merged = clone(defaultWebsiteContent);
  if (!saved) return merged;
  for (const [key, value] of Object.entries(saved)) {
    const def = defaultWebsiteContent[key];
    merged[key] = def && !Array.isArray(def) && typeof def === 'object' ? { ...def, ...value } : value;
  }
  return merged;
}

// Version 1 started with three articles cropped from a screenshot.
const V1_ACCENTS = ['#2f4b9a', '#3f8f5a', '#5a4b9a'];
// Version 2 used the live site's colour per article; version 3 uses the logo navy.
const OLD_ACCENTS = [...V1_ACCENTS, '#1a4d8f', '#2d7a3a', '#5a3d9e', '#c97d10', '#0d7a6e', '#c94030', '#0d2d5a'];
const LOGO_NAVY = '#1b3346';

/**
 * Brings a saved article list up to the live site's articles (version 2):
 * the three starting articles get the site's images, links, colours and
 * category (text edits are kept); the site's other articles are added in its
 * order; articles created in the panel stay first.
 */
function upgradeArticles(list = []) {
  const defaults = defaultWebsiteContent.articles;
  const known = new Set(defaults.map((a) => a.id));
  const saved = new Map(list.filter((a) => known.has(a.id)).map((a) => [a.id, a]));
  const created = list.filter((a) => !known.has(a.id));
  const site = defaults.map((d) => {
    const old = saved.get(d.id);
    if (!old) return d;
    return {
      ...d,
      ...old,
      image: !old.image || old.image.startsWith('/images/website/article-') ? d.image : old.image,
      href: !old.href || old.href === '#' ? d.href : old.href,
      accent: !old.accent || V1_ACCENTS.includes(old.accent) ? d.accent : old.accent,
      category: old.category ?? d.category,
      alt: old.alt ?? d.alt,
    };
  });
  return [...created, ...site];
}

function upgrade(content, version) {
  let articles = content.articles;
  if (version < 2) articles = upgradeArticles(articles);
  if (version < 3) articles = articles.map((a) => (OLD_ACCENTS.includes(a.accent) ? { ...a, accent: LOGO_NAVY } : a));
  return articles === content.articles ? content : { ...content, articles };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      const v = saved.version ?? 1;
      return {
        draft: upgrade(withDefaults(saved.draft), v),
        live: upgrade(withDefaults(saved.live), v),
        publishedAt: saved.publishedAt ?? null,
      };
    }
    // Content edited before drafts existed: keep it as an unpublished draft.
    const old = localStorage.getItem(OLD_KEY);
    if (old) return { draft: upgrade(withDefaults(JSON.parse(old)), 1), live: withDefaults(null), publishedAt: null };
  } catch {
    /* fall back to the site's content */
  }
  return { draft: withDefaults(null), live: withDefaults(null), publishedAt: null };
}

function setIn(obj, path, value) {
  if (!path.length) return value;
  const [key, ...rest] = path;
  const copy = Array.isArray(obj) ? [...obj] : { ...obj };
  copy[key] = setIn(obj?.[key], rest, value);
  return copy;
}
const getIn = (obj, path) => path.reduce((node, key) => node?.[key], obj);

const pageLabel = (key) => WEBSITE_PAGES.find((p) => p.key === key)?.label ?? key;

/** One line per unpublished change, e.g. "Home page · Banner". */
function describeChanges(draft, live) {
  const lines = [];
  for (const [page, parts] of Object.entries(PAGE_PARTS)) {
    for (const part of parts) {
      if (part.keys.some((k) => !same(draft[page]?.[k], live[page]?.[k]))) lines.push(`${pageLabel(page)} · ${part.label}`);
    }
  }
  const before = new Map(live.articles.map((a) => [a.id, a]));
  const after = new Map(draft.articles.map((a) => [a.id, a]));
  for (const a of draft.articles) {
    const old = before.get(a.id);
    const name = a.title || 'Untitled article';
    if (!old) lines.push(`Articles · New: ${name}`);
    else if (!same({ ...old, updatedAt: 0 }, { ...a, updatedAt: 0 })) lines.push(`Articles · Changed: ${name}`);
  }
  for (const a of live.articles) if (!after.has(a.id)) lines.push(`Articles · Deleted: ${a.title || 'Untitled article'}`);
  const order = (list) => list.filter((a) => before.has(a.id) && after.has(a.id)).map((a) => a.id).join();
  if (order(draft.articles) !== order(live.articles)) lines.push('Articles · Order');
  return lines;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** What has to be fixed before publishing. */
function findProblems(draft) {
  const problems = [];
  draft.articles.forEach((a, i) => {
    if (!a.title?.trim()) problems.push(`Articles · article ${i + 1} needs a title`);
  });
  const email = draft.contact.getInTouch.email?.trim();
  if (email && !EMAIL.test(email)) problems.push('Contact Us · the email address is not valid');
  if (!draft.header.cta.label?.trim()) problems.push('Header · the contact button needs a text');
  return problems;
}

export function WebsiteContentProvider({ children }) {
  const [state, setState] = useState(load);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, version: CONTENT_VERSION }));
      setStorageError('');
    } catch {
      setStorageError('Not saved: this browser is out of space (try a smaller image).');
    }
  }, [state]);

  const set = useCallback((path, value) => setState((s) => ({ ...s, draft: setIn(s.draft, path, value) })), []);
  const restore = useCallback((path) => setState((s) => ({ ...s, draft: setIn(s.draft, path, clone(getIn(s.live, path) ?? null)) })), []);
  const publish = useCallback(() => setState((s) => ({ ...s, live: clone(s.draft), publishedAt: new Date().toISOString() })), []);
  const discard = useCallback(() => setState((s) => ({ ...s, draft: clone(s.live) })), []);

  const addArticle = useCallback((data) => {
    const id = `article-${Date.now().toString(36)}`;
    setState((s) => ({ ...s, draft: { ...s.draft, articles: [{ ...data, id, updatedAt: new Date().toISOString() }, ...s.draft.articles] } }));
    return id;
  }, []);

  const value = useMemo(() => {
    const changes = describeChanges(state.draft, state.live);
    return {
      draft: state.draft,
      live: state.live,
      publishedAt: state.publishedAt,
      content: state.draft,
      storageError,
      changes,
      changeCount: changes.length,
      problems: findProblems(state.draft),
      pageChanged: (page) =>
        page === 'articles' ? changes.some((c) => c.startsWith('Articles · ')) : !same(state.draft[page], state.live[page]),
      set,
      restore,
      publish,
      discard,
      addArticle,
    };
  }, [state, storageError, set, restore, publish, discard, addArticle]);

  return <WebsiteContentContext.Provider value={value}>{children}</WebsiteContentContext.Provider>;
}

export function useWebsiteContent() {
  const ctx = useContext(WebsiteContentContext);
  if (!ctx) throw new Error('useWebsiteContent must be used inside <WebsiteContentProvider>');
  return ctx;
}
