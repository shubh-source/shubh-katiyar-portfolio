import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { HOMEDO, PROFILE } from '../data/portfolio';
import { noirAudio } from '../utils/audio';

export function HomeDoSection() {
  return (
    <section
      id="homedo"
      className="relative z-10 border-t border-white/8 bg-[#050507]/80 px-6 py-28 backdrop-blur-sm md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Eyebrow */}
        <div className="mb-14 flex items-center justify-between">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[#ff2e4c]">
            <span>00</span>
            <span className="h-[1px] w-8 bg-[#ff2e4c]/60" />
            <span>FLAGSHIP // {HOMEDO.name.toUpperCase()}</span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.26em] text-[#8a8a96] sm:block">
            SINCE {HOMEDO.since}
          </span>
        </div>

        <div className="grid gap-14 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.025em] text-[#f2f0ec] sm:text-6xl">
              {HOMEDO.name}
              <span className="block font-serif text-[0.62em] font-normal italic leading-tight tracking-[0.005em] text-[#ff5c72]">
                {HOMEDO.headline}
              </span>
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#d0d0da] sm:text-lg">
              {HOMEDO.pitch}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a0a0ad]">
              {HOMEDO.story}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {HOMEDO.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#b8b8c4]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              {HOMEDO.url && (
                <a
                  href={HOMEDO.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => noirAudio.tick(480)}
                  className="group inline-flex items-center gap-3 border border-[#ff2e4c] bg-[#ff2e4c] px-7 py-4 font-mono text-[11px] font-medium tracking-[0.26em] text-white transition-all duration-300 hover:bg-[#ff2e4c]/90 hover:shadow-[0_0_32px_rgba(255,46,76,0.45)]"
                >
                  <span>VISIT HOMEDO</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('About HomeDo')}`}
                onClick={() => noirAudio.tick(620)}
                className="inline-flex items-center gap-3 border border-white/18 bg-white/[0.03] px-7 py-4 font-mono text-[11px] tracking-[0.26em] text-[#f2f0ec] backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/[0.08]"
              >
                <Mail className="h-4 w-4" />
                <span>TALK ABOUT HOMEDO</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            {HOMEDO.screenshot && (
              <div className="overflow-hidden border border-white/12 bg-[#09090e]">
                <img
                  src={HOMEDO.screenshot}
                  alt={`${HOMEDO.name} rental discovery platform screenshot`}
                  loading="lazy"
                  className="w-full object-cover"
                />
              </div>
            )}

            <div className="glass-dossier p-6 sm:p-8">
              <div className="mb-5 flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
                <span>FOUNDER FILE</span>
                <span className="text-[#6ee7f7]">BUILDING</span>
              </div>
              <div className="grid grid-cols-1 gap-px bg-white/8 sm:grid-cols-2">
                {HOMEDO.facts.map((fact) => (
                  <div key={fact.label} className="bg-[#0a0a10] p-4">
                    <div className="font-mono text-[9px] tracking-[0.24em] text-[#8a8a96]">
                      {fact.label}
                    </div>
                    <div className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-[#f2f0ec]">
                      {fact.value}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 font-mono text-xs leading-relaxed text-[#d4d4dc]">
                &gt; Verified rooms, PGs, hostels and rental homes. No brokers.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
