import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Publications from './components/Publications';
import TechStack from './components/TechStack';
import Journey from './components/Journey';
import BeyondCode from './components/BeyondCode';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const lenisRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F4F1EA] text-[#141413]">
      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#D94E28] origin-left z-[60]"
      />

      {/* Film Grain Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Subtle Desktop Cursor Ring */}
      <CustomCursor />

      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero onExploreWork={() => handleNavigate('work')} />
        <About />
        <Education />
        <Projects />
        <Publications />
        <TechStack />
        <Journey />
        <BeyondCode />
      </main>

      <Contact />
    </div>
  );
}
