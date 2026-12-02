import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { TSION_PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Socials', href: '#socials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 bg-[#0e0a0b]/95 backdrop-blur-sm border-b border-[#2b1a1f]">
      <motion.div
        style={{ scaleX }}
        className="origin-left h-[2px] w-full bg-[#9e4250]"
        aria-hidden="true"
      />

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-semibold tracking-tight text-[#eadbc8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#eadbc8]"
        >
          {TSION_PROFILE.brand}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#b5a397] hover:text-[#eadbc8] transition-colors whitespace-nowrap shrink-0 py-1 group focus-visible:outline-2 focus-visible:outline-[#eadbc8]"
            >
              {link.label}
              <span
                className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#9e4250] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium bg-[#eadbc8] text-[#0e0a0b] hover:bg-[#9e4250] hover:text-[#eadbc8] transition-colors whitespace-nowrap shrink-0"
          >
            Book a Project
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#322024] text-[#eadbc8] hover:border-[#9e4250] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-[#2b1a1f] bg-[#0e0a0b] px-5 py-4 flex flex-col gap-2"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-sm font-medium text-[#eadbc8] border-b border-[#24161a] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
