import { useState, useEffect } from 'react';
import { animated, useTransition } from '@react-spring/web';
import { personal } from '../data';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skill' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = navItems.map((n) => document.getElementById(n.id));
      sections.forEach((section) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section.id);
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  // Critically damped spring transition for the mobile sheet (interruptible)
  const drawerTransition = useTransition(menuOpen, {
    from: { opacity: 0, transform: 'translateY(-8px) scale(0.98)' },
    enter: { opacity: 1, transform: 'translateY(0px) scale(1)' },
    leave: { opacity: 0, transform: 'translateY(-8px) scale(0.98)' },
    config: { tension: 340, friction: 32 },
  });

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-950/75 backdrop-blur-xl backdrop-saturate-[180%] shadow-[0_12px_32px_rgba(0,0,0,0.45)] py-3.5'
          : 'py-6'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16 flex items-center justify-between">
        {/* Brand Mark */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-3 group text-left"
        >
          <div className="w-8 h-8 border border-white/30 flex items-center justify-center font-mono text-sm font-bold text-white group-hover:border-primary-400 transition-colors">
            K
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-white group-hover:text-primary-300 transition-colors">
            Karthikeyan N<span className="text-primary-400">.</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-wider">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className={`group relative py-1 transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <span className="tracking-widest">{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-primary-400" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Actions: Resume only */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={personal.resume}
            target="_blank"
            rel="noreferrer"
            download="Karthikeyan-N-Resume.pdf"
            className="px-4 py-1.5 border border-white/20 hover:border-primary-400 font-mono text-xs uppercase tracking-wider text-white hover:text-primary-300 transition-colors"
          >
            CV (PDF) ↗
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden font-mono text-xs uppercase tracking-widest px-3 py-1.5 border border-white/20 text-white"
        >
          {menuOpen ? 'CLOSE ✕' : 'MENU //'}
        </button>
      </nav>

      {/* Soft scroll-edge gradient instead of hard divider */}
      {scrolled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 -bottom-4 h-4 bg-gradient-to-b from-dark-950/60 to-transparent"
        />
      )}

      {/* Mobile Drawer (Spring-animated & interruptible) */}
      {drawerTransition(
        (style, item) =>
          item && (
            <animated.div
              style={style}
              className="md:hidden origin-top bg-dark-950/90 backdrop-blur-2xl backdrop-saturate-[180%] border-t border-white/15 border-b border-white/10 px-6 py-8 shadow-2xl"
            >
              <ul className="space-y-4 font-mono text-sm uppercase tracking-wider">
                {navItems.map((navItem) => (
                  <li key={navItem.id}>
                    <button
                      onClick={() => scrollTo(navItem.id)}
                      className="w-full text-left py-2 flex items-center justify-between text-neutral-300 hover:text-white border-b border-white/5 transition-colors"
                    >
                      <span className="tracking-widest">{navItem.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-white/10">
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noreferrer"
                  download="Karthikeyan-N-Resume.pdf"
                  className="block w-full text-center py-3 bg-white text-dark-950 font-mono text-xs font-bold uppercase tracking-wider"
                >
                  Download CV ↗
                </a>
              </div>
            </animated.div>
          )
      )}
    </header>
  );
}
