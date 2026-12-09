import { motion } from 'framer-motion';
import { BookOpenCheck } from 'lucide-react';
import { PUBLICATIONS_LIST } from '../data/portfolioData';

export default function Publications() {
  return (
    <section
      id="publications"
      className="py-24 sm:py-32 border-b border-hairline bg-[#141413] text-[#F4F1EA]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-14 border-b border-[#F4F1EA]/15">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#D94E28]">04</span>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#8C8880]">
                Publications · Peer-Reviewed Research
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#F4F1EA]">
              Published in Scopus conferences.
            </h2>
          </div>
          <p className="font-sans text-sm text-[#F4F1EA]/70 max-w-sm">
            Research papers presented and published at international conferences organized by Hinweis Research.
          </p>
        </div>

        {/* Publication Spreads */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PUBLICATIONS_LIST.map((pub, idx) => (
            <motion.article
              key={pub.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border border-[#F4F1EA]/18 bg-[#1B1B19] p-7 sm:p-9 flex flex-col justify-between hover:border-[#D94E28] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#F4F1EA]/12">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D94E28]">
                    <BookOpenCheck className="w-4 h-4" />
                    <span>{pub.indexing}</span>
                  </div>
                  <span className="font-display text-2xl font-bold text-[#F4F1EA]/25">
                    {pub.number}
                  </span>
                </div>

                <div className="font-mono text-xs uppercase tracking-wider text-[#8C8880] mb-2">
                  {pub.conference} · {pub.organizer} ({pub.year})
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F1EA]">
                  &ldquo;{pub.title}&rdquo;
                </h3>

                <p className="mt-4 font-sans text-[14.5px] leading-relaxed text-[#F4F1EA]/75">
                  {pub.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F4F1EA]/12 flex flex-wrap gap-2">
                {pub.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 border border-[#F4F1EA]/18 font-mono text-[11px] text-[#F4F1EA]/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
