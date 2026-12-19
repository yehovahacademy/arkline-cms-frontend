import Topbar from '@/components/layout/Topbar';
import { Block } from '@/components/cms/Block';
import SiteFrame from '@/components/cms/SiteFrame';
import { useSiteEditor } from '@/components/cms/useSiteEditor';
import SectionList from '@/components/cms/SectionList';
import { AboutStats, FounderSection } from '@/components/website/FounderSection';

/** The About Us page (About the Founder, stats). */
export default function AboutEditor() {
  const ed = useSiteEditor();
  const about = ed.draft.about;
  const p = (key) => ['about', key];

  const defs = {
    founder: {
      label: 'About the Founder',
      keys: ['eyebrow', 'title', 'titleEmphasis', 'photo', 'name', 'lead', 'paragraphs'],
      view: () => <SiteFrame layout="about"><FounderSection content={about} /></SiteFrame>,
      form: () => (
        <>
          {ed.text('Small label', p('eyebrow'))}
          <div className="f-grid2">
            {ed.text('Heading', p('title'))}
            {ed.text('Heading, in italics', p('titleEmphasis'))}
          </div>
          <div className="f-grid2">
            {ed.image('Photo', p('photo'))}
            {ed.text('Name under the photo', p('name'))}
          </div>
          {ed.area('Opening paragraph', p('lead'), { rows: 4, hint: 'Shown above the line.' })}
          {ed.strings('Paragraphs', p('paragraphs'), 'paragraph')}
        </>
      ),
    },
    stats: {
      label: 'Stats',
      keys: ['stats'],
      view: () => <SiteFrame layout="about"><AboutStats stats={about.stats} /></SiteFrame>,
      form: () =>
        ed.items('Stats', p('stats'), {
          kind: 'stat',
          hint: 'Value shown large, label under it.',
          fields: [{ key: 'value', label: 'Value, e.g. 24/7', width: '1fr' }, { key: 'label', label: 'Label', width: '1.6fr' }],
          newItem: { value: '', label: '' },
        }),
    },
  };

  return (
    <>
      <Topbar crumb="Arkline Website" title="About Us" />
      <p className="page-hint">Click any part of the page to edit it; hover a section to move or delete it.</p>
      <article className="page-card">
        <SectionList ed={ed} page="about" defs={defs} layout="about" />
      </article>
    </>
  );
}
