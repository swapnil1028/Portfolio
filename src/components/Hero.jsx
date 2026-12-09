import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Code2, FileText, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import HeroCanvas from './HeroCanvas';
import MagneticButton from './MagneticButton';

const MARQUEE_ITEMS = [
  'ASPIRING SOFTWARE ENGINEER',
  'FULL-STACK WEB DEVELOPMENT',
  'VOICE AI & VECTOR RAG',
  'COMPUTER VISION',
  'SCOPUS-INDEXED RESEARCH',
  'VIT PUNE · B.TECH IT',
];

export default function Hero({ onExploreWork }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 sm:pt-28 overflow-hidden border-b border-hairline"
    >
      <HeroCanvas />

      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center py-10 sm:py-14">
        {/* Top Metadata Row */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-hairline">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-[#D94E28]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C5953]">
              Digital Portfolio · VIT Pune
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C5953]">
            <span>{PROFILE.location}</span>
            <span className="hidden sm:inline text-[#141413]/25">/</span>
            <span className="hidden sm:inline text-[#141413]">
              Final-Year B.Tech IT · CGPA {PROFILE.cgpa}
            </span>
          </div>
        </div>

        {/* Main Editorial Intro Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-6">
            <div className="hero-stagger">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#D94E28] block mb-3">
                Aspiring Software Engineer &amp; Developer
              </span>
              <h1 className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-[clamp(2.35rem,6.1vw,5.25rem)] text-[#141413]">
                Swapnil Sunil Koli<span className="text-[#D94E28]">.</span>
              </h1>
            </div>

            <p className="hero-stagger font-grotesk text-lg sm:text-xl lg:text-[1.45rem] font-normal leading-[1.45] text-[#141413]/90 max-w-2xl">
              Hi, I&apos;m <strong className="font-semibold text-[#141413]">Swapnil Sunil Koli</strong> — an aspiring software engineer and final-year B.Tech IT student at VIT Pune. I enjoy experimenting across full-stack web systems, applied AI, and problem-solving to build software that is practical, fast, and reliable.
            </p>

            {/* Primary CTAs */}
            <div className="hero-stagger pt-2 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={onExploreWork}
                className="group inline-flex items-center gap-2.5 bg-[#141413] text-[#F4F1EA] px-5 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-[#D94E28] transition-colors cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#141413] bg-[#ECE7DC]/70 text-[#141413] px-5 py-3.5 font-mono text-xs uppercase tracking-widest hover:bg-[#141413] hover:text-[#F4F1EA] transition-colors"
              >
                <FileText className="w-4 h-4 text-[#D94E28]" />
                <span>View Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Quick Profile Links Card */}
          <div className="hero-stagger lg:col-span-4 border border-hairline-strong bg-[#ECE7DC]/65 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-hairline font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C5953]">
              <span>Profiles &amp; Code</span>
              <span className="text-[#D94E28]">@swapnil1028</span>
            </div>

            <div className="divide-y divide-[#141413]/12">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 flex items-center justify-between font-mono text-xs hover:text-[#D94E28] transition-colors group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 flex items-center justify-between font-mono text-xs hover:text-[#D94E28] transition-colors group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>

              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 flex items-center justify-between font-mono text-xs hover:text-[#D94E28] transition-colors group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Code2 className="w-4 h-4" />
                  <span>LeetCode</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 flex items-center justify-between font-mono text-xs hover:text-[#D94E28] transition-colors group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText className="w-4 h-4" />
                  <span>Resume (PDF)</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Kinetic Marquee Strip */}
      <div className="relative z-10 border-t border-hairline bg-[#ECE7DC]/75 py-3 overflow-hidden">
        <div className="animate-marquee font-mono text-[11px] uppercase tracking-[0.22em] text-[#5C5953]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-6 px-6">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#D94E28]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
