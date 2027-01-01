import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import ContactForm from './ContactForm';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-paper text-paper-ink border-t border-paper-rule scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5 border-t-2 border-paper-ink pt-8">
            <p className="font-mono-tabular text-xs font-medium text-oxblood mb-2">
              Correspondence
            </p>
            <h2 className="font-display text-3xl md:text-4xl leading-[1.12] font-medium tracking-tight text-paper-ink">
              Send a message
            </h2>
            <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-paper-secondary max-w-[46ch]">
              Based in {PROFILE.location}. Open to conversations on data
              analytics strategy, AI adoption, applied econometrics, speaking
              invitations, and academic collaboration.
            </p>

            <div className="mt-7 p-4 bg-paper-bright border border-paper-rule rounded-sm flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-paper-ink hover:text-oxblood transition-colors"
              >
                <Mail className="w-4 h-4 text-paper-muted shrink-0" aria-hidden="true" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-oxblood bg-paper border border-paper-rule rounded-sm hover:border-oxblood transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-semibold text-paper-ink mb-3">
                Verified Profiles
              </h3>
              <ul className="divide-y divide-paper-rule border-t border-b border-paper-rule">
                {PROFILE.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 flex items-center justify-between gap-4 text-sm hover:text-oxblood transition-colors group"
                    >
                      <span className="font-medium text-paper-ink group-hover:text-oxblood">
                        {link.label}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-paper-muted group-hover:text-oxblood shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right broadsheet form panel */}
          <div className="lg:col-span-7 bg-paper-bright border border-paper-rule border-t-4 border-t-oxblood rounded-sm p-6 md:p-8">
            <h3 className="font-display text-xl font-medium text-paper-ink mb-5">
              Direct enquiry
            </h3>
            <ContactForm idPrefix="section-contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
