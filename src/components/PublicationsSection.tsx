import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Download,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_BIBTEX_EXPORT,
  PUBLICATIONS,
  type Publication,
  type PublicationTopic,
  type PublicationType,
} from '../data/publications';
import researchDeskImg from '../assets/images/research_monograph_desk_1798491686818.jpg';

const TOPICS: Array<'All' | PublicationTopic> = [
  'All',
  'Cultural Economics',
  'Operational Research',
  'Survey & Data',
  'Productivity & Strategy',
  'Policy & Economy',
];

const TYPES: Array<'All Types' | PublicationType> = [
  'All Types',
  'Journal Article',
  'Book Chapter',
  'Conference Paper',
  'Research Report',
  'Monograph / Book',
  'Working Paper',
];

const INITIAL_VISIBLE = 12;

function CitationModal({
  publication,
  onClose,
}: {
  publication: Publication;
  onClose: () => void;
}) {
  const [copiedFormat, setCopiedFormat] = useState<'apa' | 'bibtex' | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const copyText = async (text: string, format: 'apa' | 'bibtex') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFormat(format);
      window.setTimeout(() => setCopiedFormat(null), 2000);
    } catch {
      setCopiedFormat(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="citation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-canvas/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-paper-bright border border-paper-rule border-t-4 border-t-oxblood rounded-sm p-6 md:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="font-mono-tabular text-xs text-paper-muted">
            <span>{publication.type}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>{publication.topic}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>{publication.year}</span>
          </div>

          <button
            type="button"
            aria-label="Close publication details"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-paper-muted hover:text-paper-ink hover:bg-paper transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h3
          id="citation-modal-title"
          className="mt-3 font-display text-2xl font-medium tracking-tight text-paper-ink"
        >
          {publication.title}
        </h3>

        <p className="mt-2 text-sm text-paper-secondary">{publication.authors}</p>

        <p className="mt-1 text-sm text-paper-muted">
          <span className="italic">{publication.venue}</span>
          {publication.volume ? `, ${publication.volume}` : ''}
          {publication.pages ? `, ${publication.pages}` : ''}
        </p>

        {publication.summary && (
          <p className="mt-5 text-[15px] leading-relaxed text-paper-secondary">
            {publication.summary}
          </p>
        )}

        <div className="mt-6 pt-6 border-t border-paper-rule space-y-4">
          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold text-paper-ink">
                APA Citation
              </span>
              <button
                type="button"
                onClick={() => copyText(publication.apaCitation, 'apa')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-oxblood hover:text-oxblood-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood rounded-sm"
              >
                {copiedFormat === 'apa' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy APA
                  </>
                )}
              </button>
            </div>
            <p className="p-3.5 text-xs leading-relaxed text-paper-secondary bg-paper border border-paper-rule rounded-sm">
              {publication.apaCitation}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold text-paper-ink">BibTeX</span>
              <button
                type="button"
                onClick={() => copyText(publication.bibtex, 'bibtex')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-oxblood hover:text-oxblood-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood rounded-sm"
              >
                {copiedFormat === 'bibtex' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy BibTeX
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 text-xs leading-relaxed font-mono-tabular text-paper-secondary bg-paper border border-paper-rule rounded-sm overflow-x-auto">
              {publication.bibtex}
            </pre>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-paper-rule flex flex-wrap items-center justify-between gap-4">
          <a
            href={publication.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-ink-text bg-oxblood-btn hover:bg-oxblood-btn-hover rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood focus-visible:ring-offset-2"
          >
            {publication.linkLabel}
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-paper-secondary hover:text-paper-ink transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PublicationsSection() {
  const [topic, setTopic] = useState<'All' | PublicationTopic>('All');
  const [pubType, setPubType] = useState<'All Types' | PublicationType>(
    'All Types'
  );
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Publication | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const journalCount = useMemo(
    () => PUBLICATIONS.filter((p) => p.type === 'Journal Article').length,
    []
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return [...PUBLICATIONS]
      .sort((a, b) => b.sortYear - a.sortYear)
      .filter((pub) => {
        const matchesTopic = topic === 'All' || pub.topic === topic;
        const matchesType = pubType === 'All Types' || pub.type === pubType;
        if (!matchesTopic || !matchesType) return false;
        if (!normalized) return true;
        return (
          pub.title.toLowerCase().includes(normalized) ||
          pub.authors.toLowerCase().includes(normalized) ||
          pub.venue.toLowerCase().includes(normalized) ||
          (pub.summary ?? '').toLowerCase().includes(normalized) ||
          pub.year.toLowerCase().includes(normalized)
        );
      });
  }, [topic, pubType, query]);

  const isFiltered =
    topic !== 'All' || pubType !== 'All Types' || query.trim().length > 0;

  const visibleItems =
    isFiltered || showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);

  const handleDownloadBibtex = () => {
    const blob = new Blob([ALL_BIBTEX_EXPORT], {
      type: 'application/x-bibtex;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'francisco-marco-serrano-publications.bib';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="publications"
      className="py-20 md:py-24 bg-paper text-paper-ink border-b border-paper-rule scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Editorial intro split with research monograph plate */}
        <div className="border-t-2 border-paper-ink pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-12 border-b border-paper-rule">
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="font-mono-tabular text-xs font-medium text-oxblood mb-2">
              Google Scholar &amp; ORCID Archive · 2000–2015
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-paper-ink">
              Publications and research archive
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-paper-secondary max-w-2xl">
              {PUBLICATIONS.length} works imported from Google Scholar—including{' '}
              {journalCount} journal articles, book chapters, conference papers,
              European research reports, and applied monographs. Select any entry
              to copy APA or BibTeX citations.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href="https://scholar.google.com/citations?user=6gMzuYYAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-oxblood hover:text-oxblood-hover underline-offset-4 hover:underline"
              >
                Google Scholar profile
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-paper-rule" aria-hidden="true">
                |
              </span>
              <a
                href="https://orcid.org/0000-0003-1806-2624"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tabular text-xs text-paper-secondary hover:text-paper-ink underline-offset-4 hover:underline"
              >
                ORCID 0000-0003-1806-2624
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-paper-rule" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={handleDownloadBibtex}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-paper-secondary hover:text-oxblood underline-offset-4 hover:underline cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download all BibTeX
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 print:hidden">
            <div className="relative h-56 lg:h-full min-h-[210px] w-full overflow-hidden rounded-sm border border-paper-rule bg-paper-bright">
              {!imgFailed ? (
                <img
                  src={researchDeskImg}
                  alt="Open academic monograph featuring geometric statistical line graphs beside a brushed steel fountain pen on a light stone desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover contrast-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-paper-bright text-paper-muted">
                  <BookOpen className="w-6 h-6 mb-2" />
                  <span className="text-xs font-medium">
                    Economics &amp; Operational Research Archive
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Interactive topic filter, format selector, and search */}
        <div className="mt-8 space-y-4 print:hidden">
          <div
            role="group"
            aria-label="Filter publications by topic"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood ${
                  topic === item
                    ? 'bg-oxblood-btn text-ink-text border-oxblood-btn'
                    : 'bg-paper-bright text-paper-secondary border-paper-rule hover:text-paper-ink hover:border-paper-ink/40'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-paper-muted">
                <span>Format</span>
                <select
                  value={pubType}
                  onChange={(e) =>
                    setPubType(e.target.value as 'All Types' | PublicationType)
                  }
                  className="px-3 py-2 text-xs font-medium bg-paper-bright border border-paper-rule rounded-sm text-paper-ink focus:outline-none focus:ring-2 focus:ring-oxblood focus:border-oxblood"
                >
                  {TYPES.map((typeOption) => (
                    <option key={typeOption} value={typeOption}>
                      {typeOption}
                    </option>
                  ))}
                </select>
              </label>

              <p className="font-mono-tabular text-xs text-paper-muted">
                Showing {visibleItems.length} of {filtered.length}
                {isFiltered ? ' matching' : ''} works
              </p>
            </div>

            <label className="relative block w-full sm:w-64 shrink-0">
              <span className="sr-only">Search publications</span>
              <Search
                aria-hidden="true"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-paper-muted pointer-events-none"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, journal"
                className="w-full pl-9 pr-3 py-2 text-sm bg-paper-bright border border-paper-rule rounded-sm text-paper-ink placeholder:text-paper-muted focus:outline-none focus:ring-2 focus:ring-oxblood focus:border-oxblood"
              />
            </label>
          </div>
        </div>

        {/* Publication bibliography ledger */}
        <div className="mt-6 divide-y divide-paper-rule border-t-2 border-t-paper-ink border-b border-b-paper-rule">
          {visibleItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-paper-secondary">
                No publications match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTopic('All');
                  setPubType('All Types');
                  setQuery('');
                }}
                className="mt-3 text-xs font-medium text-oxblood hover:text-oxblood-hover underline underline-offset-4 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            visibleItems.map((pub) => (
              <article
                key={pub.id}
                className="py-5 group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start"
              >
                <div className="md:col-span-2 font-mono-tabular text-xs font-medium text-paper-muted pt-1">
                  {pub.year}
                </div>

                <div className="md:col-span-8">
                  <button
                    type="button"
                    onClick={() => setSelected(pub)}
                    className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood rounded-sm"
                  >
                    <h3
                      lang={
                        /[áéíóúñàè]|(\b(las|los|el|del|una|como|sector|análisis|eficiencia|cultura|encuestas)\b)/i.test(
                          pub.title
                        )
                          ? 'es'
                          : 'en'
                      }
                      className="font-display text-lg md:text-xl font-medium tracking-tight text-paper-ink group-hover:text-oxblood transition-colors"
                    >
                      {pub.title}
                    </h3>
                  </button>

                  <p className="mt-1 text-sm text-paper-secondary">{pub.authors}</p>

                  <p className="mt-1 text-xs text-paper-muted">
                    <span className="italic">{pub.venue}</span>
                    {pub.volume ? ` · ${pub.volume}` : ''}
                    {pub.pages ? ` · ${pub.pages}` : ''}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {pub.type}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {pub.topic}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setSelected(pub)}
                    className="text-xs font-medium text-paper-secondary hover:text-oxblood underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood rounded-sm"
                  >
                    Cite &amp; details
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Show all / collapse control */}
        {!isFiltered && filtered.length > INITIAL_VISIBLE && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-5 py-2.5 text-sm font-medium text-paper-ink bg-paper-bright border border-paper-rule hover:border-paper-ink rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood"
            >
              {showAll
                ? `Show recent ${INITIAL_VISIBLE} works`
                : `Show all ${filtered.length} publications`}
            </button>
          </div>
        )}
      </div>

      {selected && (
        <CitationModal
          publication={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
