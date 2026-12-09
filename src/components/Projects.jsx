import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ARCHIVE_REPOS, FLAGSHIP_PROJECTS, PROFILE } from '../data/portfolioData';
import ProjectVisual from './ProjectVisuals';
import MagneticButton from './MagneticButton';

export default function Projects() {
  return (
    <section id="work" className="py-24 sm:py-32 border-b border-hairline">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-16 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#D94E28]">03</span>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C5953]">
                Selected Projects
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[0.95] text-[#141413]">
              Built to solve real problems.
            </h2>
          </div>
          <p className="font-sans text-sm text-[#5C5953] max-w-sm">
            Six flagship builds across voice AI, smart mobility, ML tooling, and full-stack web engineering—each linking directly to its GitHub repository.
          </p>
        </div>

        {/* Flagship Case Studies — Alternating Editorial Spreads */}
        <div className="space-y-24 sm:space-y-32">
          {FLAGSHIP_PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="pt-12 border-t border-hairline-strong grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
              >
                {/* Interactive Architectural Preview Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="group relative">
                    <div className="flex items-center justify-between mb-3 font-mono text-[11px] uppercase tracking-widest text-[#5C5953]">
                      <span>PROJECT {project.number}</span>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#D94E28] transition-colors"
                      >
                        <span>{project.repoLabel}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                    <div className="transition-transform duration-500 group-hover:-translate-y-1">
                      <ProjectVisual type={project.visualType} />
                    </div>
                  </div>
                </div>

                {/* Case Study Narrative Column */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D94E28]">
                      {project.category}
                    </span>
                    <span className="font-display text-3xl font-bold text-[#141413]/15">
                      {project.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#141413]">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-baseline gap-2 hover:text-[#D94E28] transition-colors group"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight className="w-5 h-5 shrink-0 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </a>
                    </h3>
                    <p className="mt-3 font-grotesk text-lg text-[#141413]/85 leading-snug">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Problem & Contribution */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-hairline">
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-1.5">
                        Problem
                      </h4>
                      <p className="font-sans text-[13.5px] leading-relaxed text-[#5C5953]">
                        {project.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-1.5">
                        My Contribution
                      </h4>
                      <p className="font-sans text-[13.5px] leading-relaxed text-[#5C5953]">
                        {project.contribution}
                      </p>
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="pt-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2.5">
                      Key Capabilities
                    </h4>
                    <ul className="space-y-1.5">
                      {project.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2.5 font-sans text-[13.5px] text-[#141413]/90"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D94E28]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 border border-hairline bg-[#ECE7DC]/70 font-mono text-[11px] text-[#141413]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Direct GitHub Repository Link(s) */}
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#141413] text-[#F4F1EA] px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest hover:bg-[#D94E28] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>
                        {project.github === PROFILE.github
                          ? 'View on GitHub'
                          : 'Open GitHub Repo'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </MagneticButton>

                    {project.secondaryGithub && (
                      <MagneticButton
                        href={project.secondaryGithub}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-hairline-strong px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest hover:border-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{project.secondaryLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </MagneticButton>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Curated GitHub Archive Index */}
        <div className="mt-28 pt-12 border-t border-hairline-strong">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D94E28]">
                GitHub Archive · Direct Repository Links
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                Additional Verified Repositories
              </h3>
            </div>
            <a
              href={`${PROFILE.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="editorial-link font-mono text-xs uppercase tracking-widest text-[#141413]"
            >
              <span>All Repositories on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="divide-y divide-[#141413]/15 border-t border-b border-hairline-strong">
            {ARCHIVE_REPOS.map((repo, idx) => (
              <a
                key={repo.id}
                href={repo.github}
                target="_blank"
                rel="noreferrer"
                className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#ECE7DC]/70 px-3 -mx-3 transition-colors"
              >
                <div className="md:col-span-1 font-mono text-xs text-[#8C8880]">
                  0{FLAGSHIP_PROJECTS.length + idx + 1}
                </div>
                <div className="md:col-span-4">
                  <div className="font-grotesk text-lg font-semibold text-[#141413] group-hover:text-[#D94E28] transition-colors">
                    {repo.name}
                  </div>
                  <div className="font-mono text-[11px] text-[#5C5953] mt-0.5">
                    {repo.domain}
                  </div>
                </div>
                <div className="md:col-span-6 font-sans text-sm text-[#5C5953]">
                  {repo.summary}
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <ArrowUpRight className="w-5 h-5 text-[#141413] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D94E28]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
