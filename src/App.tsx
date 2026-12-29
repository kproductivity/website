import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Landmark } from 'lucide-react';
import Header from './components/Header';
import TimelineSection from './components/TimelineSection';
import PublicationsSection from './components/PublicationsSection';
import ContactModal from './components/ContactModal';
import {
  ACHIEVEMENTS,
  PROFILE,
  WRITING_AND_COMMENTARY,
} from './data/profile';
import heroLondonImg from './assets/images/hero_london_editorial_1798491687714.jpg';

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
                    Data strategy, pre-sales framing, AI adoption, and Media Mix
                    Modeling across global client teams.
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
