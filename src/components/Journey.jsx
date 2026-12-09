import { motion } from 'framer-motion';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

export default function Journey() {
  return (
    <section id="journey" className="py-24 sm:py-32 border-b border-hairline">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-14 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#D94E28]">06</span>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C5953]">
                Experience &amp; Leadership
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#141413]">
              Where I&apos;ve contributed.
            </h2>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <p className="font-sans text-sm text-[#5C5953] max-w-sm sm:text-right">
              Hands-on internship engineering at Eduplus Campus alongside student leadership at VIT Pune.
            </p>
            <a
              href="#beyond"
              className="font-mono text-[11px] uppercase tracking-widest text-[#D94E28] hover:underline"
            >
              Read full SW&amp;D, Blood-D&apos;26 &amp; PRISM&apos;26 impact below ↓
            </a>
          </div>
        </div>

        {/* Editorial Timeline */}
        <div className="divide-y divide-[#141413]/14 border-t border-b border-hairline-strong">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.div
              key={`${item.title}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              {/* Period & Category */}
              <div className="lg:col-span-3 flex flex-col gap-1">
                <span className="font-mono text-xs font-medium tracking-wider text-[#141413]">
                  {item.period}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D94E28]">
                  {item.type}
                </span>
              </div>

              {/* Role & Organization */}
              <div className="lg:col-span-4">
                <h3 className="font-grotesk text-xl font-bold tracking-tight text-[#141413]">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-[#5C5953] mt-1">
                  {item.org}
                </p>
                <span className="inline-block mt-3 px-2.5 py-1 border border-hairline bg-[#ECE7DC] font-mono text-[11px] text-[#141413]">
                  {item.highlight}
                </span>
              </div>

              {/* Details */}
              <div className="lg:col-span-5">
                <ul className="space-y-2">
                  {item.details.map((detail, dIdx) => (
                    <li
                      key={dIdx}
                      className="flex items-start gap-2.5 font-sans text-[14px] leading-relaxed text-[#5C5953]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#141413]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
