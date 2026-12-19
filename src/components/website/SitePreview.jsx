import '@/assets/styles/website.css';

/** Browser-like frame that holds a preview of the public website. */
export default function SitePreview({ children, url = 'arkline.com' }) {
  return (
    <div className="site-preview">
      <div className="site-preview-bar">
        <span /><span /><span />
        <div className="site-preview-url">{url}</div>
      </div>
      <div className="site">{children}</div>
    </div>
  );
}

/** Links inside the preview don't navigate, so the user can't leave the CMS by accident. */
export const noNav = (e) => e.preventDefault();
