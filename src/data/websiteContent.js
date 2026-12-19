/**
 * Default content of the public Arkline website.
 * The CMS keeps an editable copy in the browser (see WebsiteContentContext);
 * later this will be loaded from / saved to the API.
 */
const logo = '/images/website/logo-large.png';

export const defaultWebsiteContent = {
  header: {
    logo,
    brandName: 'ARKLINE',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Research', href: '/research' },
      { label: 'Services', href: '/services' },
    ],
    cta: { label: 'Contact Us', href: '/contact' },
  },

  home: {
    sections: [
      { id: 'banner', type: 'banner' },
      { id: 'hero', type: 'hero' },
      { id: 'articles', type: 'articles' },
    ],
    banner: {
      image: '/images/website/banner.jpg',
      title: 'WELCOME TO ARKLINE!',
      subtitle: 'Strategic Intelligence for Maritime Excellence.',
    },
    hero: {
      title: 'Intelligence for Global Maritime Trade',
      image: logo,
      description:
        "ARKLINE Research is the market intelligence and strategic insights division of ARKLINE, focused on decoding the complexities of global maritime trade, freight markets, and energy-linked shipping dynamics. We deliver high-conviction, data-driven insights across tanker shipping, crude and refined product flows, freight volatility, port and logistics developments, trade dislocations, and emerging structural shifts shaping global shipping markets. Our research is built to cut through market noise and identify the deeper commercial drivers influencing freight behavior, vessel demand, trade routes, and market sentiment. At ARKLINE Research, we believe the maritime industry is entering a new era, one increasingly shaped by data, digitalization, geopolitical shifts, energy transition, and real-time market intelligence. Our goal is to bridge the gap between traditional shipping knowledge and modern analytical thinking by producing research that is commercially relevant, practical, and forward-looking. Through market commentary, strategic analysis, and industry intelligence, we aim to support traders, shipowners, operators, charterers, investors, and maritime professionals in making more informed decisions in an increasingly complex global environment. ARKLINE Research serves as the intelligence engine behind ARKLINE's broader vision of building a more transparent, efficient, and digitally enabled maritime ecosystem.",
    },
    articlesSection: {
      badge: 'LATEST INSIGHTS',
      title: 'Our Articles',
      description:
        "Discover ARKLINE RESEARCH's latest insights and analysis, delivering practical freight intelligence on market movements, tanker shipping dynamics, operational risks, and strategic trends that shape commercial decision-making across global maritime and energy markets.",
    },
  },

  /** The live site's articles (arklineresearch.com, 19 Dec 2026), in its order. */
  articles: [
    {
      "id": "a1",
      "image": "/images/website/articles/article1.jpg",
      "alt": "Optionality in shipping",
      "category": "Market Commentary",
      "title": "Optionality is Becoming the Most Valuable Asset in Shipping",
      "excerpt": "In today's unpredictable shipping market, flexibility has become more important than ever.",
      "accent": "#1a4d8f",
      "href": "https://www.linkedin.com/pulse/optionality-becoming-most-valuable-asset-shipping-arklineresearch-qmxdf/",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a2",
      "image": "/images/website/articles/article2.jpg",
      "alt": "Chartering and Trading",
      "category": "Market Commentary",
      "title": "Chartering and Trading: The Growing Interdependence in Shipping",
      "excerpt": "Chartering decisions are no longer just operational choices—they directly influence trading outcomes.",
      "accent": "#2d7a3a",
      "href": "https://www.linkedin.com/pulse/why-chartering-decisions-now-carry-trading-consequences-lnh0f/",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a3",
      "image": "/images/website/articles/article3.jpg",
      "alt": "Adaptive operators",
      "category": "Market Commentary",
      "title": "The Best Operators Are No Longer Efficient, They're Adaptive",
      "excerpt": "Efficiency alone is no longer enough. Market volatility demands a new kind of strength.",
      "accent": "#5a3d9e",
      "href": "https://www.linkedin.com/pulse/best-operators-longer-most-efficient-theyre-adaptive-87z1f/",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a5",
      "image": "/images/website/articles/article5.jpg",
      "alt": "Disappearance of Normal",
      "category": "Market Commentary",
      "title": "The Disappearance of 'Normal' in Tanker Markets",
      "excerpt": "Once predictable cycles of supply, demand, and freight rates are now disrupted by geopolitical tensions, changing trade routes, and evolving regulations.",
      "accent": "#c97d10",
      "href": "https://www.linkedin.com/pulse/disappearance-normal-tanker-markets-arklineresearch-zr7nf/",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a4",
      "image": "/images/website/articles/article4.jpg",
      "alt": "Freight and Confidence",
      "category": "Market Commentary",
      "title": "Freight Is Becoming a Function of Confidence, Not Just Demand",
      "excerpt": "Freight rates are no longer driven purely by supply and demand—they are increasingly shaped by market confidence and geopolitical sentiment.",
      "accent": "#0d7a6e",
      "href": "https://www.linkedin.com/pulse/freight-becoming-function-confidence-just-demand-arklineresearch-fxc1f/",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a6",
      "image": "/images/website/articles/article6.jpg",
      "alt": "Efficiency to Resilience",
      "category": "Market Commentary",
      "title": "From Efficiency to Resilience: The New Priority in Shipping",
      "excerpt": "The shipping industry is shifting from efficiency to resilience. Rising geopolitical risks and supply chain disruptions have shown that efficiency alone isn't enough.",
      "accent": "#c94030",
      "href": "https://www.linkedin.com/pulse/from-efficiency-resilience-new-priority-shipping-arklineresearch-e1pff/?trackingId=7T0EkcTp8vSztrLDy2SSIA%3D%3D",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a7",
      "image": "/images/website/articles/article7.jpg",
      "alt": "Structural Tightness",
      "category": "Market Commentary",
      "title": "Is the Market Underestimating Structural Tightness?",
      "excerpt": "Limited fleet growth, aging vessels, and regulatory pressures continue to constrain supply, keeping the market tighter than it appears.",
      "accent": "#0d2d5a",
      "href": "https://www.linkedin.com/pulse/market-underestimating-structural-tightness-arklineresearch-hwq9f/?trackingId=V2IJbyVfvibbrLNlCbNUOQ%3D%3D",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a13",
      "image": "/images/website/articles/article13.jpg",
      "alt": "Dark Fleet Dynamics",
      "category": "Market Commentary",
      "title": "When Markets Have No Slack Left, Repricing Becomes Immediate",
      "excerpt": "When markets have no slack left, repricing becomes immediate. With minimal buffer in supply, even small disruptions or demand shifts can trigger rapid changes in rates, leaving little time for gradual adjustment.",
      "accent": "#1a4d8f",
      "href": "https://www.linkedin.com/pulse/when-markets-have-slack-left-repricing-becomes-immediate-wlfpf/?trackingId=5im1JHhDMdfrt1ciXhIUpg%3D%3D",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a9",
      "image": "/images/website/articles/article9.jpg",
      "alt": "Tanker Cycle",
      "category": "Market Commentary",
      "title": "Why the Tanker Cycle Might Not Look Like Previous Cycles",
      "excerpt": "The tanker cycle may differ from the past due to structural shifts. Geopolitics, changing trade routes, energy transitions, and regulations are making it less predictable.",
      "accent": "#2d7a3a",
      "href": "https://www.linkedin.com/pulse/why-tanker-cycle-might-look-like-previous-cycles-arklineresearch-cdomf/?trackingId=DC62ElHdk8vT%2FbuM2AktTw%3D%3D",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a10",
      "image": "/images/website/articles/article10.jpg",
      "alt": "Frictional Era",
      "category": "Market Commentary",
      "title": "The End of Efficient Shipping: Are We Entering a Frictional Era?",
      "excerpt": "Rising geopolitical tensions, regulatory complexity, and shifting trade routes are increasing costs and operational challenges across the shipping market.",
      "accent": "#c97d10",
      "href": "https://www.linkedin.com/pulse/end-efficient-shipping-we-entering-frictional-era-arklineresearch-w4wzf/?trackingId=ngIunQAdRbALPT90EgaJgg%3D%3D",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a11",
      "image": "/images/website/articles/article11.jpg",
      "alt": "Slow Steaming",
      "category": "Market Commentary",
      "title": "Slow Steaming Is Quietly Tightening the Global Fleet",
      "excerpt": "Slow steaming is quietly tightening the global fleet by reducing effective vessel capacity, subtly constraining supply and supporting firmer freight rates.",
      "accent": "#0d7a6e",
      "href": "https://www.linkedin.com/pulse/slow-steaming-quietly-tightening-global-fleet-arklineresearch-1wewe/?trackingId=mvmjFFCmXiHEUi%2BB9MIn%2Bg%3D%3D",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a12",
      "image": "/images/website/articles/article12.jpg",
      "alt": "Demurrage as Market Signal",
      "category": "Market Commentary",
      "title": "Demurrage Is No Longer a Cost — It's a Market Signal",
      "excerpt": "Rising delays and port congestion reflect tightening conditions, offering real-time insight into supply constraints and operational stress across the shipping market.",
      "accent": "#c94030",
      "href": "https://www.linkedin.com/pulse/demurrage-longer-cost-its-market-signal-arklineresearch-qgzdf/?trackingId=40OCSB8v0fzEHTAvm8iQnA%3D%3D",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    },
    {
      "id": "a14",
      "image": "/images/website/articles/article14.jpg",
      "alt": "Tightening Tanker Markets",
      "category": "Market Commentary",
      "title": "Shadow Fleet Economics: The Hidden Layer of Global Shipping",
      "excerpt": "Shadow fleet economics reveals a hidden layer of global shipping where vessels operate outside mainstream regulatory and commercial frameworks. Driven by sanctions, opaque ownership, and alternative trade routes, this parallel market distorts supply visibility and pricing, making the true balance of the tanker market harder to assess.",
      "accent": "#0d2d5a",
      "href": "https://www.linkedin.com/pulse/shadow-fleet-economics-hidden-layer-global-shipping-arklineresearch-iq2jf/",
      "published": true,
      "updatedAt": "2026-12-19T00:00:00.000Z"
    }
  ],

  about: {
    sections: [
      { id: 'founder', type: 'founder' },
      { id: 'stats', type: 'stats' },
    ],
    eyebrow: 'THE MIND BEHIND ARKLINE',
    title: 'About the',
    titleEmphasis: 'Founder',
    photo: '/images/website/founder.jpg',
    name: 'Deepak Chelladurai',
    lead:
      'ARKLINE RESEARCH was founded by Deepak Chelladurai, a commercial shipping professional with over a decade of experience across tanker chartering and operations, freight markets, demurrage, and maritime commercial strategy.',
    paragraphs: [
      'Having worked closely with the commercial and operational realities of global shipping, Deepak has developed deep expertise where freight economics, operational execution, and market risk intersect.',
      'ARKLINE RESEARCH was created from the belief that the shipping industry needs more than data. It needs practical intelligence that helps commercial teams interpret risk, anticipate market movements, and make better decisions.',
      'Through ARKLINE RESEARCH, Deepak combines industry experience with strategic analysis to deliver insights that are practical, commercially relevant, and aligned with the evolving needs of maritime and commodity markets.',
      'His long-term vision is to build ARKLINE into a leading freight intelligence and maritime technology platform — helping the industry navigate complexity with greater visibility and confidence.',
    ],
    stats: [
      { value: '3+', label: 'MARKETS COVERED' },
      { value: '100%', label: 'INDEPENDENT RESEARCH' },
      { value: '24/7', label: 'MARKET INTELLIGENCE' },
      { value: 'Global', label: 'TRADE COVERAGE' },
    ],
  },

  contact: {
    sections: [
      { id: 'intro', type: 'intro' },
      { id: 'cards', type: 'cards' },
      { id: 'cta', type: 'cta' },
    ],
    eyebrow: 'REACH OUT',
    title: 'Contact Us',
    intro: [
      'At ARKLINE RESEARCH, we believe that better commercial decisions begin with the right insight.',
      'Whether you are looking for freight market intelligence, strategic commercial insight, bespoke research, or support in navigating complex freight market dynamics, we welcome the opportunity to connect.',
      'We work with shipping and energy professionals to provide practical, commercially relevant intelligence that helps improve visibility, strengthen decision-making, and support better outcomes in volatile freight markets.',
    ],
    introNote:
      'If you would like to discuss how ARKLINE RESEARCH can support your commercial objectives, we would be pleased to hear from you.',
    getInTouch: {
      title: 'Get in Touch',
      text: 'For enquiries related to our research, advisory support, or tailored intelligence services, please reach us through the details below.',
      email: 'admin@arklineresearch.com',
      phone: '+91 96190 53895',
      linkedin: { label: 'ARKLINE RESEARCH', href: '#' },
      note: 'We aim to respond within 48 hours. Every conversation is focused, relevant, and commercially valuable.',
    },
    closingWord: {
      title: 'A Closing Word',
      subtitle: "Let's start the conversation",
      paragraphs: [
        'In fast-moving freight markets, clarity and timely intelligence can make a meaningful difference.',
        'If your business requires deeper market understanding, strategic freight insight, or customised research support, ARKLINE RESEARCH is here to help transform complexity into informed commercial action.',
      ],
      signoff: 'We look forward to connecting with you.',
    },
    cta: {
      pill: "LET'S GET STARTED",
      title: 'Have a minute?',
      titleEmphasis: "We'd love to help.",
      text: 'Fill out our quick form to share your requirements. It takes just a minute or two — our team reviews every submission and responds with clear next steps.',
      steps: ['Fill the form', 'We review', 'We reach out'],
      stats: [
        { value: '48h', label: 'RESPONSE TIME' },
        { value: '100%', label: 'CONFIDENTIAL' },
        { value: 'Global', label: 'CLIENT BASE' },
        { value: 'Strategic', label: 'CONSULTATION' },
      ],
      button: { label: 'GET IN TOUCH', href: '#' },
    },
  },

  footer: {
    logo,
    brandName: 'ARKLINE',
    tagline: 'Decoding the complexities of global maritime trade — one data point at a time.',
    columns: [
      {
        heading: 'NAVIGATE',
        links: [
          { label: 'Home', href: '/' },
          { label: 'About Us', href: '/about' },
          { label: 'Services', href: '/services' },
        ],
      },
      {
        heading: 'RESEARCH',
        links: [
          { label: 'Freight Markets', href: '#' },
          { label: 'Tanker Shipping', href: '#' },
          { label: 'Logistics', href: '#' },
          { label: 'Report', href: '#' },
        ],
      },
      {
        heading: 'COMPANY',
        links: [
          { label: 'Our Mission', href: '#' },
          { label: 'Careers', href: '#' },
          { label: 'Contact Us', href: '/contact' },
        ],
      },
    ],
  },
};

/** Bumped when the default content changes in a way saved drafts must pick up. */
export const CONTENT_VERSION = 2;

/** Blank custom section that can be created on any page. */
export const newTextSection = () => ({
  id: `text-${Date.now().toString(36)}`,
  type: 'text',
  heading: 'New section',
  paragraphs: ['Write your text here.'],
});
