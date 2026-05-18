import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import SocialLinks from '../ui/SocialLinks';
import GlowButton from '../ui/GlowButton';

const TYPING_STRINGS = [
  'Frontend Developer',
  'AI/ML Engineer',
  'Automation Builder',
  'React Developer',
];

function useTypingEffect(strings, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('');
  const [strIdx, setStrIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[strIdx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setStrIdx((s) => (s + 1) % strings.length);
    }
    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, strIdx, strings, speed, pause]);

  return display;
}

export default function Hero() {
  const typedText = useTypingEffect(TYPING_STRINGS);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 overflow-hidden">

      {/* ── Background gradient orbs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Primary purple orb — animated */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.28, 0.18], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-secondary blur-[140px]"
        />
        {/* Cyan orb */}
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.08, 0.18, 0.08], x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-neon blur-[120px]"
        />
        {/* Accent green orb */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.12, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute top-2/3 left-1/2 w-[300px] h-[300px] rounded-full bg-accent blur-[100px]"
        />

        {/* Animated grid */}
        <motion.div
          animate={{ opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,245,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,1) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* Radial vignette over grid */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, transparent 30%, #0a0a0a 80%)',
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 glass neon-border px-4 py-2 rounded-full mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
          <span className="text-xs font-poppins text-gray-300 tracking-wider">Open to opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-grotesk mb-6 leading-tight"
        >
          <span className="text-white">Hi, I'm </span>
          <span className="gradient-text">Nitin</span>
          <br />
          <span className="text-white">Jaiswal</span>
        </motion.h1>

        {/* Typing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 mb-6 h-12"
        >
          <span className="text-xl md:text-2xl font-grotesk text-gray-300">
            I'm a{' '}
            <span className="text-neon font-semibold" style={{ textShadow: '0 0 20px rgba(0,245,255,0.5)' }}>
              {typedText}
            </span>
            <span className="text-neon animate-pulse">|</span>
          </span>
        </motion.div>

        {/* Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 text-lg md:text-xl font-poppins max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Passionate Computer Science student building{' '}
          <span className="text-accent">AI-powered solutions</span>, modern web experiences, and{' '}
          <span className="text-secondary/80 brightness-150">workflow automations</span>.
        </motion.p>

        {/* CTA Buttons using GlowButton */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <GlowButton
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            variant="primary"
          >
            View Projects →
          </GlowButton>
          <GlowButton
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            variant="secondary"
          >
            Contact Me
          </GlowButton>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center"
        >
          <SocialLinks size="md" />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-600"
          >
            <FiArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>

      {/* Floating tech badges */}
      {[
        { label: 'Python', top: '20%', side: 'left' },
        { label: 'React', top: '38%', side: 'right' },
        { label: 'n8n', top: '55%', side: 'left' },
        { label: 'LLM', top: '72%', side: 'right' },
      ].map((b, i) => (
        <motion.div
          key={b.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 0.9, 0.4], y: [0, -12, 0], x: [0, i % 2 === 0 ? 4 : -4, 0] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.6 }}
          className="absolute hidden lg:block glass neon-border px-3 py-1.5 rounded-lg text-xs font-grotesk text-neon pointer-events-none"
          style={{ top: b.top, left: b.side === 'left' ? '5%' : undefined, right: b.side === 'right' ? '5%' : undefined }}
        >
          {b.label}
        </motion.div>
      ))}
    </section>
  );
}
