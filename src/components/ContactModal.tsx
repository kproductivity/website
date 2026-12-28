import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-surface border border-hairline rounded-xl p-6 md:p-8 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-ink-muted">
              Advisory, Speaking &amp; Research
            </p>
            <h2
              id="contact-modal-title"
              className="mt-1 font-display text-2xl font-medium tracking-tight text-ink"
            >
              Get in touch
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close contact dialog"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-muted hover:text-ink hover:bg-canvas transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          Based in {PROFILE.location}. Available for conversations on data
          analytics strategy, Media Mix Modeling, applied econometrics, and
          academic collaboration.
        </p>

        <div className="mt-5 p-4 bg-canvas border border-hairline rounded-lg flex flex-wrap items-center justify-between gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent transition-colors"
          >
            <Mail className="w-4 h-4 text-ink-muted" />
            {PROFILE.email}
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-accent bg-surface border border-hairline rounded-md hover:border-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy email
              </>
            )}
          </button>
        </div>

        <div className="mt-6">
          <h3 className="text-xs font-semibold text-ink mb-3">
            Verified Profiles &amp; Directories
          </h3>
          <ul className="divide-y divide-hairline border-t border-b border-hairline">
            {PROFILE.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 flex items-center justify-between gap-4 text-sm hover:text-accent transition-colors group"
                >
                  <div>
                    <span className="font-medium text-ink group-hover:text-accent">
                      {link.label}
                    </span>
                    <span className="ml-2 text-xs text-ink-muted">
                      {link.note}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-accent shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
