import { useState } from 'react';
import { Send } from 'lucide-react';
import ConfirmDialog from '@/components/cms/ConfirmDialog';
import { useWebsiteContent } from '@/context/WebsiteContentContext';
import { useToast } from '@/context/ToastContext';
import { SITE_DOMAIN } from '@/config/websitePages';
import ThemeToggle from './ThemeToggle';

const when = (iso) =>
  iso ? new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : null;

/**
 * Page header: breadcrumb + title on the left; save status, publish status
 * (with Discard), Publish and the theme toggle on the right.
 * publishing={false} hides the publishing controls (Overview).
 */
export default function Topbar({ crumb, title, publishing = true }) {
  const { changes, changeCount, problems, publishedAt, publish, discard, storageError } = useWebsiteContent();
  const showToast = useToast();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const pending = changeCount > 0;
  const blocked = problems.length > 0;

  return (
    <header className="topbar">
      <div>
        <p className="topbar-crumb">{crumb}</p>
        <h1 className="topbar-title">{title}</h1>
      </div>
      <div className="topbar-right">
        {publishing && (
          <>
            {storageError ? (
              <span className="save-status error" title={storageError}>Not saved</span>
            ) : (
              <span className="save-status" title="No backend connected: edits are kept in this browser">Saved in this browser</span>
            )}
            <span role="status" className="publish-status">
              <span className={`status-dot ${pending ? 'pending' : ''}`} />
              {pending ? `${changeCount} unpublished change${changeCount > 1 ? 's' : ''}` : publishedAt ? `Live · published ${when(publishedAt)}` : 'Live'}
            </span>
            {pending && (
              <button type="button" className="link-button" onClick={() => setDiscardOpen(true)}>Discard</button>
            )}
            <button type="button" className="btn btn-primary" disabled={!pending} onClick={() => setConfirmOpen(true)}>
              <Send size={16} strokeWidth={1.8} /> Publish
            </button>
          </>
        )}
        <div className="topbar-pill">
          <ThemeToggle />
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title={`Publish to ${SITE_DOMAIN}?`}
        description={blocked ? 'Fix these first:' : `${changeCount} change${changeCount === 1 ? '' : 's'} will go live on ${SITE_DOMAIN}:`}
        confirmLabel="Publish now"
        confirmDisabled={blocked}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          publish();
          showToast('Published (kept in this browser; no backend connected).');
        }}
      >
        <ul className={`cms-dialog-list ${blocked ? 'problems' : ''}`}>
          {(blocked ? problems : changes).map((line) => <li key={line}>{line}</li>)}
        </ul>
      </ConfirmDialog>
      <ConfirmDialog
        open={discardOpen}
        tone="danger"
        title="Discard all unpublished changes?"
        description="Every page goes back to what is live. This can't be undone."
        confirmLabel="Discard"
        onCancel={() => setDiscardOpen(false)}
        onConfirm={() => {
          setDiscardOpen(false);
          discard();
          showToast('Draft discarded');
        }}
      >
        <ul className="cms-dialog-list">{changes.map((line) => <li key={line}>{line}</li>)}</ul>
      </ConfirmDialog>
    </header>
  );
}
