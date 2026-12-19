import Topbar from '@/components/layout/Topbar';
import { Block } from '@/components/cms/Block';
import SiteFrame from '@/components/cms/SiteFrame';
import { useSiteEditor } from '@/components/cms/useSiteEditor';
import SectionList from '@/components/cms/SectionList';
import { ContactCards, ContactCta, ContactIntro } from '@/components/website/ContactSection';

/** The Contact Us page (introduction, the two cards, the get started panel). */
export default function ContactEditor() {
  const ed = useSiteEditor();
  const contact = ed.draft.contact;
  const p = (...keys) => ['contact', ...keys];

  const defs = {
    intro: {
      label: 'Introduction',
      keys: ['eyebrow', 'title', 'intro', 'introNote'],
      view: () => <SiteFrame layout="contact"><ContactIntro content={contact} /></SiteFrame>,
      form: () => (
        <>
          <div className="f-grid2">
            {ed.text('Small label', p('eyebrow'))}
            {ed.text('Heading', p('title'))}
          </div>
          {ed.strings('Paragraphs', p('intro'), 'paragraph')}
          {ed.area('Closing line', p('introNote'), { hint: 'In italics, under a line.', rows: 2 })}
        </>
      ),
    },
    cards: {
      label: 'Contact cards',
      keys: ['getInTouch', 'closingWord'],
      view: () => <SiteFrame layout="contact"><ContactCards content={contact} /></SiteFrame>,
      form: () => (
        <>
          <p className="f-subhead">Get in Touch</p>
          {ed.text('Title', p('getInTouch', 'title'))}
          {ed.area('Text', p('getInTouch', 'text'), { rows: 2 })}
          <div className="f-grid2">
            {ed.text('Email', p('getInTouch', 'email'), { hint: 'Empty hides it.' })}
            {ed.text('Phone', p('getInTouch', 'phone'), { hint: 'Empty hides it.' })}
          </div>
          <div className="f-grid2">
            {ed.text('LinkedIn name', p('getInTouch', 'linkedin', 'label'), { hint: 'Empty hides it.' })}
            {ed.text('LinkedIn address', p('getInTouch', 'linkedin', 'href'), { placeholder: 'https://www.linkedin.com/…' })}
          </div>
          {ed.area('Note at the bottom', p('getInTouch', 'note'), { rows: 2 })}
          <p className="f-subhead">A Closing Word</p>
          <div className="f-grid2">
            {ed.text('Title', p('closingWord', 'title'))}
            {ed.text('Subtitle', p('closingWord', 'subtitle'))}
          </div>
          {ed.strings('Paragraphs', p('closingWord', 'paragraphs'), 'paragraph')}
          {ed.text('Sign-off', p('closingWord', 'signoff'), { hint: 'In italics.' })}
        </>
      ),
    },
    cta: {
      label: 'Get started panel',
      keys: ['cta'],
      view: () => <SiteFrame layout="contact"><ContactCta content={contact} /></SiteFrame>,
      form: () => (
        <>
          {ed.text('Small label', p('cta', 'pill'))}
          <div className="f-grid2">
            {ed.text('Heading', p('cta', 'title'))}
            {ed.text('Second line', p('cta', 'titleEmphasis'), { hint: 'Green, in italics.' })}
          </div>
          {ed.area('Text', p('cta', 'text'), { rows: 3 })}
          {ed.strings('Steps', p('cta', 'steps'), 'step', { multiline: false })}
          {ed.items('Figures', p('cta', 'stats'), {
            kind: 'figure',
            fields: [{ key: 'value', label: 'Value, e.g. 48h' }, { key: 'label', label: 'Label', width: '1.6fr' }],
            newItem: { value: '', label: '' },
          })}
          <div className="f-grid2">
            {ed.text('Button text', p('cta', 'button', 'label'), { hint: 'Empty hides it.' })}
            {ed.text('Button link', p('cta', 'button', 'href'), { placeholder: '#form, /contact or https://…' })}
          </div>
        </>
      ),
    },
  };

  return (
    <>
      <Topbar crumb="Arkline Website" title="Contact Us" />
      <p className="page-hint">Click any part of the page to edit it; hover a section to move or delete it.</p>
      <article className="page-card">
        <SectionList ed={ed} page="contact" defs={defs} layout="contact" />
      </article>
    </>
  );
}
