import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../../data/portfolioData';
import GlowButton from '../ui/GlowButton';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}
      >
        <div
          className="mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between"
          style={scrolled ? {
            background: 'rgba(5, 5, 5, 0.80)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '18px',
            margin: '0 16px',
            padding: '10px 20px',
            boxShadow: '0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
          } : {}}
        >
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNavClick('#hero'); }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 group"
            data-magnetic
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-grotesk text-bg"
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #7c3aed)',
                boxShadow: '0 0 15px rgba(0,245,255,0.3)',
              }}
            >
              NJ
            </div>
            <span className="font-grotesk font-semibold text-white hidden sm:block group-hover:text-neon transition-colors duration-300">
              Nitin<span className="text-neon">.</span>
            </span>
          </motion.a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`relative px-4 py-2 rounded-xl text-sm font-grotesk font-medium transition-all duration-300 cursor-pointer ${
                  activeSection === link.href.slice(1) ? 'text-neon' : 'text-gray-400 hover:text-white'
                }`}
              >
                {activeSection === link.href.slice(1) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: 'rgba(0,245,255,0.08)',
                      border: '1px solid rgba(0,245,255,0.25)',
                      boxShadow: '0 0 12px rgba(0,245,255,0.1)',
                    }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </div>

          {/* Hire Me CTA */}
          <div className="hidden md:block">
            <GlowButton
              href="mailto:jaiswaln885@gmail.com"
              variant="primary"
              className="!px-5 !py-2 !text-sm"
            >
              Hire Me ✦
            </GlowButton>
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-[5px] p-2"
            aria-label="Toggle menu"
          >
            <motion.span animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7 : 0 }} className="w-6 h-0.5 bg-white block" />
            <motion.span animate={{ opacity: mobileOpen ? 0 : 1 }} className="w-6 h-0.5 bg-white block" />
            <motion.span animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7 : 0 }} className="w-6 h-0.5 bg-white block" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-[998] md:hidden flex flex-col items-center justify-center gap-6"
            style={{
              background: 'rgba(5,5,5,0.95)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`text-2xl font-grotesk font-semibold transition-colors ${
                  activeSection === link.href.slice(1) ? 'text-neon' : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <GlowButton href="mailto:jaiswaln885@gmail.com" variant="primary">
                Hire Me ✦
              </GlowButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
