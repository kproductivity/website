export type TimelineTrack = 'professional' | 'academic';

export interface TimelineEntry {
  id: string;
  track: TimelineTrack;
  role: string;
  organization: string;
  location: string;
  period: string;
  sortYear: number;
  summary: string;
  highlights: string[];
  context?: string;
}

export interface Achievement {
  index: string;
  title: string;
  category: string;
  detail: string;
  evidence: string;
}

export interface WritingItem {
  id: string;
  name: string;
  kind: 'Thought Leadership';
  platform: string;
  description: string;
  url: string;
}

export interface SocialTile {
  id: 'linkedin' | 'x' | 'youtube' | 'github';
  platform: string;
  handle: string;
  description: string;
  url: string;
}

export interface ExpertiseItem {
  title: string;
  context: string;
}

export interface ExpertiseGroup {
  id: 'sectors' | 'skills' | 'domains';
  index: string;
  label: string;
  heading: string;
  description: string;
  items: ExpertiseItem[];
}

export interface EngagementMode {
  label: string;
  description: string;
  examples: string;
}

export const PROFILE = {
  name: 'Francisco Marco-Serrano',
  shortName: 'Francisco Marco-Serrano',
  handle: 'kproductivity',
  location: 'London, United Kingdom',
  email: 'fmarco@kproductivity.com',
  // Delivers submissions directly to fmarco@kproductivity.com from static GitHub Pages.
  // First live submission triggers a one-time FormSubmit activation email in that inbox.
  // You can also swap this for a Formspree or Web3Forms POST URL, or leave empty for mailto:.
  contactFormEndpoint: 'https://formsubmit.co/ajax/fmarco@kproductivity.com',
  headline: 'Bridging economics, research, and enterprise analytics.',
  lead:
    'Principal in Data Analytics Consulting at EPAM Systems, economist, and published researcher. Over twenty-five years translating quantitative rigour—from econometrics and operational research to applied AI and commercial analytics—into measurable organisational outcomes.',
  bioExtended:
    'Trained as an economist at the Universitat de València and affiliated in research with the Universitat Oberta de Catalunya (UOC) and Econcult, I have led analytics teams, managed international operations, and advised enterprise clients across consulting, payments, media, financial information, manufacturing, and higher education. My work connects statistical foundations with commercial clarity—operating as an analytics translator between executive decision-makers and engineering teams.',
  orcid: '0000-0003-1806-2624',
  links: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kproductivity',
      note: 'linkedin.com/in/kproductivity',
    },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=6gMzuYYAAAAJ&hl=en',
      note: 'scholar.google.com · 6gMzuYYAAAAJ',
    },
    {
      label: 'ORCID',
      href: 'https://orcid.org/0000-0003-1806-2624',
      note: '0000-0003-1806-2624',
    },
    {
      label: 'ResearchGate',
      href: 'https://www.researchgate.net/search/researcher?q=Francisco+Marco-Serrano',
      note: 'Papers & full-text archive',
    },
  ],
  snapshot: [
    {
      value: '25+ yrs',
      label: 'Economics & quantitative work',
      context: 'Since 1999 across Spain, UK & Brazil',
    },
    {
      value: '23 entries',
      label: 'Career & academic milestones',
      context: '10 professional · 13 academic roles & degrees',
    },
    {
      value: '37 works',
      label: 'Scholar publications archived',
      context: '2000–2015 · 14 journal articles & reports',
    },
    {
      value: 'London, UK',
      label: 'Current base',
      context: 'Data strategy, AI & analytics advisory',
    },
  ],
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'epam-principal',
    track: 'professional',
    role: 'Principal, Data Analytics Consulting',
    organization: 'EPAM Systems',
    location: 'London, UK',
    period: 'Jun 2026 – Present',
    sortYear: 2026.6,
    context: 'Data Science & AI Advisory',
    summary:
      'Returned to EPAM Systems in a Principal consulting role focused on enterprise data analytics advisory, AI solution strategy, and technical client engagements.',
    highlights: [
      'Advises enterprise clients on linking business strategy to statistical modelling, AI, and data product design.',
      'Supports pre-sales scoping and solution architecture across enterprise accounts.',
    ],
  },
  {
    id: 'paypal',
    track: 'professional',
    role: 'Head of EMEA Merchant Analytics',
    organization: 'PayPal',
    location: 'London, UK',
    period: 'Apr 2025 – Jun 2026',
    sortYear: 2025.5,
    context: 'Payments & Merchant Analytics',
    summary:
      'Led merchant analytics across the EMEA region, aligning data science and analytical strategy with commercial priorities for PayPal’s merchant business.',
    highlights: [],
  },
  {
    id: 'epam-senior-manager',
    track: 'professional',
    role: 'Senior Manager, Data Analytics Consulting',
    organization: 'EPAM Systems',
    location: 'London, UK',
    period: 'Nov 2019 – Apr 2025',
    sortYear: 2025.25,
    context: 'Data Science & AI Advisory',
    summary:
      'Provided data science advisory services, commercial collateral development, and analytics consulting across operational and tactical client solutions.',
    highlights: [
      'Contributed to consulting delivery spanning data science, machine learning, and applied analytics programmes.',
      'Co-authored EPAM Systems thought leadership on artificial intelligence, quantitative measurement, and applied analytics.',
    ],
  },
  {
    id: 'essence',
    track: 'professional',
    role: 'Business Analytics Director',
    organization: 'Essence Global Ltd',
    location: 'London, UK',
    period: 'Feb 2019 – Oct 2019',
    sortYear: 2019.8,
    context: 'Marketing Science & Media',
    summary:
      'Led a team of data scientists focused on campaign monitoring, optimisation, marketing effectiveness measurement, and budget impact analysis.',
    highlights: [
      'Oversaw analytical frameworks evaluating media spend performance and cross-channel return on investment.',
      'Partnered with client stakeholders to translate statistical findings into actionable budget allocation decisions.',
    ],
  },
  {
    id: 'bjss',
    track: 'professional',
    role: 'Data Science Consultant',
    organization: 'BJSS Ltd',
    location: 'London, UK',
    period: 'Jun 2018 – Jan 2019',
    sortYear: 2018.8,
    context: 'Technology & Data Consulting',
    summary:
      'Bridged business challenges with applied data science during pre-sales and delivery, directing proofs of concept across regulated and commercial sectors.',
    highlights: [
      'Led rapid proof-of-concept engagements across retail, banking, utilities, and the UK public sector.',
      'Translated complex stakeholder use cases into scoped, deliverable machine learning and analytics roadmaps.',
    ],
  },
  {
    id: 'ihs-markit',
    track: 'professional',
    role: 'Senior Data Scientist',
    organization: 'IHS Markit Ltd',
    location: 'London, UK',
    period: 'Feb 2016 – Jun 2018',
    sortYear: 2018.4,
    context: 'Financial & Economic Intelligence',
    summary:
      'Built predictive models and quantitative analytics products supporting financial and market intelligence workflows.',
    highlights: [
      'Developed reproducible statistical modelling pipelines and data-driven product features.',
      'Applied econometric and machine learning techniques to high-volume commercial datasets.',
    ],
  },
  {
    id: 'business-research-consultant',
    track: 'professional',
    role: 'Business Research Consultant',
    organization: 'Self-employed',
    location: 'Vila-real, Spain',
    period: 'Oct 2007 – Sep 2012',
    sortYear: 2012.75,
    context: 'Independent Consulting & Research',
    summary:
      'Produced professional and technical reports on data-driven research using input–output modelling for economic impact analysis, data envelopment analysis for productivity benchmarking, and econometric methods. Coordinated market research including statistical sampling and questionnaire design, and delivered corporate training.',
    highlights: [
      'Worked primarily in creative industries and tourism sectors, alongside projects in automotive and the third sector.',
      'Applied methods & tools: Mathematical productivity & efficiency analysis, Input–Output models, Desk research, Semistructured interviews, Computer aided web interviewing (CAWI), Computer aided telephone interviewing (CATI), Statistical sampling and analysis.',
    ],
  },
  {
    id: 'esmalglass-brazil',
    track: 'professional',
    role: 'Overseas Branch Director',
    organization: 'Esmalglass-Itaca Grupo',
    location: 'Brazil',
    period: 'Jan 2006 – Sep 2007',
    sortYear: 2007.7,
    context: 'Full-time · International Secondment',
    summary:
      'Seconded to Brazil, managing the two Brazilian branches of Esmalglass-Itaca Group, a market leader in glazes and stains for ceramics (at the time co-owned by international investor 3i).',
    highlights: [
      'Managed customer and supplier relations alongside market responsibilities including P&L, commercial activities, and quota setting.',
      'Reported directly to the CEO and CFO.',
      'Key skills: Forecasting, Data Quality, Team Leadership, Stakeholder Management, Business Intelligence.',
    ],
  },
  {
    id: 'esmalglass-uk',
    track: 'professional',
    role: 'Overseas Branch Director',
    organization: 'Esmalglass-Itaca Grupo',
    location: 'Uttoxeter, UK',
    period: 'Jan 2002 – Dec 2005',
    sortYear: 2005.95,
    context: 'Full-time · Manufacturing Operations',
    summary:
      'Started secondment in the United Kingdom, managing a manufacturing facility and local branch operations.',
    highlights: [
      'Managed customer and supplier relations alongside market responsibilities including P&L, commercial activities, and quota setting.',
      'Reported directly to the CEO and CFO.',
      'Key skills: Forecasting, Data Quality, Team Leadership, Stakeholder Management, Business Intelligence.',
    ],
  },
  {
    id: 'esmalglass-controller',
    track: 'professional',
    role: 'Assistant Controller',
    organization: 'Esmalglass-Itaca Grupo',
    location: 'Vila-real, Spain',
    period: 'Dec 2000 – Dec 2001',
    sortYear: 2001.95,
    context: 'Full-time · Financial Control',
    summary:
      'Full-time financial controlling role at Esmalglass-Itaca Grupo prior to international secondments in the United Kingdom and Brazil.',
    highlights: [],
  },
  {
    id: 'liverpool-lecturer',
    track: 'academic',
    role: 'Honorary Lecturer',
    organization: 'University of Liverpool Online',
    location: 'Netherlands',
    period: 'Mar 2016 – Apr 2020',
    sortYear: 2020.3,
    context: 'Freelance · Postgraduate & MBA Teaching',
    summary:
      'Online instructor in the Masters in Management, including the MBA.',
    highlights: [],
  },
  {
    id: 'mmu-examiner',
    track: 'academic',
    role: 'External Examiner',
    organization: 'Manchester Metropolitan University',
    location: 'Manchester Area, UK',
    period: 'Sep 2015 – Aug 2019',
    sortYear: 2019.65,
    context: 'Part-time · Academic Standards',
    summary:
      'Served as External Examiner for the Economics streams at MMU, providing independent assessment of academic standards and the quality of assessment.',
    highlights: [
      'Examined subjects: Firm’s Behaviour, Markets and Environments; Economics of Money and Banking; International Business and Global Change; International Economics; Economic Applications and Practice; and Economics of European Monetary Union.',
    ],
  },
  {
    id: 'liverpool-teacher',
    track: 'academic',
    role: 'Honorary Recognised Teacher',
    organization: 'University of Liverpool Online',
    location: 'Netherlands',
    period: 'Nov 2014 – Feb 2016',
    sortYear: 2016.1,
    context: 'Freelance · Online Teaching',
    summary:
      'Freelance academic teaching appointment with University of Liverpool Online.',
    highlights: [],
  },
  {
    id: 'gsm-london',
    track: 'academic',
    role: 'Senior Lecturer in Economics & Programme Leader',
    organization: 'GSM London (University of Plymouth)',
    location: 'London, UK',
    period: 'Oct 2012 – Jan 2016',
    sortYear: 2016,
    context: 'Higher Education Leadership',
    summary:
      'Managed undergraduate economics programmes, taught quantitative and economic theory modules, and reported academic KPIs to Senior Management and the University of Plymouth.',
    highlights: [
      'Taught university modules covering statistics, econometrics, programming, and applied economic theory.',
      'Accountable for programme governance, student performance metrics, and external validation reporting.',
    ],
  },
  {
    id: 'uoc-affiliation',
    track: 'academic',
    role: 'Research Affiliation & Operations Management Studies',
    organization: 'Universitat Oberta de Catalunya (UOC)',
    location: 'Spain / Remote',
    period: 'Ongoing Affiliation',
    sortYear: 2015,
    context: 'Operations & Data Science Research',
    summary:
      'Academic affiliation indexed on Google Scholar alongside postgraduate study in Operations Management, bridging operational research, productivity analysis, and data science.',
    highlights: [
      'Maintains scholarly profile across cultural economics, efficiency analysis, and quantitative social research.',
      'Listed in Spain’s Directorio EXIT for statistical analysis, data mining, and competitive intelligence.',
    ],
  },
  {
    id: 'econcult-uv',
    track: 'academic',
    role: 'Research Collaborator, Cultural Economics (Econcult)',
    organization: 'Universitat de València',
    location: 'Valencia, Spain',
    period: '2002 – 2014+',
    sortYear: 2014,
    context: 'Peer-Reviewed Research',
    summary:
      'Collaborated extensively with Econcult (Research Unit in Cultural Economics, directed by Pau Rausell-Köster) on European regional development, performing arts efficiency, and online survey methodology.',
    highlights: [
      'Published in Annals of Operations Research, Creative Industries Journal, REIS, and Pesquisa Operacional.',
      'Contributed to the EU-funded SOSTENUTO project examining culture as a factor of economic and social innovation (2012).',
    ],
  },
  {
    id: 'uji-lecturer',
    track: 'academic',
    role: 'Adjunct Lecturer',
    organization: 'Universitat Jaume I',
    location: 'Greater Castellón de la Plana Area, Spain',
    period: 'Sep 2008 – Sep 2012',
    sortYear: 2012.7,
    context: 'Part-time · Economics Department',
    summary:
      'Part-time lecturer in the Economics Department, teaching undergraduate economics, econometrics, and quantitative methods across business and law degrees.',
    highlights: [
      'Subjects taught: Econometrics (BSc Business Administration), Economics (Bachelor of Laws, BSc Business Administration), International Economics (BSc Business Administration), Environmental Economics (Bachelor of Business Administration), Quantitative Methodologies (Business Degrees), and Spanish Economy (BSc Business Administration).',
    ],
  },
  {
    id: 'uv-lecturer',
    track: 'academic',
    role: 'Adjunct Lecturer',
    organization: 'Universitat de València',
    location: 'Valencian Community, Spain',
    period: 'Jan 2008 – Aug 2012',
    sortYear: 2012.6,
    context: 'Part-time · Business Administration Department',
    summary:
      'Part-time lecturer in the Business Administration Department, teaching undergraduate and postgraduate modules across business, tourism, labour studies, and HR programmes.',
    highlights: [
      'Subjects taught: Business Administration (BSc Business, Master of Tourism), Business Strategy (Bachelor of Labour Studies, Master of Tourism), Introduction to University Studies (BSc Tourism), Organisational Design (Master of Employment & HR), Organisation & Methods (BSc Labour Studies), and Principles of Business Strategy (Bachelor of Labour Studies).',
    ],
  },
  {
    id: 'uibs-faculty',
    track: 'academic',
    role: 'Faculty Member',
    organization: 'United International Business Schools',
    location: 'Valencia, Spain',
    period: 'May 2011 – Dec 2011',
    sortYear: 2011.95,
    context: 'Freelance · Valencia Business School (VBS)',
    summary:
      'Taught three graduate modules at the Valencia Business School (VBS), part of the United International Business Schools (UIBS) network.',
    highlights: [
      'Graduate modules taught: Operational Decision-Making Tools, Operations Management, and Total Quality Management (TQM).',
    ],
  },
  {
    id: 'uv-master',
    track: 'academic',
    role: 'Master of Advanced Studies (DEA) in Economics',
    organization: 'Universitat de València',
    location: 'Valencia, Spain',
    period: 'Postgraduate Research',
    sortYear: 2002,
    context: 'Advanced Quantitative Training',
    summary:
      'Completed postgraduate research training in economics, econometrics, and non-parametric efficiency modelling (Data Envelopment Analysis).',
    highlights: [
      'Focused on productivity frontiers, managerial efficiency, and applied empirical methods in cultural and industrial sectors.',
    ],
  },
  {
    id: 'uv-lecturer-2000',
    track: 'academic',
    role: 'Adjunct Lecturer',
    organization: 'Universitat de València',
    location: 'Valencian Community, Spain',
    period: 'Oct 2000 – Nov 2000',
    sortYear: 2000.9,
    context: 'Part-time · Applied Economics Department',
    summary:
      'Part-time lecturer in the Applied Economics Department, teaching “Economics Policy” for first-year students in the Degree on Law Studies.',
    highlights: [],
  },
  {
    id: 'uv-scholarship',
    track: 'academic',
    role: 'Scholarship Holder',
    organization: 'Universitat de València',
    location: 'Valencian Community, Spain',
    period: 'Oct 1998 – Oct 1999',
    sortYear: 1999.8,
    context: 'Internship · Applied Economics Department',
    summary:
      'Undergraduate Student Research Grant from the Spanish Ministry of Education & Science, focused on cultural economics and the analysis of efficiency and productivity of cultural performances.',
    highlights: [
      'Researched for the project “Sectors Culturals com a Estratègia de Desenvolupament Territorial a les Comarques Centrals Valencianes” (Cultural Sectors as a Territorial Development Strategy in the Comarques Centrals Valencianes).',
      'Grant from Universitat de València, financed by CONCERCOST-TERRA through the Consorci de Comarques Centrals Valencianes.',
      'Department of Applied Economics · Main Researcher: Pau Rausell-Köster.',
    ],
  },
  {
    id: 'uv-bsc',
    track: 'academic',
    role: 'Degree in Economics',
    organization: 'Universitat de València',
    location: 'Valencia, Spain',
    period: 'Oct 1995 – Jul 1999',
    sortYear: 1999,
    context: 'Undergraduate Foundation',
    summary:
      'Foundational academic training in microeconomics, macroeconomics, econometrics, statistics, and quantitative methods.',
    highlights: [
      'Graduated in July 1999, launching a career spanning empirical research, teaching, and data analytics leadership.',
    ],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    index: '01.',
    title: 'Multi-sector Data & AI Consulting',
    category: 'Industry Advisory',
    detail:
      'Advised organisations and delivered quantitative analytics solutions across consulting, payments, media, and financial intelligence—translating strategic questions into practical analytical products.',
    evidence: 'EPAM Systems · PayPal · Essence Global · BJSS · IHS Markit',
  },
  {
    index: '02.',
    title: 'International Peer-Reviewed Publications',
    category: 'Research Impact',
    detail:
      'Published empirical studies across operational research, cultural economics, and survey methodology, with verified academic identity on ORCID and Google Scholar.',
    evidence: 'ORCID 0000-0003-1806-2624 · 37 archived works (2000–2015)',
  },
  {
    index: '03.',
    title: 'Higher Education Programme Governance',
    category: 'Academic Leadership',
    detail:
      'Served as Senior Lecturer in Economics and Programme Leader at GSM London, teaching statistics, econometrics, and programming while reporting KPIs to the University of Plymouth.',
    evidence: 'GSM London / University of Plymouth · 2012–2016',
  },
  {
    index: '04.',
    title: 'Applied AI & Analytics Thought Leadership',
    category: 'Published Commentary',
    detail:
      'Co-authored enterprise commentary on applied AI, quantitative measurement, and data-driven decision-making alongside popular writing on economics and behavioural science.',
    evidence: 'EPAM Systems · MasScience · Digital Strategy Guides',
  },
  {
    index: '05.',
    title: 'European Innovation Policy Research',
    category: 'Institutional Collaboration',
    detail:
      'Contributed quantitative economic analysis to the EU-backed SOSTENUTO framework examining culture as a driver of economic and social innovation across European regions.',
    evidence: 'EU SOSTENUTO Project · Econcult (Universitat de València)',
  },
  {
    index: '06.',
    title: 'Regional Merchant Analytics Leadership',
    category: 'Payments & Commerce',
    detail:
      'Served as Head of EMEA Merchant Analytics at PayPal, aligning merchant analytics and analytical strategy with regional commercial priorities.',
    evidence: 'PayPal · Head of EMEA Merchant Analytics',
  },
];

export const WRITING_AND_COMMENTARY: WritingItem[] = [
  {
    id: 'epam-mmm',
    name: 'Applied AI & Analytics Thought Leadership',
    kind: 'Thought Leadership',
    platform: 'EPAM Systems',
    description:
      'Co-authored industry articles on how artificial intelligence, econometric methods, and modern measurement frameworks (including Media Mix Modeling) inform commercial decision-making.',
    url: 'https://www.epam.com/insights',
  },
  {
    id: 'masscience',
    name: 'Essays on Economics, Psychology & Data Science',
    kind: 'Thought Leadership',
    platform: 'MasScience',
    description:
      'Popular-science columns connecting economics, behavioural psychology, and quantitative reasoning for broader audiences.',
    url: 'https://www.masscience.com/',
  },
  {
    id: 'social-media-roi',
    name: 'Making sense of social media ROI',
    kind: 'Thought Leadership',
    platform: 'Digital Strategy Guide',
    description:
      'Practical guide outlining measurement frameworks for attributing business value and economic return to digital and social media activity.',
    url: 'https://www.slideshare.net/',
  },
];

export const SOCIAL_TILES: SocialTile[] = [
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'linkedin.com/in/kproductivity',
    description: 'Full career history, consulting work, and professional network.',
    url: 'https://www.linkedin.com/in/kproductivity',
  },
  {
    id: 'x',
    platform: 'X.com',
    handle: '@kproductivity',
    description: 'Notes on applied economics, AI, analytics, and research.',
    url: 'https://x.com/kproductivity',
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: '@franciscomarcoserrano',
    description: 'Tutorials on statistics, Excel modelling, economics, and reviews.',
    url: 'https://youtube.com/@franciscomarcoserrano',
  },
  {
    id: 'github',
    platform: 'GitHub',
    handle: 'github.com/kproductivity',
    description: 'Archived repositories and the source code for this website.',
    url: 'https://github.com/kproductivity',
  },
];

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    id: 'sectors',
    index: '01',
    label: 'Sectors',
    heading: 'Industries served',
    description:
      'Cross-sector exposure across commercial enterprises, regulated industries, public policy, and higher education.',
    items: [
      {
        title: 'Payments & Financial Services',
        context: 'PayPal · BJSS (Banking) · IHS Markit',
      },
      {
        title: 'Enterprise Technology & Consulting',
        context: 'EPAM Systems · BJSS Ltd',
      },
      {
        title: 'Media, Advertising & Marketing',
        context: 'Essence Global · Digital strategy guides',
      },
      {
        title: 'Retail & Commercial Markets',
        context: 'BJSS Ltd · PayPal Merchant Analytics',
      },
      {
        title: 'Manufacturing, Utilities & Regulated',
        context: 'Esmalglass-Itaca (Ceramics) · BJSS Ltd',
      },
      {
        title: 'Higher Education & Research',
        context: 'Liverpool Online · MMU · GSM · UJI · UOC · UV',
      },
      {
        title: 'Public Sector & Policy',
        context: 'UK Public Sector · EU SOSTENUTO framework',
      },
      {
        title: 'Cultural & Creative Industries',
        context: 'Econcult · Independent consulting · Tourism, automotive & third sector',
      },
    ],
  },
  {
    id: 'skills',
    index: '02',
    label: 'Skills & Methods',
    heading: 'Quantitative toolkit',
    description:
      'Breadth from classical econometrics and operational research to applied AI, experimentation, and executive translation.',
    items: [
      {
        title: 'Econometrics & Causal Inference',
        context: 'Empirical modelling, causality & impact evaluation',
      },
      {
        title: 'Machine Learning & Predictive Modelling',
        context: 'Forecasting, data quality & reproducible pipelines',
      },
      {
        title: 'Applied AI & Solution Strategy',
        context: 'Use-case framing, advisory & architecture',
      },
      {
        title: 'Operational Research & Efficiency (DEA)',
        context: 'Productivity frontiers, DEA, PCA-MDEA & Input–Output models',
      },
      {
        title: 'Statistics & Survey Methodology',
        context: 'CAWI, CATI, sampling, questionnaires & calibration',
      },
      {
        title: 'Experimentation & Measurement',
        context: 'Budget impact, attribution & ROI frameworks',
      },
      {
        title: 'Data Strategy & Analytics Translation',
        context: 'Business intelligence, stakeholder management & executive alignment',
      },
      {
        title: 'Team Leadership, Teaching & Governance',
        context: 'Mentoring, academic KPIs, statistics & programming',
      },
    ],
  },
  {
    id: 'domains',
    index: '03',
    label: 'Business Domains',
    heading: 'Problems addressed',
    description:
      'Applied problem areas where statistical rigour directly supports commercial decisions, products, and policy.',
    items: [
      {
        title: 'Merchant & Commercial Analytics',
        context: 'EMEA merchant performance & commercial priorities',
      },
      {
        title: 'Enterprise Data & AI Transformation',
        context: 'Pre-sales scoping & client analytics roadmaps',
      },
      {
        title: 'Financial & Market Intelligence',
        context: 'Quantitative data products & forecasting',
      },
      {
        title: 'Marketing Effectiveness & Media ROI',
        context: 'Campaign monitoring & spend allocation',
      },
      {
        title: 'Productivity & Operational Efficiency',
        context: 'Benchmarking, cost structure & resource allocation',
      },
      {
        title: 'Digital Behaviour & Social Opinion',
        context: 'Audience analysis, web & electoral surveys',
      },
      {
        title: 'Regional Development & Innovation',
        context: 'Creative economy & socioeconomic impact studies',
      },
      {
        title: 'Academic Programme Leadership',
        context: 'Validation, student metrics & curriculum design',
      },
    ],
  },
];

export const ENGAGEMENT_MODES: EngagementMode[] = [
  {
    label: 'Consulting & Advisory',
    description:
      'Pre-sales scoping, AI and analytics strategy, commercial collateral, and solution framing for enterprise clients.',
    examples: 'EPAM Systems · BJSS Ltd',
  },
  {
    label: 'In-House Analytics & Leadership',
    description:
      'Leading analytics and data science teams, building predictive data products, and aligning insights with commercial priorities.',
    examples: 'PayPal · Essence Global · IHS Markit',
  },
  {
    label: 'Academic & Policy Research',
    description:
      'Peer-reviewed empirical research, university teaching and programme governance, and European innovation projects.',
    examples: 'GSM London · UOC · Econcult (UV)',
  },
];

