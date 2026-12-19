import Topbar from '@/components/layout/Topbar';
import { Block } from '@/components/cms/Block';
import SiteFrame from '@/components/cms/SiteFrame';
import { useSiteEditor } from '@/components/cms/useSiteEditor';
import SiteHeader from '@/components/website/SiteHeader';

/** The site's header: logo, name, menu links and the contact button. */
export default function HeaderEditor() {
  const ed = useSiteEditor();
  const p = (...keys) => ['header', ...keys];
  return (
    <>
      <Topbar crumb="Arkline Website" title="Header" />
      <p className="page-hint">Shown at the top of every page. Click it to edit.</p>
      <article className="page-card">
        <Block
          {...ed.block('header', { label: 'Header', paths: [p('logo'), p('brandName'), p('links'), p('cta')] })}
          view={<SiteFrame><SiteHeader content={ed.draft.header} active="/" /></SiteFrame>}
          form={
            <>
              <div className="f-grid2">
                {ed.image('Logo', p('logo'))}
                {ed.text('Name next to the logo', p('brandName'))}
              </div>
              {ed.items('Menu links', p('links'), {
                kind: 'link',
                hint: 'Text and where it goes (/about, #section or https://…).',
                fields: [{ key: 'label', label: 'Text' }, { key: 'href', label: 'Link' }],
                newItem: { label: 'New link', href: '/' },
              })}
              <div className="f-grid2">
                {ed.text('Contact button text', p('cta', 'label'))}
                {ed.text('Contact button link', p('cta', 'href'))}
              </div>
            </>
          }
        />
      </article>
    </>
  );
}
