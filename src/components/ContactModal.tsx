import { useEffect, useState } from 'react';
import { Check, Copy, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import ContactForm from './ContactForm';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-canvas/70 backdrop-blur-[2px] overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-paper-bright border border-paper-rule border-t-4 border-t-oxblood rounded-sm p-6 md:p-8 shadow-xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-oxblood">
              Advisory, Speaking &amp; Research
            </p>
            <h2
              id="contact-modal-title"
              className="mt-1 font-display text-2xl font-medium tracking-tight text-paper-ink"
            >
              Get in touch
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close contact dialog"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-paper-muted hover:text-paper-ink hover:bg-paper transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-paper-secondary">
          Based in {PROFILE.location}. Use the form below or email directly.
        </p>

        <div className="mt-4 mb-6 p-3.5 bg-paper border border-paper-rule rounded-sm flex flex-wrap items-center justify-between gap-3">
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-oxblood bg-paper-bright border border-paper-rule rounded-sm hover:border-oxblood transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy email
              </>
            )}
          </button>
        </div>

        <ContactForm idPrefix="modal-contact" compact />
      </div>
    </div>
  );
}
