import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Search,
  X,
} from 'lucide-react';
import {
  PUBLICATIONS,
  type Publication,
  type PublicationTopic,
} from '../data/profile';
import researchDeskImg from '../assets/images/research_monograph_desk_1798491686818.jpg';

const TOPICS: Array<'All' | PublicationTopic> = [
  'All',
  'Cultural Economics',
  'Operational Research',
  'Survey Methods',
  'Productivity & Strategy',
];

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface border border-hairline rounded-xl p-6 md:p-8 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="text-xs text-ink-muted">
            <span>{publication.type}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>{publication.topic}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-tabular">{publication.year}</span>
          </div>

          <button
            type="button"
            aria-label="Close publication details"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-muted hover:text-ink hover:bg-canvas transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h3
          id="citation-modal-title"
          className="mt-3 font-display text-2xl font-medium tracking-tight text-ink"
        >
          {publication.title}
        </h3>

        <p className="mt-2 text-sm text-ink-secondary">{publication.authors}</p>

        <p className="mt-1 text-sm text-ink-muted">
          <span className="italic">{publication.venue}</span>
          {publication.volume ? `, ${publication.volume}` : ''}
          {publication.pages ? `, ${publication.pages}` : ''}
        </p>

        <p className="mt-5 text-[15px] leading-relaxed text-ink-secondary">
          {publication.summary}
        </p>

        <div className="mt-6 pt-6 border-t border-hairline space-y-4">
          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold text-ink">APA Citation</span>
              <button
                type="button"
                onClick={() => copyText(publication.apaCitation, 'apa')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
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
            <p className="p-3.5 text-xs leading-relaxed text-ink-secondary bg-canvas border border-hairline rounded-md">
              {publication.apaCitation}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold text-ink">BibTeX</span>
              <button
                type="button"
                onClick={() => copyText(publication.bibtex, 'bibtex')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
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
            <pre className="p-3.5 text-xs leading-relaxed font-mono-tabular text-ink-secondary bg-canvas border border-hairline rounded-md overflow-x-auto">
              {publication.bibtex}
            </pre>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
          <a
            href={publication.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            {publication.linkLabel}
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-ink-secondary hover:text-ink transition-colors cursor-pointer"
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
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Publication | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchesTopic = topic === 'All' || pub.topic === topic;
      if (!matchesTopic) return false;
      if (!normalized) return true;
      return (
        pub.title.toLowerCase().includes(normalized) ||
        pub.authors.toLowerCase().includes(normalized) ||
        pub.venue.toLowerCase().includes(normalized) ||
        pub.summary.toLowerCase().includes(normalized) ||
        pub.year.toLowerCase().includes(normalized)
      );
    });
  }, [topic, query]);

  return (
    <section
      id="publications"
      className="py-20 md:py-24 border-b border-hairline scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Editorial intro split with research monograph image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-12 border-b border-hairline">
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-xs font-medium text-ink-muted mb-2">
              Google Scholar &amp; ORCID Indexed Work
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink">
              Selected publications and research
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary max-w-2xl">
              Peer-reviewed articles, European research reports, and applied
              monographs across cultural economics, Data Envelopment Analysis,
              and survey methodology. Select any entry to inspect its abstract
              and copy APA or BibTeX citations.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a
                href="https://scholar.google.com/citations?user=6gMzuYYAAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-hover underline-offset-4 hover:underline"
              >
                Google Scholar profile
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-hairline" aria-hidden="true">
                |
              </span>
              <a
                href="https://orcid.org/0000-0003-1806-2624"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono-tabular text-xs text-ink-secondary hover:text-ink underline-offset-4 hover:underline"
              >
                ORCID 0000-0003-1806-2624
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-56 lg:h-full min-h-[210px] w-full overflow-hidden rounded-xl border border-hairline bg-surface">
              {!imgFailed ? (
                <img
                  src={researchDeskImg}
                  alt="Open academic monograph featuring geometric statistical line graphs beside a brushed steel fountain pen on a light stone desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-canvas text-ink-muted">
                  <BookOpen className="w-6 h-6 mb-2" />
                  <span className="text-xs font-medium">
                    Economics &amp; Operational Research Archive
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Interactive topic filter & search */}
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter publications by topic"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0"
          >
            {TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  topic === item
                    ? 'bg-accent text-white border-accent'
                    : 'bg-surface text-ink-secondary border-hairline hover:text-ink'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <label className="relative block w-full md:w-64 shrink-0">
            <span className="sr-only">Search publications</span>
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, journal, year"
              className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-hairline rounded-md text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
            />
          </label>
        </div>

        {/* Publication index */}
        <div className="mt-8 divide-y divide-hairline border-t border-b border-hairline">
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-ink-secondary">
                No publications match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTopic('All');
                  setQuery('');
                }}
                className="mt-3 text-xs font-medium text-accent hover:text-accent-hover underline underline-offset-4 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map((pub) => (
              <article
                key={pub.id}
                className="py-6 group grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-2 font-mono-tabular text-xs text-ink-muted pt-1">
                  {pub.year}
                </div>

                <div className="md:col-span-8">
                  <button
                    type="button"
                    onClick={() => setSelected(pub)}
                    className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    <h3 className="font-display text-xl font-medium tracking-tight text-ink group-hover:text-accent transition-colors">
                      {pub.title}
                    </h3>
                  </button>

                  <p className="mt-1.5 text-sm text-ink-secondary">{pub.authors}</p>

                  <p className="mt-1 text-xs text-ink-muted">
                    <span className="italic">{pub.venue}</span>
                    {pub.volume ? ` · ${pub.volume}` : ''}
                    {pub.pages ? ` · ${pub.pages}` : ''}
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
                    className="text-xs font-medium text-ink-secondary hover:text-accent underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    Abstract &amp; cite
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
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
