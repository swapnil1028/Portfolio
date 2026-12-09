import { useState } from 'react';
import { motion } from 'framer-motion';
import { TECH_ARSENAL } from '../data/portfolioData';

export default function TechStack() {
  const [activeCluster, setActiveCluster] = useState('all');

  const visibleClusters =
    activeCluster === 'all'
      ? TECH_ARSENAL
      : TECH_ARSENAL.filter((c) => c.id === activeCluster);

  return (
    <section
      id="arsenal"
      className="py-24 sm:py-32 border-b border-hairline bg-[#ECE7DC]/45"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-12 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#D94E28]">05</span>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C5953]">
                Tech Arsenal
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#141413]">
              Tools &amp; technologies I build with.
            </h2>
          </div>

          {/* Cluster Filter Bar */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter tech arsenal">
            <button
              type="button"
              role="tab"
              aria-selected={activeCluster === 'all'}
              onClick={() => setActiveCluster('all')}
              className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                activeCluster === 'all'
                  ? 'bg-[#141413] border-[#141413] text-[#F4F1EA]'
                  : 'border-hairline-strong bg-[#F4F1EA] text-[#5C5953] hover:text-[#141413]'
              }`}
            >
              All ({TECH_ARSENAL.length})
            </button>
            {TECH_ARSENAL.map((cluster) => (
              <button
                key={cluster.id}
                type="button"
                role="tab"
                aria-selected={activeCluster === cluster.id}
                onClick={() => setActiveCluster(cluster.id)}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                  activeCluster === cluster.id
                    ? 'bg-[#D94E28] border-[#D94E28] text-[#F4F1EA]'
                    : 'border-hairline-strong bg-[#F4F1EA] text-[#5C5953] hover:text-[#141413]'
                }`}
              >
                {cluster.title}
              </button>
            ))}
          </div>
        </div>

        {/* Minimal Typographic Matrix */}
        <div className="divide-y divide-[#141413]/15 border-b border-hairline-strong">
          {visibleClusters.map((cluster) => (
            <motion.div
              key={`${activeCluster}-${cluster.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#D94E28]">
                    {cluster.index}
                  </span>
                  <h3 className="font-grotesk text-xl sm:text-2xl font-semibold tracking-tight text-[#141413]">
                    {cluster.title}
                  </h3>
                </div>
                <p className="mt-2 font-sans text-sm text-[#5C5953] max-w-sm">
                  {cluster.description}
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {cluster.items.map((tech) => (
                  <span
                    key={tech}
                    className="group inline-flex items-center gap-2 px-4 py-2.5 border border-hairline-strong bg-[#F4F1EA] font-grotesk text-sm sm:text-base font-medium text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] hover:border-[#141413] transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D94E28] opacity-75 group-hover:opacity-100" />
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
