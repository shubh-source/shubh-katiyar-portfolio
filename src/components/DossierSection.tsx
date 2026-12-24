import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

function AnimatedCounter({
  value,
  suffix = '',
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(eased * value);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

export function DossierSection() {
  return (
    <section
      id="dossier"
      className="relative z-10 border-t border-white/8 bg-[#050507]/70 px-6 py-28 backdrop-blur-sm md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Eyebrow */}
        <div className="mb-14 flex items-center justify-between">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[#ff2e4c]">
            <span>01</span>
            <span className="h-[1px] w-8 bg-[#ff2e4c]/60" />
            <span>SUBJECT DOSSIER</span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.26em] text-[#8a8a96] sm:block">
            STATUS // VERIFIED
          </span>
        </div>

        {/* Two-column editorial layout */}
        <div className="grid gap-14 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#f2f0ec] sm:text-5xl">
              Crafting digital tension where{' '}
              <span className="font-serif font-normal italic text-[#ff5c72]">
                engineering
              </span>{' '}
              disappears into atmosphere.
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#a0a0ad] sm:text-lg">
              {PROFILE.bioBody}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="glass-dossier p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
                <span>DIRECTIVE</span>
                <span className="text-[#6ee7f7]">ACTIVE</span>
              </div>
              <p className="font-mono text-xs leading-relaxed text-[#d4d4dc]">
                &gt; Focus: Full-stack web development, cinematic video editing,
                UI/graphic design, and digital marketing growth campaigns.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/8 pt-5 font-mono text-[10px] tracking-[0.2em]">
                <div>
                  <div className="text-[#8a8a96]">BASE</div>
                  <div className="mt-1 text-[#f2f0ec]">GREATER NOIDA, IN</div>
                </div>
                <div>
                  <div className="text-[#8a8a96]">TIMEZONE</div>
                  <div className="mt-1 text-[#f2f0ec]">IST (UTC+5:30)</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Telemetry Metrics */}
        <div className="mt-20 grid grid-cols-2 gap-px bg-white/8 lg:grid-cols-4">
          {PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group bg-[#08080c] p-7 transition-colors hover:bg-[#0d0d14] sm:p-9"
            >
              <div className="font-display text-4xl font-bold tracking-tight text-[#f2f0ec] transition-colors group-hover:text-[#ff2e4c] sm:text-5xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                />
              </div>
              <div className="mt-3 font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
