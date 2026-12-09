import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Compass,
  Film,
  HeartHandshake,
  Instagram,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { CREATIVE_STORYTELLING, LEADERSHIP_IMPACT } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

const DIMENSION_ICONS = {
  chairperson: Users,
  'blood-d': HeartHandshake,
  prism: Sparkles,
};

export default function BeyondCode() {
  const [activeDispatchId, setActiveDispatchId] = useState(
    CREATIVE_STORYTELLING.dispatches[0].id
  );

  const activeDispatch =
    CREATIVE_STORYTELLING.dispatches.find((d) => d.id === activeDispatchId) ||
    CREATIVE_STORYTELLING.dispatches[0];

  return (
    <section
      id="beyond"
      className="py-24 sm:py-32 border-b border-hairline bg-[#ECE7DC]/55"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 mb-16 border-b border-hairline">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#D94E28]">07</span>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#5C5953]">
                Beyond The Code · Creative Side &amp; Social Impact
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#141413]">
              Stories on the trail.{' '}
              <span className="text-[#D94E28]">Impact on the ground.</span>
            </h2>
          </div>

          <p className="font-sans text-sm text-[#5C5953] max-w-sm">
            Marathi cultural storytelling through{' '}
            <a
              href={CREATIVE_STORYTELLING.url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[#141413] underline decoration-[#D94E28] underline-offset-4 hover:text-[#D94E28]"
            >
              {CREATIVE_STORYTELLING.handle}
            </a>{' '}
            and student-led community welfare with SW&amp;D (NSS Unit A-65).
          </p>
        </div>

        {/* ============================================================
            PART A: CREATIVE SIDE — TRAVELING, STORYTELLING & @swap.says
           ============================================================ */}
        <div className="pb-20 mb-20 border-b border-hairline-strong">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D94E28]">
              <Compass className="w-4 h-4" />
              <span>Part A · Creative Side</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#5C5953]">
              Marathi Storytelling · Kolhapuri Dialect
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Narrative Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.06] text-[#141413]">
                  {CREATIVE_STORYTELLING.headline}
                </h3>
              </div>

              <p className="font-grotesk text-lg leading-relaxed text-[#141413]/90">
                {CREATIVE_STORYTELLING.intro}
              </p>

              <p className="font-sans text-[15px] leading-relaxed text-[#5C5953]">
                {CREATIVE_STORYTELLING.voice}
              </p>

              {/* End-to-End Creation Tags */}
              <div className="pt-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2.5">
                  End-to-End Creative Process
                </div>
                <div className="flex flex-wrap gap-2">
                  {CREATIVE_STORYTELLING.craft.map((step) => (
                    <span
                      key={step}
                      className="px-3 py-1.5 border border-hairline-strong bg-[#F4F1EA] font-mono text-[11px] text-[#141413]"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>

              {/* Instagram CTA */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={CREATIVE_STORYTELLING.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#141413] text-[#F4F1EA] px-5 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-[#D94E28] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Explore {CREATIVE_STORYTELLING.handle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#5C5953]">
                  instagram.com/swap.says
                </span>
              </div>
            </motion.div>

            {/* Right Interactive Field Notes & Reel Index */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 bg-[#141413] text-[#F4F1EA] border border-[#141413] p-6 sm:p-8"
            >
              {/* Top Panel Bar */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#F4F1EA]/15">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#F4F1EA]/80">
                  <Film className="w-3.5 h-3.5 text-[#D94E28]" />
                  <span>Field Notes · {CREATIVE_STORYTELLING.handle}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#D94E28]">
                  Organic Reach
                </span>
              </div>

              {/* 2x2 Verified Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {CREATIVE_STORYTELLING.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 bg-[#1C1C1A] border border-[#F4F1EA]/12"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F4F1EA]">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#D94E28] mt-1">
                      {stat.label}
                    </div>
                    <div className="font-sans text-[11px] text-[#8C8880] mt-0.5">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Story Trail Selector */}
              <div className="pt-4 border-t border-[#F4F1EA]/15">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-3">
                  Select a Story Dispatch
                </div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {CREATIVE_STORYTELLING.dispatches.map((item) => {
                    const isActive = item.id === activeDispatch.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveDispatchId(item.id)}
                        className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#D94E28] border-[#D94E28] text-[#F4F1EA]'
                            : 'border-[#F4F1EA]/20 bg-[#1B1B19] text-[#F4F1EA]/70 hover:text-[#F4F1EA] hover:border-[#F4F1EA]/45'
                        }`}
                      >
                        {item.index} · {item.place.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>

                {/* Active Dispatch Card */}
                <motion.div
                  key={activeDispatch.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="p-5 bg-[#1B1B19] border border-[#F4F1EA]/15 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8C8880]">
                      <MapPin className="w-3.5 h-3.5 text-[#D94E28]" />
                      <span>{activeDispatch.region}</span>
                    </div>
                    <span className="px-2.5 py-0.5 bg-[#D94E28]/15 border border-[#D94E28]/40 font-mono text-[10px] uppercase tracking-wider text-[#D94E28]">
                      {activeDispatch.metric}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-grotesk text-xl font-bold text-[#F4F1EA]">
                      {activeDispatch.place}
                    </h4>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#8C8880] mt-0.5">
                      {activeDispatch.angle}
                    </div>
                  </div>

                  <p className="font-sans text-sm leading-relaxed text-[#F4F1EA]/80">
                    {activeDispatch.note}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ============================================================
            PART B: LEADERSHIP & SOCIAL IMPACT — SW&D, BLOOD-D'26, PRISM'26
           ============================================================ */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D94E28]">
              <HeartHandshake className="w-4 h-4" />
              <span>Part B · Leadership &amp; Social Impact</span>
            </div>
            <div className="text-left sm:text-right">
              <div className="font-mono text-xs uppercase tracking-widest text-[#141413] font-medium">
                {LEADERSHIP_IMPACT.organization}
              </div>
              <div className="font-mono text-[11px] text-[#5C5953] mt-0.5">
                {LEADERSHIP_IMPACT.unit}
              </div>
            </div>
          </div>

          {/* Committee Identity & Motto Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 mb-12 border-b border-hairline-strong items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#D94E28]/40 bg-[#F4F1EA] font-mono text-[11px] uppercase tracking-widest text-[#D94E28]">
                <span>&ldquo;{LEADERSHIP_IMPACT.motto}&rdquo;</span>
              </div>
              <h3 className="font-grotesk text-2xl font-bold tracking-tight text-[#141413]">
                {LEADERSHIP_IMPACT.vision}
              </h3>
              <p className="font-sans text-[15px] leading-relaxed text-[#5C5953]">
                {LEADERSHIP_IMPACT.overview}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LEADERSHIP_IMPACT.focusAreas.map((area) => (
                <div
                  key={area.name}
                  className="border border-hairline-strong bg-[#F4F1EA] p-4 sm:p-5"
                >
                  <div className="font-grotesk text-sm font-bold text-[#141413]">
                    {area.name}
                  </div>
                  <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#5C5953]">
                    {area.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Three Dimensions of Contribution */}
          <div className="space-y-8">
            {LEADERSHIP_IMPACT.dimensions.map((dim, idx) => {
              const Icon = DIMENSION_ICONS[dim.id] || Award;
              const isDarkHighlight = dim.id === 'blood-d';

              return (
                <motion.article
                  key={dim.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${
                    isDarkHighlight
                      ? 'bg-[#141413] text-[#F4F1EA] border-[#141413]'
                      : 'bg-[#F4F1EA] text-[#141413] border-hairline-strong'
                  }`}
                >
                  {/* Left Role & Stat Column */}
                  <div className="lg:col-span-4 space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D94E28]">
                        <Icon className="w-4 h-4" />
                        <span>
                          {dim.index} · {dim.role}
                        </span>
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                        {dim.title}
                      </h3>
                      <p
                        className={`mt-2 font-mono text-[11px] uppercase tracking-wider ${
                          isDarkHighlight ? 'text-[#8C8880]' : 'text-[#5C5953]'
                        }`}
                      >
                        {dim.period}
                      </p>
                    </div>

                    <div
                      className={`pt-4 border-t ${
                        isDarkHighlight
                          ? 'border-[#F4F1EA]/15'
                          : 'border-hairline'
                      }`}
                    >
                      <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#D94E28]">
                        {dim.metricValue}
                      </div>
                      <div
                        className={`font-mono text-[11px] uppercase tracking-wider mt-1 ${
                          isDarkHighlight ? 'text-[#F4F1EA]/80' : 'text-[#5C5953]'
                        }`}
                      >
                        {dim.metricLabel}
                      </div>
                    </div>
                  </div>

                  {/* Right Contribution & Execution Details */}
                  <div className="lg:col-span-8 space-y-5">
                    <p
                      className={`font-grotesk text-base sm:text-lg leading-relaxed ${
                        isDarkHighlight ? 'text-[#F4F1EA]/90' : 'text-[#141413]/90'
                      }`}
                    >
                      {dim.summary}
                    </p>

                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] mb-3 text-[#8C8880]">
                        What I Personally Handled
                      </h4>
                      <ul className="space-y-2.5">
                        {dim.contributions.map((point, pIdx) => (
                          <li
                            key={pIdx}
                            className={`flex items-start gap-2.5 font-sans text-[14px] leading-relaxed ${
                              isDarkHighlight
                                ? 'text-[#F4F1EA]/80'
                                : 'text-[#5C5953]'
                            }`}
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D94E28]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Optional PRISM Guests & Verticals */}
                    {dim.guests && (
                      <div className="pt-4 border-t border-hairline space-y-4">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2">
                            Distinguished Personalities Hosted
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {dim.guests.map((guest) => (
                              <span
                                key={guest}
                                className="px-3 py-1 bg-[#ECE7DC] border border-hairline font-grotesk text-xs font-semibold text-[#141413]"
                              >
                                {guest}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2">
                            PRISM&apos;26 Activity Verticals
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {dim.verticals.map((v) => (
                              <span
                                key={v}
                                className="px-2.5 py-1 border border-hairline font-mono text-[11px] text-[#5C5953]"
                              >
                                {v}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Official SW&D Links Bar */}
          <div className="mt-12 pt-8 border-t border-hairline-strong flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C5953]">
              Official Committee &amp; Event Coverage
            </span>
            <div className="flex flex-wrap gap-2.5">
              {LEADERSHIP_IMPACT.links.map((link) => (
                <MagneticButton
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-hairline-strong bg-[#F4F1EA] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] hover:border-[#141413] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </MagneticButton>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
