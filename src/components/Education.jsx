import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 sm:py-32 border-b border-hairline bg-[#ECE7DC]/40"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-14 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#D94E28]">02</span>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C5953]">
                Education
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#141413]">
              Academic foundation.
            </h2>
          </div>
          <p className="font-sans text-sm text-[#5C5953] max-w-sm">
            Consistent academic progression from secondary schooling in Jaysingpur and Ichalkaranji to B.Tech Information Technology in Pune.
          </p>
        </div>

        {/* 3-Stage Editorial Grid: B.Tech, 12th HSC, 10th SSC */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.article
              key={edu.level}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border border-hairline-strong bg-[#F4F1EA] p-6 sm:p-8 flex flex-col justify-between hover:border-[#141413] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-hairline">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D94E28]">
                    {edu.level}
                  </span>
                  <span className="font-mono text-[11px] text-[#5C5953]">
                    {edu.period}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-[#141413] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-grotesk text-xl font-bold tracking-tight text-[#141413] leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="font-sans text-sm font-medium text-[#141413]/80 mt-1">
                      {edu.institution}
                    </p>
                    <p className="font-mono text-[11px] text-[#8C8880] mt-0.5">
                      {edu.location}
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-sans text-[14px] leading-relaxed text-[#5C5953]">
                  {edu.summary}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-hairline flex items-baseline justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#8C8880]">
                  {edu.scoreLabel}
                </span>
                <span className="font-display text-3xl font-bold tracking-tight text-[#141413]">
                  {edu.score}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
