import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Landmark } from 'lucide-react';
import Header from './components/Header';
import TimelineSection from './components/TimelineSection';
import PublicationsSection from './components/PublicationsSection';
import ContactModal from './components/ContactModal';
import {
  ACHIEVEMENTS,
  PROFILE,
  SOCIAL_TILES,
  WRITING_AND_COMMENTARY,
  type SocialTile,
} from './data/profile';
import heroLondonImg from './assets/images/hero_london_editorial_1798491687714.jpg';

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
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Header onOpenContact={() => setContactOpen(true)} />

      <main>
        {/* Split-screen editorial hero */}
        <section className="pt-12 pb-16 md:pt-16 md:pb-20 border-b border-hairline">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-ink-muted">
                    {PROFILE.location}
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    Data Analytics &amp; Applied Economics
                  </p>

                  <h1 className="mt-5 font-display text-[clamp(2.35rem,4.4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.025em] text-ink max-w-2xl">
                    {PROFILE.headline}
                  </h1>

                  <p className="mt-6 text-base md:text-[17px] leading-[1.68] text-ink-secondary max-w-[60ch]">
                    {PROFILE.lead}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href="#timeline"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      Explore Timeline
                      <ArrowDown className="w-4 h-4" />
                    </a>

                    <a
                      href="#publications"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-ink bg-surface border border-hairline hover:border-ink/30 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      View Publications
                    </a>
                  </div>
                </div>

                {/* Quiet unboxed profile links row */}
                <div className="mt-10 pt-6 border-t border-hairline flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  {PROFILE.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink-secondary hover:text-accent transition-colors whitespace-nowrap shrink-0"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-80 sm:h-96 lg:h-full lg:min-h-[460px] w-full overflow-hidden rounded-xl border border-hairline bg-surface">
                  {!heroImgFailed ? (
                    <img
                      src={heroLondonImg}
                      alt="Contemporary limestone and glass London architecture photographed under cool overcast daylight"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-canvas text-ink-muted">
                      <Landmark className="w-8 h-8 mb-3" />
                      <span className="font-display text-xl text-ink">
                        {PROFILE.name}
                      </span>
                      <span className="mt-1 text-sm">{PROFILE.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-width 4-column quantitative snapshot row below hero split */}
            <dl className="mt-12 pt-8 border-t border-hairline grid grid-cols-2 lg:grid-cols-4 gap-8">
              {PROFILE.snapshot.map((item) => (
                <div key={item.label}>
                  <dt className="font-display text-2xl md:text-3xl font-medium tracking-tight text-ink tabular-nums">
                    {item.value}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink">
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

        {/* About & positioning */}
        <section
          id="about"
          className="py-20 md:py-24 border-b border-hairline bg-surface scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-ink-muted mb-2">Profile</p>
              <h2 className="font-display text-3xl font-medium tracking-tight text-ink">
                Analytics translator, economist, and educator
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-base md:text-lg leading-[1.7] text-ink-secondary max-w-[65ch]">
                {PROFILE.bioExtended}
              </p>

              <div className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <h3 className="font-semibold text-ink">Enterprise Advisory</h3>
                  <p className="mt-1.5 text-ink-secondary leading-relaxed">
                    Data strategy, AI adoption, commercial analytics, and
                    pre-sales solution framing across enterprise sectors.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-ink">Empirical Methods</h3>
                  <p className="mt-1.5 text-ink-secondary leading-relaxed">
                    Econometrics, Data Envelopment Analysis (DEA), PCA-MDEA,
                    causal inference, and survey calibration.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-ink">Research Domains</h3>
                  <p className="mt-1.5 text-ink-secondary leading-relaxed">
                    Cultural &amp; creative industries, performing arts
                    efficiency, regional innovation, and public statistics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dual-track interactive timeline */}
        <TimelineSection />

        {/* Achievements & accomplishments */}
        <section
          id="achievements"
          className="py-20 md:py-24 border-b border-hairline bg-surface scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="max-w-2xl pb-10 border-b border-hairline">
              <p className="text-xs font-medium text-ink-muted mb-2">
                Selected Impact
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink">
                Achievements and accomplishments
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                Core contributions across consulting delivery, payments
                analytics, university programme leadership, peer-reviewed
                research, and thought leadership.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 border-b border-hairline">
              {ACHIEVEMENTS.map((item, idx) => (
                <article
                  key={item.index}
                  className={`py-8 md:py-9 flex flex-col justify-between gap-5 ${
                    idx >= 3 ? 'md:border-t md:border-hairline' : ''
                  } ${
                    idx % 3 !== 0 ? 'lg:pl-8 lg:border-l lg:border-hairline' : 'lg:pr-8'
                  } ${
                    idx % 3 === 1 ? 'lg:pr-8' : ''
                  } ${
                    idx % 2 === 1 ? 'md:max-lg:pl-8 md:max-lg:border-l md:max-lg:border-hairline' : 'md:max-lg:pr-8'
                  } ${
                    idx >= 2 ? 'md:max-lg:border-t md:max-lg:border-hairline' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono-tabular text-xs font-medium text-accent">
                        {item.index}
                      </span>
                      <span className="text-xs text-ink-muted">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {item.detail}
                    </p>
                  </div>

                  <p className="text-xs text-ink-muted pt-3 border-t border-hairline/70">
                    {item.evidence}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Publications & research */}
        <PublicationsSection />

        {/* Writing & commentary */}
        <section id="writing" className="py-20 md:py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="max-w-2xl pb-10 border-b border-hairline">
              <p className="text-xs font-medium text-ink-muted mb-2">
                Essays &amp; Commentary
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-ink">
                Selected writing
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
                Industry thought leadership, digital strategy guides, and
                science communication connecting economics, AI, and analytics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              {WRITING_AND_COMMENTARY.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 bg-surface border border-hairline hover:border-ink/30 rounded-xl flex flex-col justify-between gap-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
                      <span>{item.platform}</span>
                      <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors shrink-0" />
                    </div>
                    <h3 className="mt-3 font-semibold text-base text-ink group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-ink-muted">
                    {item.kind}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Social channels */}
        <section
          id="social"
          className="py-16 md:py-20 border-t border-hairline bg-canvas scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-6 md:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8">
              <div>
                <p className="text-xs font-medium text-ink-muted mb-1.5">
                  Elsewhere
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-ink">
                  Connect across platforms
                </h2>
              </div>
              <p className="text-xs text-ink-muted">
                Follow talks, notes, and updates
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SOCIAL_TILES.map((tile) => (
                <a
                  key={tile.id}
                  href={tile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 bg-surface border border-hairline hover:border-accent/45 rounded-xl flex flex-col justify-between gap-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-canvas border border-hairline text-ink group-hover:text-accent group-hover:border-accent/30 transition-colors">
                      <SocialMark id={tile.id} />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors shrink-0" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-base text-ink group-hover:text-accent transition-colors">
                      {tile.platform}
                    </h3>
                    <p className="mt-0.5 font-mono-tabular text-xs text-ink-muted">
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
      </main>

      {/* Quiet editorial footer */}
      <footer className="border-t border-hairline bg-surface">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-medium text-ink">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              &copy; 2026 Francisco Marco-Serrano · {PROFILE.handle} · Hosted on
              GitHub Pages
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-secondary">
            <a href="#about" className="hover:text-ink transition-colors">
              About
            </a>
            <a href="#timeline" className="hover:text-ink transition-colors">
              Timeline
            </a>
            <a href="#publications" className="hover:text-ink transition-colors">
              Publications
            </a>
            <a
              href="https://github.com/kproductivity/website"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink transition-colors"
            >
              Source
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="hover:text-ink transition-colors cursor-pointer"
            >
              Print CV
            </button>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="font-medium text-accent hover:text-accent-hover cursor-pointer"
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
