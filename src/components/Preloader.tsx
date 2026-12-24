import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { CipherText } from './CipherText';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1450;

    let rafId = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - pct, 3);
      setProgress(Math.round(eased * 100));

      if (pct < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 550);
        }, 220);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    setTimeout(onComplete, 300);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          onClick={handleSkip}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#040406] p-6 sm:p-10"
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          {/* Top telemetry */}
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.26em] text-[#8a8a96]">
            <span>SYS.BOOT // ECLIPSE_v4</span>
            <span>{PROFILE.coordinates}</span>
          </div>

          {/* Center breach display */}
          <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center text-center">
            {/* Floating transparent cutout silhouette flash behind intro */}
            <motion.div
              initial={{ opacity: 0, scale: 1.06, y: 12 }}
              animate={{ opacity: [0, 0.55, 0.35], scale: 1, y: 0 }}
              transition={{ duration: 1.35, ease: 'easeOut' }}
              className="pointer-events-none absolute -top-44 left-1/2 h-72 w-72 -translate-x-1/2 sm:h-80 sm:w-80"
              style={{
                maskImage: 'linear-gradient(to bottom, black 55%, transparent 98%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 98%)',
              }}
            >
              <img
                src="/shubh-cutout.png?v=5"
                alt=""
                className="h-full w-full object-contain object-bottom drop-shadow-[0_0_32px_rgba(255,46,76,0.48)] brightness-[0.58] contrast-[1.35] grayscale-[65%]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff2e4c]"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff2e4c]" />
              <span>Decrypting Dossier</span>
            </motion.div>

            <h1 className="relative z-10 font-display text-4xl font-bold tracking-[0.14em] text-[#f2f0ec] sm:text-6xl">
              <CipherText text={PROFILE.name} speed={26} />
            </h1>

            <div className="mt-8 w-full max-w-md">
              <div className="h-[1px] w-full overflow-hidden bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#ff2e4c] via-[#ff5c72] to-[#6ee7f7]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#8a8a96]">
                <span>{progress < 100 ? 'CALIBRATING SHADERS' : 'ACCESS GRANTED'}</span>
                <span className="tabular-nums text-[#f2f0ec]">
                  {String(progress).padStart(3, '0')}%
                </span>
              </div>
            </div>
          </div>

          {/* Bottom hint */}
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.28em] text-[#8a8a96]/70">
            <span>CLEARANCE // PUBLIC</span>
            <span className="hidden sm:inline">CLICK ANYWHERE TO SKIP</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
