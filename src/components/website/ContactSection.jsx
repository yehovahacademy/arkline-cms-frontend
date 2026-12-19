import { noNav } from './SitePreview';
import { ArrowRightIcon, ChatIcon, ClockIcon, IdCardIcon, LinkedinIcon, MailIcon, PhoneIcon } from '@/components/common/Icons';

export function ContactIntro({ content }) {
  const { eyebrow, title, intro, introNote } = content;
  return (
    <>
      <p className="site-eyebrow-center">{eyebrow}</p>
      <h2 className="site-contact-title">{title} <IdCardIcon width={20} height={20} /></h2>
      <div className="site-contact-intro">
        {intro.map((p, i) => <p key={i}>{p}</p>)}
        {introNote && <p className="site-contact-note">{introNote}</p>}
      </div>
    </>
  );
}

export function ContactCards({ content }) {
  const { getInTouch: g, closingWord: cw } = content;
  return (
    <>
      <div className="site-dot-divider green"><span /></div>
      <div className="site-contact-cards">
        <div className="site-ccard">
          <div className="site-ccard-head">
            <span className="site-ccard-icon"><PhoneIcon width={13} height={13} /></span>
            <h3>{g.title}</h3>
          </div>
          <div className="site-ccard-body">
            <p>{g.text}</p>
            <ul className="site-contact-list">
              {g.email && <li><span><MailIcon width={11} height={11} /></span><div><small>EMAIL</small><a href={`mailto:${g.email}`} onClick={noNav}>{g.email}</a></div></li>}
              {g.phone && <li><span><PhoneIcon width={11} height={11} /></span><div><small>PHONE</small><a href={`tel:${g.phone}`} onClick={noNav}>{g.phone}</a></div></li>}
              {g.linkedin?.label && <li><span><LinkedinIcon width={11} height={11} /></span><div><small>LINKEDIN</small><a href={g.linkedin.href} onClick={noNav}>{g.linkedin.label}</a></div></li>}
            </ul>
            {g.note && <p className="site-contact-response"><ClockIcon width={10} height={10} />{g.note}</p>}
          </div>
        </div>

        <div className="site-ccard highlight">
          <div className="site-ccard-head">
            <span className="site-ccard-icon filled"><ChatIcon width={13} height={13} /></span>
            <h3><em>{cw.title}</em></h3>
          </div>
          <div className="site-ccard-body">
            <h4>{cw.subtitle}</h4>
            {cw.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            {cw.signoff && <p className="site-signoff">{cw.signoff}</p>}
          </div>
        </div>
      </div>
    </>
  );
}

export function ContactCta({ content }) {
  const { cta } = content;
  return (
    <div className="site-contact-cta">
      <div>
        <span className="site-pill">● {cta.pill}</span>
        <h3>{cta.title}<em>{cta.titleEmphasis}</em></h3>
        <p>{cta.text}</p>
        <ol className="site-steps">
          {cta.steps.map((s, i) => <li key={i}><span>{i + 1}</span>{s}</li>)}
        </ol>
      </div>
      <div className="site-cta-side">
        <div className="site-cta-stats">
          {cta.stats.map((s, i) => (
            <div key={i}><strong>{s.value}</strong><small>{s.label}</small></div>
          ))}
        </div>
        {cta.button.label && (
          <a href={cta.button.href} onClick={noNav} className="site-cta-button">{cta.button.label} <ArrowRightIcon width={10} height={10} /></a>
        )}
      </div>
    </div>
  );
}
