import { useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#141413] text-[#F4F1EA] pt-24 sm:pt-32 pb-12"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between pb-6 mb-12 border-b border-[#F4F1EA]/15">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#D94E28]">08</span>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#8C8880]">
              Contact · Let&apos;s Connect
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8C8880]">
            {PROFILE.location}
          </span>
        </div>

        {/* Oversized Closing Statement */}
        <div className="max-w-4xl">
          <h2 className="font-display font-bold tracking-[-0.035em] leading-[0.95] text-[clamp(2.3rem,6vw,5rem)]">
            Let&apos;s connect and build something{' '}
            <span className="text-[#D94E28]">meaningful.</span>
          </h2>
          <p className="mt-5 font-grotesk text-lg text-[#F4F1EA]/75 max-w-2xl">
            Always happy to chat about software engineering, web technologies, applied AI, or collaborating on interesting ideas.
          </p>
        </div>

        {/* Direct Action Row */}
        <div className="mt-10 flex flex-wrap items-center gap-3.5">
          <MagneticButton
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-3 bg-[#D94E28] text-[#F4F1EA] px-6 py-4 font-mono text-xs uppercase tracking-widest hover:bg-[#F4F1EA] hover:text-[#141413] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>{PROFILE.email}</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>

          <MagneticButton
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 border border-[#F4F1EA]/25 px-5 py-4 font-mono text-xs uppercase tracking-widest text-[#F4F1EA] hover:border-[#F4F1EA] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#D94E28]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Email</span>
              </>
            )}
          </MagneticButton>

          <MagneticButton
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-[#F4F1EA]/25 px-5 py-4 font-mono text-xs uppercase tracking-widest text-[#F4F1EA] hover:border-[#D94E28] hover:text-[#D94E28] transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>View Resume</span>
            <ArrowUpRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* Links Matrix */}
        <div className="mt-20 pt-10 border-t border-[#F4F1EA]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          <div className="lg:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2">
              Email
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-grotesk text-sm sm:text-base hover:text-[#D94E28] transition-colors break-all"
            >
              {PROFILE.email}
            </a>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2">
              GitHub
            </div>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-grotesk text-base hover:text-[#D94E28] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>@swapnil1028</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2">
              LinkedIn
            </div>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-grotesk text-base hover:text-[#D94E28] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>Swapnil Koli</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2">
              LeetCode
            </div>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-grotesk text-base hover:text-[#D94E28] transition-colors"
            >
              <Code2 className="w-4 h-4" />
              <span>@swapster1</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8880] mb-2">
              Instagram &amp; Phone
            </div>
            <div className="space-y-1.5">
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-grotesk text-base hover:text-[#D94E28] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>@swap.says</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
              <a
                href="tel:+919699670029"
                className="flex items-center gap-2 font-mono text-xs text-[#8C8880] hover:text-[#D94E28] transition-colors"
              >
                <Phone className="w-3 h-3 text-[#D94E28]" />
                {PROFILE.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-16 pt-6 border-t border-[#F4F1EA]/10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-[#8C8880]">
          <span>© 2026 {PROFILE.fullName}</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#F4F1EA]/80 hover:text-[#D94E28] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
