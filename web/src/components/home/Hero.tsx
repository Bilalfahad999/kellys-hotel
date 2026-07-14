import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { HERO_VIDEO, IMAGES } from '../../data/home';
import { EASE_WARM } from '../../lib/motion';
import { AnimatedText, Magnetic } from '../../motion';

export default function Hero() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only load the hero video on capable connections/devices. Mobile, data-saver
  // and reduced-motion users get the lightweight poster image (better LCP + data).
  const [allowVideo, setAllowVideo] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const smallScreen = window.matchMedia('(max-width: 767px)').matches;
    const slow = conn?.saveData || (conn?.effectiveType ? /2g/.test(conn.effectiveType) : false);
    if (!smallScreen && !slow) setAllowVideo(true);
  }, [reduce]);

  // Pause video when off-screen (performance).
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !allowVideo) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.1 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [allowVideo]);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Media layer */}
      <div className="absolute inset-0">
        {allowVideo ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster={IMAGES.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        ) : (
          <img
            src={IMAGES.heroPoster}
            alt=""
            className="h-full w-full object-cover"
            decoding="async"
          />
        )}
        {/* Warm legibility scrim, bottom-weighted */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/45 to-ink-900/35" />
        <div className="absolute inset-0 bg-green-900/20 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-x flex min-h-[100svh] flex-col justify-end pb-28 pt-32 md:justify-center md:pb-32">
        <motion.div
          initial={reduce ? false : 'hidden'}
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
          className="max-w-2xl"
        >
          <Item reduce={reduce}>
            <p className="font-script text-sm uppercase tracking-[0.22em] text-brass-300">
              Est. 1917 · Cranbourne
            </p>
          </Item>
          <h1 className="mt-4 font-display font-semibold text-cream-50 text-[clamp(2.75rem,8vw,4.75rem)] leading-[1.05] tracking-tight">
            <AnimatedText as="span" trigger="mount" delay={0.3} text="Cranbourne's local," className="block" />
            <AnimatedText as="span" trigger="mount" delay={0.55} text="since 1917." className="block text-brass-300" />
          </h1>
          <Item reduce={reduce}>
            <p className="mt-5 max-w-lg text-lg text-cream-100">
              Four generations of family welcome. A bistro, a bar, and a beer garden under the old
              elms — serving 2,500 locals every week.
            </p>
          </Item>
          <Item reduce={reduce}>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Magnetic className="w-full sm:w-auto"><Link to="/book" className="btn btn-gold btn-lg w-full">Book a Table</Link></Magnetic>
              <Link to="/menu" className="btn btn-on-dark btn-lg w-full sm:w-auto">Explore the Menu</Link>
            </div>
          </Item>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#welcome"
        aria-label="Scroll to welcome"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center text-cream-50/80 md:flex"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown size={22} className={reduce ? '' : 'animate-bouncey'} aria-hidden />
      </a>
    </section>
  );
}

function Item({ children, reduce }: { children: React.ReactNode; reduce: boolean | null }) {
  if (reduce) return <div>{children}</div>;
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_WARM } } }}
    >
      {children}
    </motion.div>
  );
}
