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

export type PublicationTopic =
  | 'Cultural Economics'
  | 'Operational Research'
  | 'Survey Methods'
  | 'Productivity & Strategy';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  year: string;
  venue: string;
  volume?: string;
  pages?: string;
  topic: PublicationTopic;
  type: 'Journal Article' | 'Research Report' | 'Working Paper / Monograph';
  summary: string;
  apaCitation: string;
  bibtex: string;
  linkLabel: string;
  linkUrl: string;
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

export const PROFILE = {
  name: 'Francisco Marco-Serrano',
  shortName: 'Francisco Marco-Serrano',
  handle: 'kproductivity',
  location: 'London, United Kingdom',
  email: 'Francis.Marco@gmail.com',
  headline: 'Bridging economics, research, and enterprise analytics.',
  lead:
    'Principal in Data Analytics Consulting at EPAM Systems, economist, and published researcher. Over twenty-five years translating quantitative rigour—from Data Envelopment Analysis and cultural economics to AI and Media Mix Modeling—into measurable organisational outcomes.',
  bioExtended:
    'Trained as an economist at the Universitat de València and affiliated in research with the Universitat Oberta de Catalunya (UOC) and Econcult, I have led data science and analytics teams across consulting, payments, media, financial information, and higher education. My work connects statistical foundations with commercial clarity—operating as an analytics translator between executive decision-makers and engineering teams.',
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
      context: 'Since 1999 across Spain & UK',
    },
    {
      value: '6 roles',
      label: 'Senior industry & academic leadership',
      context: 'EPAM, PayPal, Essence, BJSS, IHS Markit, GSM',
    },
    {
      value: '7 works',
      label: 'Selected publications listed',
      context: 'Peer-reviewed journals & EU research',
    },
    {
      value: 'London, UK',
      label: 'Current base',
      context: 'Data strategy, MMM & advisory',
    },
  ],
};

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'epam',
    track: 'professional',
    role: 'Principal, Data Analytics Consulting',
    organization: 'EPAM Systems',
    location: 'London, UK',
    period: 'Nov 2019 – Present',
    sortYear: 2026,
    context: 'Previously Senior Manager · Data Science & AI Advisory',
    summary:
      'Leading data science advisory services, commercial collateral development, and multi-disciplinary data product teams delivering operational and tactical analytics solutions.',
    highlights: [
      'Progressed from Senior Manager to Principal within EPAM Systems Data Analytics Consulting.',
      'Directs client advisory engagements linking enterprise strategy to statistical modelling, machine learning, and data product delivery.',
      'Co-authored EPAM Systems thought leadership on artificial intelligence, Media Mix Modeling (MMM), and data-driven marketing effectiveness.',
      'Supports pre-sales scoping and solution architecture across global enterprise accounts.',
    ],
  },
  {
    id: 'paypal',
    track: 'professional',
    role: 'Head of EMEA Merchant Analytics',
    organization: 'PayPal',
    location: 'London, UK',
    period: 'Dates TBC',
    sortYear: 2020.5,
    context: 'Payments & Merchant Analytics',
    summary:
      'Led merchant analytics across the EMEA region, aligning data science and analytical strategy with commercial priorities for PayPal’s merchant business.',
    highlights: [],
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

export const PUBLICATIONS: Publication[] = [
  {
    id: 'creative-industries-causality',
    title: 'Economic development and the creative industries: a tale of causality',
    authors: 'Marco-Serrano, F., Rausell-Köster, P., & Abeledo-Sanchis, R.',
    year: '2014',
    venue: 'Creative Industries Journal',
    volume: 'Vol. 7, Issue 2',
    pages: 'pp. 81–91',
    topic: 'Cultural Economics',
    type: 'Journal Article',
    summary:
      'Builds an empirical framework using European regional data to test the bidirectional causality and feedback loops between regional GDP per capita and employment intensity in cultural and creative sectors.',
    apaCitation:
      'Marco-Serrano, F., Rausell-Köster, P., & Abeledo-Sanchis, R. (2014). Economic development and the creative industries: a tale of causality. Creative Industries Journal, 7(2), 81–91.',
    bibtex: `@article{marco2014creative,
  title={Economic development and the creative industries: a tale of causality},
  author={Marco-Serrano, Francisco and Rausell-K{\\"o}ster, Pau and Abeledo-Sanchis, Ra{\\'u}l},
  journal={Creative Industries Journal},
  volume={7},
  number={2},
  pages={81--91},
  year={2014}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl:
      'https://scholar.google.com/scholar?q=%22Economic+development+and+the+creative+industries%3A+a+tale+of+causality%22',
  },
  {
    id: 'sostenuto-culture-innovation',
    title: 'Culture as a factor of economic and social innovation',
    authors: 'Rausell-Köster, P., Marco-Serrano, F., Abeledo-Sanchis, R., et al.',
    year: '2012',
    venue: 'EU SOSTENUTO Project · Econcult, Universitat de València',
    topic: 'Cultural Economics',
    type: 'Research Report',
    summary:
      'Institutional research report produced within the European Union SOSTENUTO programme investigating how cultural dynamics foster socio-economic innovation and regional welfare.',
    apaCitation:
      'Rausell-Köster, P., Marco-Serrano, F., Abeledo-Sanchis, R., et al. (2012). Culture as a factor of economic and social innovation. SOSTENUTO Project, Econcult, Universitat de València.',
    bibtex: `@techreport{sostenuto2012culture,
  title={Culture as a factor of economic and social innovation},
  author={Rausell-K{\\"o}ster, Pau and Marco-Serrano, Francisco and Abeledo-Sanchis, Ra{\\'u}l},
  institution={Econcult, Universitat de València (EU SOSTENUTO Project)},
  year={2012}
}`,
    linkLabel: 'Search on Google Scholar',
    linkUrl:
      'https://scholar.google.com/scholar?q=%22Culture+as+a+factor+of+economic+and+social+innovation%22+SOSTENUTO',
  },
  {
    id: 'encuestas-electorales-online',
    title: 'Encuestas electorales online: nuevos retos, viejos problemas',
    authors: 'Pavía Miralles, J. M., Rausell-Köster, P., Marco-Serrano, F., & Coll Serrano, V.',
    year: '2011',
    venue: 'REIS: Revista Española de Investigaciones Sociológicas',
    volume: 'No. 135 (Jul–Sep 2011)',
    pages: 'pp. 107–122',
    topic: 'Survey Methods',
    type: 'Journal Article',
    summary:
      'Examines methodological challenges, non-response bias, and calibration/post-stratification techniques using Spain’s first scientific online electoral poll (2010 University of Valencia chancellor elections).',
    apaCitation:
      'Pavía Miralles, J. M., Rausell-Köster, P., Marco-Serrano, F., & Coll Serrano, V. (2011). Encuestas electorales online: nuevos retos, viejos problemas. REIS: Revista Española de Investigaciones Sociológicas, 135, 107–122.',
    bibtex: `@article{pavia2011encuestas,
  title={Encuestas electorales online: nuevos retos, viejos problemas},
  author={Pav{\\'i}a Miralles, Jos{\\'e} Manuel and Rausell-K{\\"o}ster, Pau and Marco-Serrano, Francisco and Coll Serrano, Vicente},
  journal={REIS: Revista Espa{\\~n}ola de Investigaciones Sociol{\\'o}gicas},
  number={135},
  pages={107--122},
  year={2011}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl:
      'https://scholar.google.com/scholar?q=%22Encuestas+electorales+online%3A+nuevos+retos%2C+viejos+problemas%22',
  },
  {
    id: 'performing-arts-efficiency',
    title:
      'Monitoring managerial efficiency in the performing arts: A regional theatres network perspective',
    authors: 'Marco-Serrano, F.',
    year: '2006',
    venue: 'Annals of Operations Research',
    volume: 'Vol. 145, Issue 1',
    pages: 'pp. 167–181',
    topic: 'Operational Research',
    type: 'Journal Article',
    summary:
      'Applies Data Envelopment Analysis (DEA) frameworks to evaluate technical and managerial efficiency over time within the regional theatre network Circuït Teatral Valencià.',
    apaCitation:
      'Marco-Serrano, F. (2006). Monitoring managerial efficiency in the performing arts: A regional theatres network perspective. Annals of Operations Research, 145(1), 167–181.',
    bibtex: `@article{marco2006monitoring,
  title={Monitoring managerial efficiency in the performing arts: A regional theatres network perspective},
  author={Marco-Serrano, Francisco},
  journal={Annals of Operations Research},
  volume={145},
  number={1},
  pages={167--181},
  year={2006}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl:
      'https://scholar.google.com/scholar?q=%22Monitoring+managerial+efficiency+in+the+performing+arts%22',
  },
  {
    id: 'authors-rights-pca-mdea',
    title:
      "Analysis of the authors' rights collection frontier using PCA-MDEA: an application to the Valencia region",
    authors: 'Marco-Serrano, F., Rausell-Köster, P., & Carrasco-Arroyo, S.',
    year: '2002',
    venue: 'Pesquisa Operacional',
    volume: 'Vol. 22, No. 2',
    pages: 'pp. 147–164',
    topic: 'Operational Research',
    type: 'Journal Article',
    summary:
      "Integrates Principal Component Analysis with multidimensional Data Envelopment Analysis (PCA-MDEA) to model the collection efficiency frontier for authors' rights across the Valencia region.",
    apaCitation:
      "Marco-Serrano, F., Rausell-Köster, P., & Carrasco-Arroyo, S. (2002). Analysis of the authors' rights collection frontier using PCA-MDEA: an application to the Valencia region. Pesquisa Operacional, 22(2), 147–164.",
    bibtex: `@article{marco2002analysis,
  title={Analysis of the authors' rights collection frontier using PCA-MDEA: an application to the Valencia region},
  author={Marco-Serrano, Francisco and Rausell-K{\\"o}ster, Pau and Carrasco-Arroyo, Salvador},
  journal={Pesquisa Operacional},
  volume={22},
  number={2},
  pages={147--164},
  year={2002}
}`,
    linkLabel: 'View on Google Scholar',
    linkUrl:
      'https://scholar.google.com/scholar?q=%22Analysis+of+the+authors%27+rights+collection+frontier+using+PCA-MDEA%22',
  },
  {
    id: 'ceramic-tiles-dea',
    title:
      'Strategic Efficiency. An Example using Data Envelopment Analysis in the Spanish Ceramic Tiles Industry',
    authors: 'Marco-Serrano, F.',
    year: 'Working Paper',
    venue: 'Applied Efficiency & Industrial Economics',
    topic: 'Productivity & Strategy',
    type: 'Working Paper / Monograph',
    summary:
      'Applies non-parametric frontier techniques (DEA) to assess strategic efficiency, productivity, and shareholder value creation across firms in the Spanish ceramic tiles manufacturing cluster.',
    apaCitation:
      'Marco-Serrano, F. Strategic Efficiency. An Example using Data Envelopment Analysis in the Spanish Ceramic Tiles Industry.',
    bibtex: `@unpublished{marco_ceramic_dea,
  title={Strategic Efficiency. An Example using Data Envelopment Analysis in the Spanish Ceramic Tiles Industry},
  author={Marco-Serrano, Francisco}
}`,
    linkLabel: 'Search on ResearchGate',
    linkUrl:
      'https://www.researchgate.net/search/publication?q=Strategic+Efficiency+Spanish+Ceramic+Tiles+Industry+Marco-Serrano',
  },
  {
    id: 'procurement-efficiency',
    title:
      'Análisis conceptual de la eficiencia del proceso de aprovisionamiento: propuesta para una herramienta de monitorización gerencial',
    authors: 'Marco-Serrano, F.',
    year: 'Monograph',
    venue: 'Operations & Management Control',
    topic: 'Productivity & Strategy',
    type: 'Working Paper / Monograph',
    summary:
      'Proposes a conceptual framework and management monitoring tool for evaluating procurement process efficiency and total cost of ownership.',
    apaCitation:
      'Marco-Serrano, F. Análisis conceptual de la eficiencia del proceso de aprovisionamiento: propuesta para una herramienta de monitorización gerencial.',
    bibtex: `@unpublished{marco_aprovisionamiento,
  title={An{\\'a}lisis conceptual de la eficiencia del proceso de aprovisionamiento: propuesta para una herramienta de monitorizaci{\\'o}n gerencial},
  author={Marco-Serrano, Francisco}
}`,
    linkLabel: 'Search on ResearchGate',
    linkUrl:
      'https://www.researchgate.net/search/publication?q=eficiencia+proceso+aprovisionamiento+Marco-Serrano',
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    index: '01.',
    title: 'Multi-sector Data & AI Consulting Leadership',
    category: 'Industry Leadership',
    detail:
      'Built and guided data science and analytics teams across consulting, media, and financial intelligence—translating strategic questions into production analytical products.',
    evidence: 'EPAM Systems · PayPal · Essence Global · BJSS · IHS Markit',
  },
  {
    index: '02.',
    title: 'International Peer-Reviewed Publications',
    category: 'Research Impact',
    detail:
      'Published empirical studies across operational research, cultural economics, and survey methodology, with verified academic identity on ORCID and Google Scholar.',
    evidence: 'ORCID 0000-0003-1806-2624 · 4 peer-reviewed journals',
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
    title: 'AI & Media Mix Modeling Thought Leadership',
    category: 'Published Commentary',
    detail:
      'Co-authored enterprise guidance on AI integration in Media Mix Modeling and published accessible writing on social media ROI, economics, and behavioural science.',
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
    name: 'AI & Media Mix Modeling Thought Leadership',
    kind: 'Thought Leadership',
    platform: 'EPAM Systems',
    description:
      'Co-authored industry articles examining how artificial intelligence augments Media Mix Modeling (MMM), marketing measurement, and budget planning.',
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
