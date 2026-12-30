import { ENGAGEMENT_MODES, EXPERTISE_GROUPS } from '../data/profile';

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="dark-band py-20 md:py-24 bg-ink-canvas text-ink-text border-t border-b border-ink-border scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Section header */}
        <div className="border-t-2 border-ink-text pt-8 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-ink-border">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium text-oxblood-dark mb-2">
              Capabilities Index
            </p>
            <h2 className="font-display text-3xl md:text-5xl leading-[1.08] font-medium tracking-tight text-ink-text">
              Sectors, skills and business domains
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary max-w-sm">
            An at-a-glance summary of the industries, quantitative methods, and
            commercial problems spanned across twenty-five years in practice and
            research.
          </p>
        </div>

        {/* 3-column broadsheet ruled matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border-b border-ink-border">
          {EXPERTISE_GROUPS.map((group, colIdx) => (
            <div
              key={group.id}
              className={`py-9 flex flex-col ${
                colIdx > 0
                  ? 'border-t lg:border-t-0 lg:border-l border-ink-border lg:pl-8'
                  : ''
              } ${colIdx < EXPERTISE_GROUPS.length - 1 ? 'lg:pr-8' : ''}`}
            >
              <div className="pb-6 border-b border-ink-border">
                <p className="font-mono-tabular text-[11px] font-medium text-oxblood-dark">
                  {group.index}
                  <span className="mx-2 text-ink-muted" aria-hidden="true">
                    /
                  </span>
                  {group.label}
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink-text">
                  {group.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {group.description}
                </p>
              </div>

              <ul className="divide-y divide-ink-border/80 flex-1">
                {group.items.map((item) => (
                  <li key={item.title} className="py-3.5">
                    <p className="text-[15px] font-medium leading-snug text-ink-text">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                      {item.context}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Grounded 3-column engagement summary strip */}
        <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-0">
          {ENGAGEMENT_MODES.map((mode, idx) => (
            <div
              key={mode.label}
              className={`${
                idx > 0 ? 'md:pl-7 md:border-l md:border-ink-border' : ''
              } ${idx < ENGAGEMENT_MODES.length - 1 ? 'md:pr-7' : ''}`}
            >
              <h4 className="font-display text-lg font-medium text-ink-text">
                {mode.label}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {mode.description}
              </p>
              <p className="mt-2.5 font-mono-tabular text-[11px] text-ink-muted">
                {mode.examples}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
