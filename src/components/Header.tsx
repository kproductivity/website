import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeaderProps {
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Publications', href: '#publications' },
  { label: 'Writing', href: '#writing' },
];

export default function Header({ onOpenContact }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ink-canvas/95 backdrop-blur-md border-b border-ink-border">
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-medium tracking-tight text-ink-text whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ink-canvas rounded-sm"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: 6 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-ink-secondary"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-ink-text underline-offset-4 hover:underline decoration-oxblood-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ink-canvas rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-ink-text bg-oxblood-btn hover:bg-oxblood-btn-hover rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ink-canvas"
          >
            Contact
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-ink-text hover:bg-ink-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood-dark"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-border bg-ink-surface">
          <nav aria-label="Mobile navigation" className="px-6 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-ink-secondary hover:text-ink-text border-b border-ink-border/70 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="mt-3 w-full py-3 px-4 text-sm font-medium text-ink-text bg-oxblood-btn hover:bg-oxblood-btn-hover rounded-sm transition-colors cursor-pointer"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
