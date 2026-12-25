import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { noirAudio } from '../utils/audio';

const NAV_LINKS = [
  { label: 'HOMEDO', href: '#homedo' },
  { label: 'DOSSIER', href: '#dossier' },
  { label: 'ARCHIVE', href: '#archive' },
  { label: 'PROTOCOL', href: '#protocol' },
  { label: 'SIGNAL', href: '#contact' },
];

export function Header() {
  const [time, setTime] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleAudio = () => {
    const next = noirAudio.toggle();
    setAudioOn(next);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/8 bg-[#050507]/75 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          {/* Brand Monogram */}
          <a
            href="#top"
            onClick={() => noirAudio.tick(520)}
            className="group flex items-center gap-3.5"
          >
            <div className="relative flex h-9 w-9 items-center justify-center border border-white/18 bg-white/[0.03] font-display text-sm font-bold tracking-wider transition-colors group-hover:border-[#ff2e4c] group-hover:text-[#ff2e4c]">
              {PROFILE.monogram}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 bg-[#ff2e4c]" />
            </div>
            <div className="hidden sm:block">
              <div className="font-mono text-[10px] tracking-[0.28em] text-[#f2f0ec]">
                {PROFILE.name}
              </div>
              <div className="font-mono text-[9px] tracking-[0.22em] text-[#8a8a96]">
                {time || '00:00:00'} LOC
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => noirAudio.tick(780)}
                className="group relative font-mono text-[11px] tracking-[0.24em] text-[#8a8a96] transition-colors hover:text-[#f2f0ec]"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-[#ff2e4c] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("Let's talk")}`}
              onClick={() => noirAudio.tick(620)}
              className="flex h-9 items-center gap-2 border border-[#ff2e4c] bg-[#ff2e4c] px-3 font-mono text-[10px] tracking-[0.22em] text-white transition-all hover:bg-[#ff2e4c]/90 hover:shadow-[0_0_24px_rgba(255,46,76,0.4)]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">LET&apos;S TALK</span>
            </a>
            <button
              type="button"
              onClick={handleToggleAudio}
              aria-label={audioOn ? 'Mute ambient sound' : 'Enable ambient sound'}
              className={`flex h-9 items-center gap-2 border px-3 font-mono text-[10px] tracking-[0.22em] transition-all ${
                audioOn
                  ? 'border-[#ff2e4c]/60 bg-[#ff2e4c]/10 text-[#ff2e4c]'
                  : 'border-white/12 bg-white/[0.02] text-[#8a8a96] hover:border-white/30 hover:text-[#f2f0ec]'
              }`}
            >
              {audioOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{audioOn ? 'AUDIO ON' : 'SOUND'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation"
              className="flex h-9 w-9 items-center justify-center border border-white/12 text-[#f2f0ec] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed inset-x-0 top-20 z-30 border-b border-white/10 bg-[#07070b]/95 p-6 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-xs tracking-[0.28em] text-[#f2f0ec]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
