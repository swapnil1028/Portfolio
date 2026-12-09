import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'arsenal', label: 'Arsenal' },
  { id: 'journey', label: 'Experience' },
  { id: 'beyond', label: 'Impact' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [puneTime, setPuneTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setPuneTime(`${formatted} IST`);
      } catch {
        setPuneTime('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
      const sections = ['home', ...NAV_LINKS.map((l) => l.id)];
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F4F1EA]/92 backdrop-blur-md border-b border-hairline py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
            aria-label="Scroll to top"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center border border-[#141413]/25 font-mono text-xs font-medium tracking-wider group-hover:bg-[#141413] group-hover:text-[#F4F1EA] transition-colors">
              {PROFILE.initials}
            </span>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-grotesk text-sm font-semibold tracking-tight">
                {PROFILE.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#5C5953] mt-1">
                Pune, IN · {puneTime}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 border border-hairline bg-[#F4F1EA]/85 px-1.5 py-1.5 backdrop-blur-sm"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#F4F1EA]'
                      : 'text-[#5C5953] hover:text-[#141413]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#141413] -z-10"
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 border border-[#141413] bg-[#141413] text-[#F4F1EA] px-3.5 py-2 font-mono text-[11px] uppercase tracking-widest hover:bg-[#D94E28] hover:border-[#D94E28] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden xl:inline-flex items-center gap-2 border border-hairline-strong bg-[#F4F1EA] text-[#141413] px-3.5 py-2 font-mono text-[11px] uppercase tracking-widest hover:border-[#141413] transition-colors cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 border border-hairline-strong bg-[#F4F1EA] text-[#141413]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#141413] text-[#F4F1EA] pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[#F4F1EA]/15 border-t border-b border-[#F4F1EA]/15">
              {NAV_LINKS.map((link, idx) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className="py-4 flex items-baseline justify-between text-left group"
                >
                  <span className="font-display text-2xl font-bold tracking-tight group-hover:text-[#D94E28] transition-colors">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs text-[#8C8880]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </div>

            <div className="space-y-4 pt-6">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#D94E28] text-[#F4F1EA] px-4 py-2.5 font-mono text-xs uppercase tracking-widest"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-widest">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D94E28]"
                >
                  GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D94E28]"
                >
                  LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#D94E28]"
                >
                  LeetCode <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
