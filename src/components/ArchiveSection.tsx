import { useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ExternalLink, Github, Lock } from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from '../data/portfolio';
import { noirAudio } from '../utils/audio';

const CATEGORIES: ProjectCategory[] = ['ALL', 'SYSTEMS', 'INTERFACES', 'CREATIVE'];

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setGlow({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      layout
      ref={cardRef}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => noirAudio.tick(560)}
      onMouseLeave={() => setGlow((g) => ({ ...g, active: false }))}
      onClick={() => {
        noirAudio.tick(420);
        onSelect(project);
      }}
      data-cursor="hover"
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden border border-white/10 bg-[#0a0a0f]/80 p-7 transition-colors duration-300 hover:border-white/25 sm:p-9"
    >
      {/* Dynamic spotlight border/surface glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, ${project.accent}1f, transparent 60%)`,
        }}
      />

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
        <div className="flex items-center gap-2.5">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
          <span>{project.code}</span>
        </div>
        <div className="flex items-center gap-2">
          {project.clearance === 'NDA ARCHIVE' && (
            <Lock className="h-3 w-3 text-[#ff5c72]" />
          )}
          <span>{project.year}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 my-10">
        <h3 className="font-display text-2xl font-bold tracking-wide text-[#f2f0ec] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-2 font-serif text-lg italic text-[#b0b0bc]">
          {project.subtitle}
        </p>
        <dl className="mt-5 space-y-3 text-sm leading-relaxed">
          {[
            { label: 'PROBLEM', text: project.problem },
            { label: 'BUILT', text: project.built },
            ...(project.result ? [{ label: 'RESULT', text: project.result }] : []),
          ].map((row) => (
            <div key={row.label} className="grid grid-cols-[4.75rem_1fr] gap-3">
              <dt
                className="pt-0.5 font-mono text-[9px] tracking-[0.24em]"
                style={{ color: row.label === 'RESULT' ? project.accent : '#8a8a96' }}
              >
                {row.label}
              </dt>
              <dd className={row.label === 'RESULT' ? 'text-[#d8d8e0]' : 'text-[#9a9aa6]'}>{row.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Bottom metrics & CTA */}
      <div className="relative z-10 border-t border-white/8 pt-5">
        {project.directLinks && project.directLinks.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2">
            {project.directLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#f2f0ec] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#ff2e4c] hover:decoration-[#ff2e4c]"
              >
                {link.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#b8b8c4]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#f2f0ec]">
          <span className="text-[#8a8a96]">{project.category}</span>
          <span className="inline-flex items-center gap-1.5 transition-colors group-hover:text-[#ff2e4c]">
            OPEN DOSSIER
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function ArchiveSection() {
  const [filter, setFilter] = useState<ProjectCategory>('ALL');
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="archive"
      className="relative z-10 border-t border-white/8 bg-[#050507]/85 px-6 py-28 backdrop-blur-sm md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header + Filter bar */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[#ff2e4c]">
              <span>02</span>
              <span className="h-[1px] w-8 bg-[#ff2e4c]/60" />
              <span>SELECTED ARCHIVE</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[#f2f0ec] sm:text-5xl">
              Declassified <span className="font-serif font-normal italic text-[#8a8a96]">Works</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    noirAudio.tick(680);
                    setFilter(cat);
                  }}
                  className={`relative border px-4 py-2 font-mono text-[10px] tracking-[0.24em] transition-all ${
                    active
                      ? 'border-[#ff2e4c] bg-[#ff2e4c]/15 text-[#f2f0ec]'
                      : 'border-white/12 bg-white/[0.02] text-[#8a8a96] hover:border-white/30 hover:text-[#f2f0ec]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal (Portaled to body so backdrop-blur never traps fixed positioning) */}
      {createPortal(
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#09090e] p-6 sm:p-9"
              >
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close dossier"
                  className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-white/15 text-[#8a8a96] transition-colors hover:border-[#ff2e4c] hover:text-[#f2f0ec]"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.28em] text-[#ff2e4c]">
                  <span>{selected.code}</span>
                  <span>//</span>
                  <span>{selected.year}</span>
                  <span>//</span>
                  <span className="text-[#8a8a96]">{selected.clearance}</span>
                </div>

                <h3 className="mt-4 pr-12 font-display text-2xl font-bold tracking-wide text-[#f2f0ec] sm:text-4xl">
                  {selected.title}
                </h3>
                <p className="mt-2 font-serif text-lg italic text-[#b0b0bc] sm:text-xl">
                  {selected.subtitle}
                </p>

                {/* Metrics strip */}
                <div className="mt-7 grid grid-cols-3 gap-px bg-white/10">
                  {selected.metrics.map((m) => (
                    <div key={m.label} className="bg-[#0d0d14] p-3.5 sm:p-5">
                      <div
                        className="font-display text-lg font-bold sm:text-2xl"
                        style={{ color: selected.accent }}
                      >
                        {m.value}
                      </div>
                      <div className="mt-1 font-mono text-[9px] tracking-[0.22em] text-[#8a8a96]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Brief */}
                <div className="mt-7">
                  <h4 className="font-mono text-[10px] tracking-[0.28em] text-[#8a8a96]">
                    THE PROBLEM
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#d0d0da] sm:text-base">
                    {selected.brief}
                  </p>
                </div>

                {/* Architecture */}
                <div className="mt-7">
                  <h4 className="font-mono text-[10px] tracking-[0.28em] text-[#8a8a96]">
                    WHAT I BUILT
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selected.architecture.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-[#c8c8d4]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#ff2e4c]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Result */}
                {selected.result && (
                  <div className="mt-7 border-l-2 pl-4" style={{ borderColor: selected.accent }}>
                    <h4 className="font-mono text-[10px] tracking-[0.28em] text-[#8a8a96]">
                      RESULT
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#f2f0ec] sm:text-base">
                      {selected.result}
                    </p>
                  </div>
                )}

                {/* Actions */}
                {(selected.liveUrl || selected.repoUrl || selected.directLinks) && (
                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  {selected.directLinks?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 border border-[#ff2e4c] bg-[#ff2e4c] px-5 py-3 font-mono text-[10px] tracking-[0.24em] text-white transition-opacity hover:opacity-90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{link.label}</span>
                    </a>
                  ))}
                  {selected.liveUrl && !selected.directLinks && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 border border-[#ff2e4c] bg-[#ff2e4c] px-5 py-3 font-mono text-[10px] tracking-[0.24em] text-white transition-opacity hover:opacity-90"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>LIVE DEPLOYMENT</span>
                  </a>
                  )}
                  {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 border border-white/18 bg-white/[0.03] px-5 py-3 font-mono text-[10px] tracking-[0.24em] text-[#f2f0ec] transition-colors hover:border-white/40"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>SOURCE REPO</span>
                  </a>
                  )}
                </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
