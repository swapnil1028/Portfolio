import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const HIGHLIGHTS = [
  { label: 'Academic Standing', value: `${PROFILE.cgpa} CGPA`, sub: 'B.Tech IT · VIT Pune' },
  { label: 'Research Output', value: '02 Papers', sub: 'Scopus-Indexed · AITC 24 & 25' },
  { label: 'Social Leadership', value: '2,026', sub: "Blood-D'26 · Event Head (SW&D)" },
  { label: 'Open Repositories', value: '12 Repos', sub: 'Full-Stack, AI & Systems' },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 border-b border-hairline"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-12 border-b border-hairline">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#D94E28]">01</span>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C5953]">
              A Little About Me
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8C8880]">
            Curiosity × Craft
          </span>
        </div>

        {/* Editorial Asymmetric Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Large Pull Statement */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.05] text-[#141413]">
              I learn by building systems that{' '}
              <span className="text-[#D94E28] italic font-semibold">actually run</span>{' '}
              in the real world.
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-hairline">
              <p className="font-sans text-[15px] leading-relaxed text-[#5C5953]">
                I&apos;m <strong className="text-[#141413] font-medium">Swapnil Sunil Koli</strong>, a final-year B.Tech Information Technology student at Vishwakarma Institute of Technology, Pune. My journey started in Jaysingpur and Ichalkaranji with a curiosity for how software turns raw ideas into working products.
              </p>
              <p className="font-sans text-[15px] leading-relaxed text-[#5C5953]">
                Whether it&apos;s wiring a sub-second multilingual voice AI pipeline, training dual-stream deepfake detectors, or shipping full-stack commuter and campus tools, I enjoy moving fluidly between{' '}
                <strong className="text-[#141413] font-medium">interface craft</strong> and{' '}
                <strong className="text-[#141413] font-medium">systems architecture</strong>.
              </p>
            </div>
          </motion.div>

          {/* Right Editorial Typographic Specimen & Fact Stack */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 border border-hairline-strong bg-[#ECE7DC]/60 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-hairline">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C5953]">
                Profile Telemetry
              </span>
              <span className="font-mono text-[11px] text-[#D94E28]">VIT PUNE · IT</span>
            </div>

            <div className="divide-y divide-[#141413]/12">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                >
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#5C5953]">
                      {item.label}
                    </div>
                    <div className="font-sans text-xs text-[#8C8880] mt-0.5">
                      {item.sub}
                    </div>
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141413]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
