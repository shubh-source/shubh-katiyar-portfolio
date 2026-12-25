import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, Mail, Radio } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { CipherText } from './CipherText';
import { noirAudio } from '../utils/audio';

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const portraitRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 20 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = portraitRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between px-6 pb-10 pt-28 md:px-10 md:pb-12"
    >
      {/* Top Status Line */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.28em] text-[#8a8a96] sm:text-[11px]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff2e4c] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff2e4c]" />
          </span>
          <span>{PROFILE.status}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.24em] text-[#8a8a96] sm:flex"
        >
          <Radio className="h-3.5 w-3.5 text-[#6ee7f7]" />
          <span>{PROFILE.coordinates}</span>
        </motion.div>
      </div>

      {/* Main Dramatic Centerpiece + Animated Subject Portrait */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl items-center gap-12 py-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-6 flex h-6 items-center gap-3 overflow-hidden"
          >
            <span className="h-[1px] w-10 bg-[#ff2e4c]" />
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-[11px] tracking-[0.32em] text-[#ff5c72] sm:text-xs"
              >
                {PROFILE.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.85rem,7.2vw,6.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em] text-[#f2f0ec]"
          >
            <span className="block">
              <CipherText text={PROFILE.firstName} delay={ready ? 150 : 9999} speed={35} replayOnHover />
            </span>
            <span className="block font-serif text-[1.08em] font-normal italic tracking-[0.01em] text-[#ff2e4c] text-glow-crimson">
              <CipherText text={PROFILE.lastName} delay={ready ? 320 : 9999} speed={40} replayOnHover />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#a0a0ad] sm:text-lg"
          >
            {PROFILE.bioLead}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.58 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("Let's talk")}`}
              onClick={() => noirAudio.tick(480)}
              className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#ff2e4c] bg-[#ff2e4c] px-7 py-4 font-mono text-[11px] font-medium tracking-[0.26em] text-white transition-all duration-300 hover:bg-[#ff2e4c]/90 hover:shadow-[0_0_32px_rgba(255,46,76,0.45)]"
            >
              <Mail className="h-4 w-4" />
              <span>LET&apos;S TALK</span>
            </a>

            <a
              href="#archive"
              onClick={() => noirAudio.tick(620)}
              className="group inline-flex items-center gap-3 border border-white/18 bg-white/[0.03] px-7 py-4 font-mono text-[11px] tracking-[0.26em] text-[#f2f0ec] backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/[0.08]"
            >
              <span>SEE MY WORK</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Right Floating Transparent Subject Cutout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 32 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 1.05, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
          style={{ perspective: 1000 }}
        >
          <motion.div
            ref={portraitRef}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{ rotateX, rotateY }}
            data-cursor="hover"
            className="group relative w-full max-w-[360px] sm:max-w-[430px]"
          >
            {/* Atmospheric crimson halo behind silhouette */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff2e4c]/25 blur-3xl transition-opacity duration-500 group-hover:bg-[#ff2e4c]/38" />

            {/* Floating studio transparent cutout melting smoothly into obsidian */}
            <div
              className="relative aspect-[864/888] w-full"
              style={{
                maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
              }}
            >
              <img
                src="/shubh-cutout.png?v=5"
                alt={PROFILE.name}
                className="h-full w-full object-contain object-bottom drop-shadow-[0_0_28px_rgba(255,46,76,0.38)] brightness-[0.64] contrast-[1.28] saturate-[0.52] transition-all duration-700 group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_42px_rgba(255,46,76,0.68)] group-hover:brightness-[0.82] group-hover:saturate-[0.82]"
              />

              {/* Subtle animated biometric scanline sweeping across the silhouette */}
              <motion.div
                className="pointer-events-none absolute inset-x-4 h-[2px] bg-gradient-to-r from-transparent via-[#ff2e4c] to-transparent shadow-[0_0_16px_rgba(255,46,76,0.95)]"
                animate={{ top: ['12%', '86%'] }}
                transition={{ duration: 3.6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
              />
            </div>

            {/* Minimal floating telemetry tags */}
            <div className="pointer-events-none absolute left-0 top-6 flex items-center gap-1.5 border border-white/12 bg-[#07070c]/80 px-2.5 py-1 font-mono text-[9px] tracking-[0.24em] text-[#f2f0ec]/85 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff2e4c]" />
              ID // {PROFILE.monogram}-01
            </div>
            <div className="pointer-events-none absolute right-2 top-14 border border-[#6ee7f7]/30 bg-[#07070c]/80 px-2.5 py-1 font-mono text-[9px] tracking-[0.24em] text-[#6ee7f7] backdrop-blur-sm">
              VERIFIED
            </div>
            <div className="pointer-events-none absolute bottom-4 right-2 text-right font-mono text-[9px] tracking-[0.22em]">
              <div className="text-[#ff5c72]">GREATER NOIDA</div>
              <div className="mt-0.5 text-[#f2f0ec]">{PROFILE.name}</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Scroll Telemetry */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.75 }}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-between border-t border-white/10 pt-6"
      >
        <div className="font-mono text-[10px] tracking-[0.28em] text-[#8a8a96]">
          FILE // {PROFILE.monogram}-2026
        </div>

        <a
          href="#dossier"
          className="group flex flex-col items-end gap-2 font-mono text-[10px] tracking-[0.28em] text-[#8a8a96] transition-colors hover:text-[#f2f0ec]"
        >
          <span>SCROLL TO DECRYPT</span>
          <span className="block h-[1px] w-16 overflow-hidden bg-white/15">
            <motion.span
              className="block h-full w-1/2 bg-[#ff2e4c]"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
