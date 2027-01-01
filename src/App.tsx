import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Printer } from 'lucide-react';
import Header from './components/Header';
import ExpertiseSection from './components/ExpertiseSection';
import TimelineSection from './components/TimelineSection';
import PublicationsSection from './components/PublicationsSection';
import ContactSection from './components/ContactSection';
import ContactModal from './components/ContactModal';
import {
  ACHIEVEMENTS,
  PROFILE,
  SOCIAL_TILES,
  WRITING_AND_COMMENTARY,
  type SocialTile,
} from './data/profile';

function SocialMark({ id }: { id: SocialTile['id'] }) {
  if (id === 'linkedin') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-5 h-5 fill-current"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  if (id === 'x') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-5 h-5 fill-current"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (id === 'youtube') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-5 h-5 fill-current"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="w-5 h-5 fill-current"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-paper text-paper-ink">
      <Header onOpenContact={() => setContactOpen(true)} />

      <main>
        {/* Band 1: Broadsheet Front Page Hero — Deep Ink-Slate */}
        <section className="dark-band bg-ink-canvas text-ink-text pt-14 pb-16 md:pt-20 md:pb-20 border-b border-ink-border">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between py-1">
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-8 h-[2px] bg-oxblood-dark shrink-0"
                    />
                    <p className="text-sm font-medium text-ink-secondary">
                      {PROFILE.location}
                      <span className="mx-2 text-ink-muted" aria-hidden="true">
                        ·
                      </span>
                      Applied Economics &amp; Data Analytics
                    </p>
                  </div>

                  <h1 className="mt-7 font-display text-[clamp(2.65rem,5vw,4.35rem)] leading-[1.04] font-medium tracking-[-0.03em] text-ink-text max-w-2xl">
                    {PROFILE.headline}
                  </h1>

                  <p className="mt-7 text-base md:text-[17px] leading-[1.7] text-ink-secondary max-w-[58ch]">
                    {PROFILE.lead}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4 print:hidden">
                    <a
                      href="#timeline"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-ink-text bg-oxblood-btn hover:bg-oxblood-btn-hover rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ink-canvas"
                    >
                      Explore Timeline
                      <ArrowDown className="w-4 h-4" />
                    </a>

                    <a
                      href="#publications"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-ink-text bg-ink-surface border border-ink-border hover:border-ink-secondary rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ink-canvas"
                    >
                      View Publications
                    </a>
                  </div>
                </div>

                {/* Unboxed profile index strip */}
                <div className="mt-12 pt-6 border-t border-ink-border flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  {PROFILE.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink-secondary hover:text-ink-text underline-offset-4 hover:underline decoration-oxblood-dark transition-colors whitespace-nowrap shrink-0"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
                    </a>
                  ))}
                </div>
              </div>

              <aside
                aria-label="Profile dossier"
                className="lg:col-span-5 flex flex-col justify-between bg-ink-surface border border-ink-border border-t-2 border-t-oxblood-dark rounded-sm p-7 md:p-8"
              >
                <div>
                  <p className="font-mono-tabular text-[11px] font-medium text-oxblood-dark">
                    Profile Dossier
                  </p>
                  <p className="mt-2 font-display text-2xl font-medium tracking-tight text-ink-text">
                    {PROFILE.name}
                  </p>

                  <dl className="mt-6 divide-y divide-ink-border border-t border-b border-ink-border text-sm">
                    <div className="py-3 flex flex-col gap-0.5">
                      <dt className="font-mono-tabular text-[11px] text-ink-muted">
                        Current Role
                      </dt>
                      <dd className="text-ink-text font-medium">
                        Principal, Data Analytics Consulting · EPAM Systems
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col gap-0.5">
                      <dt className="font-mono-tabular text-[11px] text-ink-muted">
                        Base
                      </dt>
                      <dd className="text-ink-secondary">{PROFILE.location}</dd>
                    </div>
                    <div className="py-3 flex flex-col gap-0.5">
                      <dt className="font-mono-tabular text-[11px] text-ink-muted">
                        Career Geography
                      </dt>
                      <dd className="text-ink-secondary">
                        Spain · United Kingdom · Brazil
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col gap-0.5">
                      <dt className="font-mono-tabular text-[11px] text-ink-muted">
                        Academic Training
                      </dt>
                      <dd className="text-ink-secondary">
                        Universitat de València · UOC
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col gap-0.5">
                      <dt className="font-mono-tabular text-[11px] text-ink-muted">
                        ORCID
                      </dt>
                      <dd className="font-mono-tabular text-xs text-ink-secondary">
                        {PROFILE.orcid}
                      </dd>
                    </div>
                    <div className="py-3 flex flex-col gap-0.5">
                      <dt className="font-mono-tabular text-[11px] text-ink-muted">
                        Correspondence
                      </dt>
                      <dd>
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="text-ink-text hover:text-oxblood-dark underline-offset-4 hover:underline transition-colors"
                        >
                          {PROFILE.email}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 text-xs text-ink-muted font-mono-tabular">
                  <span>Advisory &amp; Research · Est. 1999</span>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-ink-text hover:text-oxblood-dark border border-ink-border hover:border-oxblood-dark/70 bg-ink-canvas px-3 py-1.5 rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood-dark print:hidden"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    Save CV (PDF)
                  </button>
                </div>
              </aside>
            </div>

            {/* Broadsheet ruled 4-column index strip */}
            <dl className="mt-14 pt-8 border-t border-ink-border grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
              {PROFILE.snapshot.map((item, idx) => (
                <div
                  key={item.label}
                  className={`${
                    idx > 0 ? 'lg:pl-6 lg:border-l lg:border-ink-border' : ''
                  }`}
                >
                  <dt className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink-text tabular-nums">
                    {item.value}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-ink-text">
                    {item.label}
                  </dd>
                  <dd className="mt-0.5 text-xs text-ink-muted">
                    {item.context}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Band 2: Editorial Profile — Crisp Stone-Ivory Paper */}
        <section
          id="about"
          className="py-20 md:py-24 border-b border-paper-rule bg-paper text-paper-ink scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="border-t-2 border-paper-ink pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <p className="font-mono-tabular text-xs font-medium text-oxblood mb-2">
                  Editorial Profile
                </p>
                <h2 className="font-display text-3xl md:text-[2.15rem] leading-[1.14] font-medium tracking-tight text-paper-ink">
                  Analytics translator, economist, and educator
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-8">
                <p className="text-base md:text-lg leading-[1.72] text-paper-secondary max-w-[64ch]">
                  {PROFILE.bioExtended}
                </p>

                <div className="pt-7 border-t border-paper-rule grid grid-cols-1 sm:grid-cols-3 gap-7 text-sm">
                  <div className="sm:pr-4">
                    <h3 className="font-display text-lg font-medium text-paper-ink">
                      Enterprise Advisory
                    </h3>
                    <p className="mt-2 text-paper-secondary leading-relaxed">
                      Data strategy, AI adoption, commercial analytics, and
                      pre-sales solution framing across enterprise sectors.
                    </p>
                  </div>
                  <div className="sm:px-5 sm:border-l sm:border-paper-rule">
                    <h3 className="font-display text-lg font-medium text-paper-ink">
                      Empirical Methods
                    </h3>
                    <p className="mt-2 text-paper-secondary leading-relaxed">
                      Econometrics, Data Envelopment Analysis (DEA), PCA-MDEA,
                      causal inference, and survey calibration.
                    </p>
                  </div>
                  <div className="sm:pl-5 sm:border-l sm:border-paper-rule">
                    <h3 className="font-display text-lg font-medium text-paper-ink">
                      Research Domains
                    </h3>
                    <p className="mt-2 text-paper-secondary leading-relaxed">
                      Cultural &amp; creative industries, performing arts
                      efficiency, regional innovation, and public statistics.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 3: Sectors, Skills & Business Domains — Dark Ink-Slate */}
        <ExpertiseSection />

        {/* Band 4: Dual-track interactive timeline — Bright Paper */}
        <TimelineSection />

        {/* Band 5: Achievements & Accomplishments — Full-Bleed Dark Ink-Slate */}
        <section
          id="achievements"
          className="dark-band py-20 md:py-24 bg-ink-canvas text-ink-text border-t border-b border-ink-border scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="border-t-2 border-ink-text pt-8 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-ink-border">
              <div className="max-w-2xl">
                <p className="font-mono-tabular text-xs font-medium text-oxblood-dark mb-2">
                  Annual Review · Selected Impact
                </p>
                <h2 className="font-display text-3xl md:text-5xl leading-[1.08] font-medium tracking-tight text-ink-text">
                  Achievements and accomplishments
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary max-w-sm">
                Core contributions across consulting delivery, payments
                analytics, university programme leadership, peer-reviewed
                research, and thought leadership.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-ink-border">
              {ACHIEVEMENTS.map((item, idx) => (
                <article
                  key={item.index}
                  className={`py-9 flex flex-col justify-between gap-6 border-b last:border-b-0 md:border-b-0 border-ink-border ${
                    idx >= 3 ? 'lg:border-t lg:border-ink-border' : ''
                  } ${
                    idx % 3 !== 0 ? 'lg:pl-8 lg:border-l lg:border-ink-border' : 'lg:pr-8'
                  } ${
                    idx % 3 === 1 ? 'lg:pr-8' : ''
                  } ${
                    idx % 2 === 1
                      ? 'md:max-lg:pl-8 md:max-lg:border-l md:max-lg:border-ink-border'
                      : 'md:max-lg:pr-8'
                  } ${
                    idx >= 2 ? 'md:max-lg:border-t md:max-lg:border-ink-border' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-3xl font-medium text-oxblood-dark tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-ink-muted">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl md:text-[1.35rem] leading-snug font-medium tracking-tight text-ink-text">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>

                  <p className="text-xs font-mono-tabular text-ink-muted pt-4 border-t border-ink-border">
                    {item.evidence}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Band 5: Publications & research archive — Stone-Ivory Paper */}
        <PublicationsSection />

        {/* Band 6: Selected Writing — Bright Paper */}
        <section
          id="writing"
          className="py-20 md:py-24 bg-paper-bright text-paper-ink scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="border-t-2 border-paper-ink pt-8 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-paper-rule">
              <div className="max-w-2xl">
                <p className="font-mono-tabular text-xs font-medium text-oxblood mb-2">
                  Essays &amp; Commentary
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-paper-ink">
                  Selected writing
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-paper-secondary max-w-sm">
                Industry thought leadership, digital strategy guides, and
                science communication connecting economics, AI, and analytics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 mt-0 border-b border-paper-rule">
              {WRITING_AND_COMMENTARY.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group py-8 flex flex-col justify-between gap-6 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood ${
                    idx > 0
                      ? 'border-t md:border-t-0 md:border-l border-paper-rule md:pl-7'
                      : ''
                  } ${idx < WRITING_AND_COMMENTARY.length - 1 ? 'md:pr-7' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 font-mono-tabular text-xs text-paper-muted">
                      <span>{item.platform}</span>
                      <ArrowUpRight className="w-4 h-4 text-paper-muted group-hover:text-oxblood transition-colors shrink-0" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-paper-ink group-hover:text-oxblood transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-paper-secondary">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-oxblood group-hover:underline underline-offset-4">
                    Read on {item.platform}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Band 7: Social Channels — Dark Ink-Slate */}
        <section
          id="social"
          className="dark-band py-16 md:py-20 bg-ink-canvas text-ink-text border-t border-ink-border scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-ink-border">
              <div>
                <p className="font-mono-tabular text-xs font-medium text-oxblood-dark mb-1.5">
                  Elsewhere
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-ink-text">
                  Connect across platforms
                </h2>
              </div>
              <p className="text-xs text-ink-muted">
                Follow talks, notes, and updates
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
              {SOCIAL_TILES.map((tile) => (
                <a
                  key={tile.id}
                  href={tile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 bg-ink-surface border border-ink-border hover:border-oxblood-dark rounded-sm flex flex-col justify-between gap-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood-dark"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-ink-canvas border border-ink-border text-ink-text group-hover:text-oxblood-dark group-hover:border-oxblood-dark/60 transition-colors">
                      <SocialMark id={tile.id} />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-oxblood-dark transition-colors shrink-0" />
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-medium text-ink-text group-hover:text-oxblood-dark transition-colors">
                      {tile.platform}
                    </h3>
                    <p className="mt-0.5 font-mono-tabular text-xs text-ink-muted break-words">
                      {tile.handle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {tile.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Band 8: Correspondence & Contact Form — Stone-Ivory Paper */}
        <ContactSection />
      </main>

      {/* Colophon Footer — Deepest Ink */}
      <footer className="bg-colophon text-ink-secondary border-t border-ink-border">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-medium text-ink-text">
              {PROFILE.name}
            </p>
            <p className="mt-1 font-mono-tabular text-xs text-ink-muted">
              &copy; 2027 {PROFILE.name} · kproductivity.com
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-secondary">
            <a href="#about" className="hover:text-ink-text transition-colors">
              About
            </a>
            <a href="#expertise" className="hover:text-ink-text transition-colors">
              Expertise
            </a>
            <a href="#timeline" className="hover:text-ink-text transition-colors">
              Timeline
            </a>
            <a
              href="#publications"
              className="hover:text-ink-text transition-colors"
            >
              Publications
            </a>
            <a
              href="https://github.com/kproductivity/website"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink-text transition-colors"
            >
              Source
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="hover:text-ink-text transition-colors cursor-pointer"
            >
              Save CV (PDF)
            </button>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="font-medium text-oxblood-dark hover:text-ink-text cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </footer>

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
