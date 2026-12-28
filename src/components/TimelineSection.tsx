import { useMemo, useState } from 'react';
import { Columns2, List } from 'lucide-react';
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/profile';

type TrackFilter = 'all' | 'professional' | 'academic';
type LayoutMode = 'chronological' | 'split';

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <article className="group relative pl-7 pb-10 last:pb-2">
      {/* Hairline vertical timeline stem */}
      <span
        aria-hidden="true"
        className="absolute left-[5px] top-2 bottom-0 w-px bg-hairline group-last:hidden"
      />
      {/* Timeline axis marker */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-[7px] w-[11px] h-[11px] rounded-full border ${
          entry.track === 'professional'
            ? 'bg-accent border-accent'
            : 'bg-surface border-ink'
        }`}
      />

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-mono-tabular text-xs font-medium text-ink-muted">
          {entry.period}
        </p>
        <p className="text-xs text-ink-muted">
          {entry.track === 'professional' ? 'Professional' : 'Academic & Research'}
          <span className="mx-1.5" aria-hidden="true">
            ·
          </span>
          {entry.location}
        </p>
      </div>

      <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink">
        {entry.role}
      </h3>

      <p className="mt-0.5 text-sm font-medium text-accent">
        {entry.organization}
        {entry.context && (
          <>
            <span className="mx-2 text-ink-muted font-normal" aria-hidden="true">
              /
            </span>
            <span className="text-ink-secondary font-normal">{entry.context}</span>
          </>
        )}
      </p>

      <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary max-w-2xl">
        {entry.summary}
      </p>

      {entry.highlights.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          >
            {expanded ? 'Hide key responsibilities' : 'Show key responsibilities'}
          </button>

          {expanded && (
            <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-ink-secondary">
              {entry.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1 h-1 rounded-full bg-ink-muted shrink-0"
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
      className="py-20 md:py-24 border-b border-hairline scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-ink-muted mb-2">
              Career &amp; Scholarship
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink">
              Professional and academic timeline
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
              Two parallel threads—enterprise data analytics leadership in London and
              empirical economics research spanning Spain and the UK.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Functional filter segmented control */}
            <div
              role="group"
              aria-label="Filter timeline track"
              className="inline-flex items-center p-1 bg-surface border border-hairline rounded-lg"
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
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    filter === tab.id
                      ? 'bg-accent text-white'
                      : 'text-ink-secondary hover:text-ink'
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
                className="hidden lg:inline-flex items-center p-1 bg-surface border border-hairline rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setLayout('split')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    layout === 'split'
                      ? 'bg-canvas text-ink'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Side-by-side
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('chronological')}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    layout === 'chronological'
                      ? 'bg-canvas text-ink'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <List className="w-3.5 h-3.5" aria-hidden="true" />
                  Single stream
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Legend line (plain text + tiny matching marker) */}
        <div className="mt-6 mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-accent border border-accent"
            />
            Professional &amp; Consulting Roles
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full bg-surface border border-ink"
            />
            Academic Appointments, Degrees &amp; Research
          </span>
        </div>

        {showSplit ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
            <div>
              <h3 className="text-sm font-semibold text-ink pb-3 mb-6 border-b border-hairline">
                Professional Experience
                <span className="ml-2 font-mono-tabular font-normal text-ink-muted">
                  2016–Present
                </span>
              </h3>
              <div>
                {professionalEntries.map((entry) => (
                  <TimelineItem key={entry.id} entry={entry} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-ink pb-3 mb-6 border-b border-hairline">
                Academic &amp; Research Track
                <span className="ml-2 font-mono-tabular font-normal text-ink-muted">
                  1995–Present
                </span>
              </h3>
              <div>
                {academicEntries.map((entry) => (
                  <TimelineItem key={entry.id} entry={entry} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl">
            {filteredEntries.map((entry) => (
              <TimelineItem key={entry.id} entry={entry} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
