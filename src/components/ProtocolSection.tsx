import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { CAPABILITIES, MILESTONES } from '../data/portfolio';
import { noirAudio } from '../utils/audio';

export function ProtocolSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="protocol"
      className="relative z-10 border-t border-white/8 bg-[#050507]/75 px-6 py-28 backdrop-blur-sm md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow */}
        <div className="mb-14 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[#ff2e4c]">
          <span>03</span>
          <span className="h-[1px] w-8 bg-[#ff2e4c]/60" />
          <span>PROTOCOL &amp; TRAJECTORY</span>
        </div>

        {/* Capabilities Accordion */}
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-[#f2f0ec] sm:text-5xl">
              Technical <span className="font-serif font-normal italic text-[#ff5c72]">Arsenal</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#9696a4] sm:text-base">
              Built across modern web stacks, GPU rendering pipelines, and
              distributed architectures — tuned for speed, clarity, and impact.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {CAPABILITIES.map((cap, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={cap.code} className="py-6">
                  <button
                    type="button"
                    onClick={() => {
                      noirAudio.tick(isOpen ? 420 : 680);
                      setOpenIndex(isOpen ? -1 : idx);
                    }}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
                        {cap.code}
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[#f2f0ec] sm:text-2xl">
                        {cap.title}
                      </h3>
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-[#f2f0ec] transition-colors hover:border-[#ff2e4c]">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-[#ff2e4c]" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5">
                          <p className="text-sm leading-relaxed text-[#a8a8b5]">
                            {cap.description}
                          </p>

                          {/* Telemetry bar */}
                          <div className="mt-5">
                            <div className="mb-2 flex justify-between font-mono text-[10px] tracking-[0.22em] text-[#8a8a96]">
                              <span>PROFICIENCY INDEX</span>
                              <span className="text-[#f2f0ec]">{cap.level}%</span>
                            </div>
                            <div className="h-[2px] w-full bg-white/10">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: cap.level / 100 }}
                                transition={{ duration: 0.7, ease: 'easeOut' }}
                                className="h-full origin-left bg-gradient-to-r from-[#ff2e4c] to-[#6ee7f7]"
                              />
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {cap.tools.map((tool) => (
                              <span
                                key={tool}
                                className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#c4c4d0]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scroll-Lit Mission Timeline */}
        <div ref={timelineRef} className="mt-32">
          <div className="mb-12 flex items-center justify-between">
            <h3 className="font-display text-2xl font-bold text-[#f2f0ec] sm:text-3xl">
              Field Logs
            </h3>
            <span className="font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
              EXPERIENCE // ACTIVE
            </span>
          </div>

          <div className="relative pl-8 sm:pl-12">
            {/* Base line */}
            <div className="absolute bottom-0 left-[7px] top-0 w-[1px] bg-white/10" />
            {/* Scroll-driven crimson beam */}
            <motion.div
              className="absolute bottom-0 left-[7px] top-0 w-[1px] origin-top bg-gradient-to-b from-[#ff2e4c] via-[#ff5c72] to-[#6ee7f7]"
              style={{ scaleY: lineScaleY }}
            />

            <div className="space-y-14">
              {MILESTONES.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="relative"
                >
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#ff2e4c] bg-[#050507] sm:-left-[45px]" />

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.24em]">
                    <span className="text-[#ff5c72]">{item.period}</span>
                    <span className="text-[#8a8a96]">{item.code}</span>
                    <span className="text-[#8a8a96]">{item.location}</span>
                  </div>

                  <h4 className="mt-2 font-display text-xl font-bold text-[#f2f0ec] sm:text-2xl">
                    {item.role}{' '}
                    <span className="font-serif font-normal italic text-[#9e9eac]">
                      @ {item.organization}
                    </span>
                  </h4>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#a0a0ad]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 font-mono text-[11px] text-[#c8c8d4]"
                      >
                        <span className="text-[#ff2e4c]">&gt;</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
