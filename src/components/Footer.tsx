import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8 bg-[#040406] px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <div className="font-mono text-[11px] tracking-[0.28em] text-[#f2f0ec]">
            {PROFILE.name} © {new Date().getFullYear()}
          </div>
          <div className="mt-1 font-mono text-[9px] tracking-[0.22em] text-[#8a8a96]">
            {PROFILE.location}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {PROFILE.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] tracking-[0.22em] text-[#8a8a96] transition-colors hover:text-[#ff2e4c]"
            >
              {s.label}
            </a>
          ))}

          <a
            href="#top"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#f2f0ec] transition-colors hover:border-[#ff2e4c] hover:text-[#ff2e4c]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
