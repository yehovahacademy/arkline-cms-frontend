import Topbar from '@/components/layout/Topbar';
import { Block } from '@/components/cms/Block';
import SiteFrame from '@/components/cms/SiteFrame';
import { useSiteEditor } from '@/components/cms/useSiteEditor';
import SectionList from '@/components/cms/SectionList';
import { Link } from 'react-router-dom';
import HomeBanner from '@/components/website/HomeBanner';
import HeroSection from '@/components/website/HeroSection';
import ArticlesCarousel from '@/components/website/ArticlesCarousel';
import { ROUTES } from '@/utils/constants';

/** The Home page, section by section in the site's order. Click to edit; hover to move or delete. */
export default function HomeEditor() {
  const ed = useSiteEditor();
  const home = ed.draft.home;
  const published = ed.draft.articles.filter((a) => a.published);

  const defs = {
    banner: {
      label: 'Banner',
      keys: ['banner'],
      view: () => <SiteFrame><HomeBanner content={home.banner} /></SiteFrame>,
      form: () => (
        <>
          {ed.image('Background image', ['home', 'banner', 'image'], { hint: 'Wide picture; the left part sits behind the text.' })}
          {ed.text('Title', ['home', 'banner', 'title'])}
          {ed.text('Line under the title', ['home', 'banner', 'subtitle'])}
        </>
      ),
    },
    hero: {
      label: 'Introduction',
      keys: ['hero'],
      view: () => <SiteFrame><HeroSection content={home.hero} /></SiteFrame>,
      form: () => (
        <>
          {ed.text('Heading', ['home', 'hero', 'title'])}
          {ed.image('Round image', ['home', 'hero', 'image'])}
          {ed.area('Text', ['home', 'hero', 'description'], { rows: 9 })}
        </>
      ),
    },
    articles: {
      label: 'Our Articles',
      keys: ['articlesSection'],
      view: () => <SiteFrame><ArticlesCarousel content={home.articlesSection} articles={published} /></SiteFrame>,
      form: () => (
        <>
          <div className="f-grid2">
            {ed.text('Small label', ['home', 'articlesSection', 'badge'])}
            {ed.text('Heading', ['home', 'articlesSection', 'title'])}
          </div>
          {ed.area('Text', ['home', 'articlesSection', 'description'])}
          <p className="f-note">The articles in the carousel are added and edited on the <Link to={ROUTES.WEBSITE_ARTICLES}>Articles</Link> page.</p>
        </>
      ),
    },
  };

  return (
    <>
      <Topbar crumb="Arkline Website" title="Home page" />
      <p className="page-hint">Click any part of the page to edit it; hover a section to move or delete it. The header and footer have their own pages.</p>
      <article className="page-card">
        <SectionList ed={ed} page="home" defs={defs} />
      </article>
    </>
  );
}
