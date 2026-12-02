import { useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { TSION_PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const smoothX = useSpring(parallaxX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(parallaxY, { stiffness: 90, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    parallaxX.set(-nx * 22);
    parallaxY.set(-ny * 16);
  };

  const handleMouseLeave = () => {
    parallaxX.set(0);
    parallaxY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[82vh] lg:min-h-[88vh] bg-[#0e0a0b] text-[#eadbc8] border-b border-[#2b1a1f] overflow-hidden flex flex-col justify-between"
    >
      {/* Full-Picture Animated Portrait Background (No Zoom / Full Frame) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          className="absolute inset-0 flex items-end justify-center pt-10 sm:pt-12"
        >
          {!imgError ? (
            <div className="relative h-full max-w-full flex items-end justify-center">
              <motion.img
                src={TSION_PROFILE.portraitSrc}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -8, 0],
                        opacity: [0.86, 0.94, 0.86],
                      }
                }
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="h-full w-auto max-w-full object-contain object-bottom contrast-[1.05] saturate-[0.9]"
              />
              {/* Feathered edge vignette around the uncropped portrait */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 72% at 50% 46%, transparent 42%, rgba(14,10,11,0.72) 78%, rgba(14,10,11,1) 100%)',
                }}
              />
            </div>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#351018] via-[#1a0b0f] to-[#0e0a0b]" />
          )}
        </motion.div>

        {/* Warm Burgundy Color-Grading Wash */}
        <div className="absolute inset-0 bg-[#3a0d16]/35 mix-blend-multiply" />

        {/* Radial Spotlight Vignette Focusing on Tsion's Portrait */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 62% at 50% 38%, rgba(14,10,11,0.12) 0%, rgba(14,10,11,0.68) 64%, rgba(14,10,11,0.97) 100%)',
          }}
        />

        {/* Top & Bottom Contrast Scrims for Typography Legibility */}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#0e0a0b]/90 via-[#0e0a0b]/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0e0a0b] via-[#0e0a0b]/75 to-transparent" />

        {/* Slow Kinetic Architectural Rings Framing the Backdrop */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full border border-[#eadbc8]/12"
        />
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 92, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] rounded-full border border-dashed border-[#d48b94]/18"
        />
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-8 pb-10 lg:pt-10 lg:pb-14 flex-1 flex flex-col justify-between gap-12">
        {/* Top Micro Metadata + Monumental Headline */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[#eadbc8]/85 mb-3"
          >
            <span>{TSION_PROFILE.role}</span>
            <span>Creative Portfolio</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="text-center select-none"
          >
            <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.84] text-[#eadbc8] drop-shadow-[0_6px_28px_rgba(14,10,11,0.85)] text-[clamp(3.75rem,14.5vw,11.5rem)]">
              PORTFOLIO
            </h1>
          </motion.div>
        </div>

        {/* Bottom Flanking Editorial Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-20 sm:pt-28">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <p className="font-mono text-xs sm:text-sm uppercase tracking-wider leading-relaxed text-[#eadbc8] max-w-xs drop-shadow-sm">
              {TSION_PROFILE.tagline}
            </p>

            <div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#d48b94]/50 bg-[#160f11]/85 backdrop-blur-sm text-[11px] font-mono uppercase tracking-widest text-[#eadbc8] hover:border-[#eadbc8] hover:bg-[#eadbc8] hover:text-[#0e0a0b] transition-colors whitespace-nowrap"
              >
                <span>{TSION_PROFILE.availability}</span>
                <span aria-hidden="true">✦</span>
              </a>
            </div>

            <p className="font-display italic text-3xl sm:text-4xl text-[#e29ca5] pt-1 drop-shadow-sm">
              {TSION_PROFILE.fullName}
            </p>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col lg:items-end justify-end pb-1"
          >
            <p className="text-xs sm:text-sm text-[#eadbc8]/90 leading-relaxed max-w-xs lg:text-right drop-shadow-sm">
              {TSION_PROFILE.shortNote}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
