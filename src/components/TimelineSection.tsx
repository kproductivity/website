import { useMemo, useState } from 'react';
import { Columns2, List } from 'lucide-react';
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/profile';

type TrackFilter = 'all' | 'professional' | 'academic';
type LayoutMode = 'chronological' | 'split';

function TimelineItem({
  entry,
  isLast = false,
}: {
  entry: TimelineEntry;
  isLast?: boolean;
}) {
  const [expanded, setExpanded] = useState(true);

  return (
    <article className={`relative pl-7 ${isLast ? 'pb-2' : 'pb-10'}`}>
      {/* Hairline vertical timeline stem */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[5px] top-2 bottom-0 w-px bg-paper-rule"
        />
      )}
      {/* Timeline axis marker */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-[7px] w-[11px] h-[11px] rounded-full border ${
          entry.track === 'professional'
            ? 'bg-oxblood border-oxblood'
            : 'bg-paper-bright border-paper-ink'
        }`}
      />

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-mono-tabular text-xs font-medium text-paper-muted">
          {entry.period}
        </p>
        <p className="text-xs text-paper-muted">
          {entry.track === 'professional' ? 'Professional' : 'Academic & Research'}
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          {entry.location}
        </p>
      </div>

      <h3 className="mt-1.5 font-display text-xl font-medium tracking-tight text-paper-ink">
        {entry.role}
      </h3>

      <p className="mt-0.5 text-sm font-medium text-oxblood">
        {entry.organization}
        {entry.context && (
          <>
            <span className="mx-2 text-paper-muted font-normal" aria-hidden="true">
              /
            </span>
            <span className="text-paper-secondary font-normal">{entry.context}</span>
          </>
        )}
      </p>

      <p className="mt-3 text-[15px] leading-relaxed text-paper-secondary max-w-2xl">
        {entry.summary}
      </p>

      {entry.highlights.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-xs font-medium text-paper-muted hover:text-oxblood underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood rounded-sm"
          >
            {expanded ? 'Hide key responsibilities' : 'Show key responsibilities'}
          </button>

          {expanded && (
            <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-paper-secondary">
              {entry.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1 h-1 rounded-full bg-oxblood shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}

export default function TimelineSection() {
  const [filter, setFilter] = useState<TrackFilter>('all');
  const [layout, setLayout] = useState<LayoutMode>('split');

  const sortedAll = useMemo(
    () => [...TIMELINE_ENTRIES].sort((a, b) => b.sortYear - a.sortYear),
    []
  );

  const professionalEntries = useMemo(
    () => sortedAll.filter((item) => item.track === 'professional'),
    [sortedAll]
  );

  const academicEntries = useMemo(
    () => sortedAll.filter((item) => item.track === 'academic'),
    [sortedAll]
  );

  const filteredEntries = useMemo(() => {
    if (filter === 'professional') return professionalEntries;
    if (filter === 'academic') return academicEntries;
    return sortedAll;
  }, [filter, professionalEntries, academicEntries, sortedAll]);

  const showSplit = filter === 'all' && layout === 'split';

  return (
    <section
      id="timeline"
      className="py-20 md:py-24 bg-paper-bright text-paper-ink scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="border-t-2 border-paper-ink pt-8 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-paper-rule">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium text-oxblood mb-2">
              Career &amp; Scholarship
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-paper-ink">
              Professional and academic timeline
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-paper-secondary">
              Two parallel threads—analytics consulting and payments leadership
              in London alongside empirical economics research spanning Spain
              and the UK.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Functional filter segmented control */}
            <div
              role="group"
              aria-label="Filter timeline track"
              className="inline-flex items-center p-1 bg-paper border border-paper-rule rounded-sm"
            >
              {(
                [
                  { id: 'all', label: 'Combined' },
                  { id: 'professional', label: 'Professional' },
                  { id: 'academic', label: 'Academic' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood ${
                    filter === tab.id
                      ? 'bg-oxblood-btn text-ink-text'
                      : 'text-paper-secondary hover:text-paper-ink'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filter === 'all' && (
              <div
                role="group"
                aria-label="Timeline layout"
                className="hidden lg:inline-flex items-center p-1 bg-paper border border-paper-rule rounded-sm"
              >
                <button
                  type="button"
                  onClick={() => setLayout('split')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood ${
                    layout === 'split'
                      ? 'bg-paper-bright text-paper-ink border border-paper-rule'
                      : 'text-paper-muted hover:text-paper-ink border border-transparent'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Side-by-side
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('chronological')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood ${
                    layout === 'chronological'
                      ? 'bg-paper-bright text-paper-ink border border-paper-rule'
                      : 'text-paper-muted hover:text-paper-ink border border-transparent'
                  }`}
                >
                  <List className="w-3.5 h-3.5" aria-hidden="true" />
                  Single stream
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Legend line */}
        <div className="mt-6 mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-paper-muted">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-oxblood border border-oxblood"
            />
            Professional &amp; Consulting Roles
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-paper-bright border border-paper-ink"
            />
            Academic Appointments, Degrees &amp; Research
          </span>
        </div>

        {showSplit ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0">
            <div className="lg:pr-12">
              <h3 className="text-sm font-semibold text-paper-ink pb-3 mb-7 border-b-2 border-paper-ink flex items-baseline justify-between gap-4">
                <span>Professional Experience</span>
                <span className="font-mono-tabular font-normal text-xs text-paper-muted">
                  2000–Present
                </span>
              </h3>
              <div>
                {professionalEntries.map((entry, idx) => (
                  <div key={entry.id}>
                    {entry.id === 'business-research-consultant' && (
                      <div className="relative pl-7 pb-8">
                        <span
                          aria-hidden="true"
                          className="absolute left-[5px] top-0 bottom-0 w-px border-l border-dashed border-paper-rule"
                        />
                        <p className="font-mono-tabular text-[11px] text-paper-muted">
                          Oct 2012 – Jan 2016 · Full-time lecturing at GSM London
                          (see Academic Track)
                        </p>
                      </div>
                    )}
                    <TimelineItem
                      entry={entry}
                      isLast={idx === professionalEntries.length - 1}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:pl-12 lg:border-l lg:border-paper-rule">
              <h3 className="text-sm font-semibold text-paper-ink pb-3 mb-7 border-b-2 border-paper-ink flex items-baseline justify-between gap-4">
                <span>Academic &amp; Research Track</span>
                <span className="font-mono-tabular font-normal text-xs text-paper-muted">
                  1995–Present
                </span>
              </h3>
              <div>
                {academicEntries.map((entry, idx) => (
                  <TimelineItem
                    key={entry.id}
                    entry={entry}
                    isLast={idx === academicEntries.length - 1}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl">
            {filteredEntries.map((entry, idx) => (
              <div key={entry.id}>
                {filter === 'professional' &&
                  entry.id === 'business-research-consultant' && (
                    <div className="relative pl-7 pb-8">
                      <span
                        aria-hidden="true"
                        className="absolute left-[5px] top-0 bottom-0 w-px border-l border-dashed border-paper-rule"
                      />
                      <p className="font-mono-tabular text-[11px] text-paper-muted">
                        Oct 2012 – Jan 2016 · Full-time lecturing at GSM London
                        (see Academic Track)
                      </p>
                    </div>
                  )}
                <TimelineItem
                  entry={entry}
                  isLast={idx === filteredEntries.length - 1}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
