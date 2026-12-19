import { FileText, Home, Info, Mail, PanelBottom, PanelTop } from 'lucide-react';
import { ROUTES } from '@/utils/constants';

/** The Arkline Website's domain (what Publish updates). */
export const SITE_DOMAIN = 'arklineresearch.com';

/** Pages of the Arkline Website edited in the panel (sidebar, Overview, search). */
export const WEBSITE_PAGES = [
  { key: 'home', label: 'Home page', href: ROUTES.WEBSITE_HOME, Icon: Home },
  { key: 'about', label: 'About Us', href: ROUTES.WEBSITE_ABOUT, Icon: Info },
  { key: 'contact', label: 'Contact Us', href: ROUTES.WEBSITE_CONTACT, Icon: Mail },
  { key: 'articles', label: 'Articles', href: ROUTES.WEBSITE_ARTICLES, Icon: FileText },
  { key: 'header', label: 'Header', href: ROUTES.WEBSITE_HEADER, Icon: PanelTop },
  { key: 'footer', label: 'Footer', href: ROUTES.WEBSITE_FOOTER, Icon: PanelBottom },
];

/**
 * The parts of each page, for the list of changes before publishing
 * ("Home page · Banner") and for Restore.
 */
export const PAGE_PARTS = {
  header: [
    { label: 'Logo and name', keys: ['logo', 'brandName'] },
    { label: 'Menu links', keys: ['links'] },
    { label: 'Contact button', keys: ['cta'] },
  ],
  home: [
    { label: 'Sections', keys: ['sections'] },
    { label: 'Banner', keys: ['banner'] },
    { label: 'Introduction', keys: ['hero'] },
    { label: 'Our Articles heading', keys: ['articlesSection'] },
  ],
  about: [
    { label: 'Sections', keys: ['sections'] },
    { label: 'About the Founder', keys: ['eyebrow', 'title', 'titleEmphasis', 'photo', 'name', 'lead', 'paragraphs'] },
    { label: 'Stats', keys: ['stats'] },
  ],
  contact: [
    { label: 'Sections', keys: ['sections'] },
    { label: 'Introduction', keys: ['eyebrow', 'title', 'intro', 'introNote'] },
    { label: 'Get in Touch card', keys: ['getInTouch'] },
    { label: 'A Closing Word card', keys: ['closingWord'] },
    { label: 'Get started panel', keys: ['cta'] },
  ],
  footer: [
    { label: 'Logo, name and text', keys: ['logo', 'brandName', 'tagline'] },
    { label: 'Link columns', keys: ['columns'] },
  ],
};
