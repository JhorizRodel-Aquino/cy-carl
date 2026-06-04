import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks } from '../data/wedding.js';
import { useRsvp } from './RsvpContext.jsx';

export default function Navbar() {
  const { open } = useRsvp();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  // Solid background after leaving the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur shadow-paper border-b border-sepia/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-4 sm:px-6 h-16">
        <button
          onClick={() => go('home')}
          className="font-script text-3xl text-burgundy leading-none"
        >
          Carl <span className="text-olive">&amp;</span> Cyrielle
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className={`font-type text-xs uppercase tracking-widest px-3 py-2 rounded-sm transition-colors ${
                  active === l.id
                    ? 'text-burgundy marker-underline'
                    : 'text-ink/70 hover:text-burgundy'
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={open}
              className="ml-2 font-type text-xs uppercase tracking-widest bg-burgundy text-cream px-4 py-2 rounded-sm hover:bg-burgundy-dark transition-colors"
            >
              RSVP
            </button>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="lg:hidden flex flex-col gap-1.5 p-2"
        >
          <span
            className={`block h-0.5 w-6 bg-burgundy transition-transform ${
              menuOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span className={`block h-0.5 w-6 bg-burgundy transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span
            className={`block h-0.5 w-6 bg-burgundy transition-transform ${
              menuOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile flap menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="lg:hidden origin-top overflow-hidden bg-cream/98 backdrop-blur border-b border-sepia/20 shadow-paper"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <ul className="px-6 py-4 grid grid-cols-2 gap-x-4 gap-y-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => go(l.id)}
                    className={`w-full text-left font-type text-sm uppercase tracking-widest py-2 ${
                      active === l.id ? 'text-burgundy' : 'text-ink/70'
                    }`}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="px-6 pb-5">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  open();
                }}
                className="w-full font-type text-sm uppercase tracking-widest bg-burgundy text-cream py-3 rounded-sm"
              >
                RSVP Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
