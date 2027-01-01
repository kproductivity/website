import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, RotateCcw, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

const TOPICS = [
  'Advisory & Consulting',
  'Speaking & Talks',
  'Academic & Research',
  'Media & General Enquiry',
] as const;

interface ContactFormProps {
  idPrefix: string;
  compact?: boolean;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'draft' | 'error';

export default function ContactForm({
  idPrefix,
  compact = false,
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [deliveryNotice, setDeliveryNotice] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [copiedDraft, setCopiedDraft] = useState(false);

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  const subject = `[kproductivity.com] ${topic} — ${trimmedName || 'Enquiry'}`;
  const formattedBody = [
    `Name: ${trimmedName}`,
    `Email: ${trimmedEmail}`,
    `Topic: ${topic}`,
    '',
    trimmedMessage,
  ].join('\n');

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic(TOPICS[0]);
    setMessage('');
    setError(null);
    setDeliveryNotice(null);
    setSubmitState('idle');
    setCopiedDraft(false);
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: ${subject}\n\n${formattedBody}`
      );
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setDeliveryNotice(null);

    if (honeypot.trim().length > 0) {
      return;
    }

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setError('Please include a brief message (at least 10 characters).');
      return;
    }

    const endpoint = PROFILE.contactFormEndpoint.trim();

    if (endpoint) {
      setSubmitState('submitting');
      const isFormSubmit = endpoint.toLowerCase().includes('formsubmit.co');
      const payload = isFormSubmit
        ? {
            name: trimmedName,
            email: trimmedEmail,
            topic,
            message: trimmedMessage,
            _subject: subject,
            _replyto: trimmedEmail,
            _template: 'table',
            _honey: honeypot,
          }
        : {
            name: trimmedName,
            email: trimmedEmail,
            topic,
            message: trimmedMessage,
            subject,
            _replyto: trimmedEmail,
          };

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });

        let data: { success?: boolean | string; message?: string } | null = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }

        const rejected =
          !response.ok ||
          (data !== null && (data.success === false || data.success === 'false'));

        if (rejected) {
          const serverMsg = (data?.message ?? '').toLowerCase();
          if (serverMsg.includes('activat')) {
            setDeliveryNotice(
              `This form needs a one-time email activation at ${PROFILE.email}. Please check that inbox for the confirmation link—meanwhile, you can send your message directly below.`
            );
          } else {
            setDeliveryNotice(
              `Automatic delivery could not be completed right now. Your message is saved below so you can open your email app or copy it to send to ${PROFILE.email}.`
            );
          }
          setSubmitState('error');
          return;
        }

        setSubmitState('sent');
      } catch {
        setDeliveryNotice(
          `Automatic delivery could not be reached from this browser. Your message is saved below so you can open your email app or copy it to send to ${PROFILE.email}.`
        );
        setSubmitState('error');
      }
      return;
    }

    // Static GitHub Pages fallback: open a pre-filled email draft and show a copyable confirmation.
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSubmitState('draft');
  };

  if (submitState === 'sent') {
    return (
      <div
        role="status"
        className="py-6 space-y-4 border-t border-paper-rule"
      >
        <div className="flex items-center gap-2.5 text-oxblood">
          <Check className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h3 className="font-display text-xl font-medium text-paper-ink">
            Message sent
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-paper-secondary">
          Thank you, {trimmedName}. Your message has been sent to{' '}
          <span className="font-medium text-paper-ink">{PROFILE.email}</span>{' '}
          and I will reply to{' '}
          <span className="font-medium text-paper-ink">{trimmedEmail}</span>{' '}
          shortly.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-oxblood hover:text-oxblood-hover underline-offset-4 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood rounded-sm"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Send another message
        </button>
      </div>
    );
  }

  if (submitState === 'draft' || submitState === 'error') {
    return (
      <div
        role="status"
        className="py-4 space-y-4 border-t border-paper-rule"
      >
        <div className="flex items-center gap-2.5 text-oxblood">
          <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
          <h3 className="font-display text-xl font-medium text-paper-ink">
            {submitState === 'error' ? 'Send via email instead' : 'Email draft ready'}
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-paper-secondary">
          {submitState === 'error' && deliveryNotice ? (
            deliveryNotice
          ) : (
            <>
              Your email app should open with this enquiry pre-filled to{' '}
              <span className="font-medium text-paper-ink">{PROFILE.email}</span>.
              If it did not open automatically, use the options below.
            </>
          )}
        </p>

        <div className="p-3.5 bg-paper border border-paper-rule rounded-sm text-xs text-paper-secondary space-y-1">
          <p className="font-mono-tabular text-paper-muted">
            Subject: <span className="text-paper-ink">{subject}</span>
          </p>
          <p className="whitespace-pre-line text-paper-ink/90 line-clamp-4">
            {trimmedMessage}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-ink-text bg-oxblood-btn hover:bg-oxblood-btn-hover rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood focus-visible:ring-offset-2 focus-visible:ring-offset-paper-bright"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            Open email app
          </a>

          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-paper-ink bg-paper border border-paper-rule hover:border-oxblood rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood"
          >
            {copiedDraft ? (
              <>
                <Check className="w-4 h-4 text-oxblood" aria-hidden="true" />
                Copied message
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-paper-muted" aria-hidden="true" />
                Copy message
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (submitState === 'error') {
                setDeliveryNotice(null);
                setSubmitState('idle');
              } else {
                handleReset();
              }
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-paper-muted hover:text-oxblood transition-colors cursor-pointer ml-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            {submitState === 'error' ? 'Back to form' : 'Edit or reset'}
          </button>
        </div>
      </div>
    );
  }

  const inputClasses =
    'mt-1.5 w-full px-3.5 py-2.5 text-sm text-paper-ink bg-paper border border-paper-rule rounded-sm placeholder:text-paper-muted/80 focus:outline-none focus:border-oxblood focus:ring-1 focus:ring-oxblood transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {/* Off-screen honeypot for spam bots when an external endpoint is enabled */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-semibold text-paper-ink"
          >
            Name <span className="text-oxblood">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-semibold text-paper-ink"
          >
            Email <span className="text-oxblood">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-topic`}
          className="block text-xs font-semibold text-paper-ink"
        >
          Topic
        </label>
        <select
          id={`${idPrefix}-topic`}
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={inputClasses}
        >
          {TOPICS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-xs font-semibold text-paper-ink"
        >
          Message <span className="text-oxblood">*</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          required
          rows={compact ? 4 : 5}
          placeholder="Tell me briefly about your question, project, or invitation."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClasses} resize-y`}
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-medium text-oxblood">
          {error}
        </p>
      )}

      <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitState === 'submitting'}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-ink-text bg-oxblood-btn hover:bg-oxblood-btn-hover disabled:opacity-60 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood focus-visible:ring-offset-2 focus-visible:ring-offset-paper-bright"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          {submitState === 'submitting' ? 'Sending…' : 'Send message'}
        </button>

        <p className="text-xs text-paper-muted">
          {PROFILE.contactFormEndpoint
            ? `Delivered directly to ${PROFILE.email}.`
            : 'Opens a pre-filled draft in your email app.'}
        </p>
      </div>
    </form>
  );
}
