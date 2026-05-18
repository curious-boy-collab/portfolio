import { motion } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';
import SocialLinks from '../ui/SocialLinks';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 border-t border-white/[0.06] overflow-hidden">
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-secondary/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-16 bg-neon/5 blur-[60px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding */}
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold font-grotesk text-bg"
            style={{ background: 'linear-gradient(135deg, #00f5ff, #7c3aed)' }}
          >
            NJ
          </div>
          <div>
            <p className="font-grotesk font-semibold text-white text-sm">Nitin Jaiswal</p>
            <p className="text-gray-500 text-xs font-poppins">AI/ML Engineer</p>
          </div>
        </div>

        {/* Copyright */}
        <p className="text-gray-600 text-sm font-poppins text-center">
          © {year} Nitin Jaiswal. Crafted with{' '}
          <span className="text-neon">❤</span> and AI.
        </p>

        {/* Social links + scroll to top */}
        <div className="flex items-center gap-3">
          <SocialLinks size="sm" />
          <motion.button
            id="scroll-to-top-btn"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, boxShadow: '0 0 15px rgba(0,245,255,0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-lg glass neon-border flex items-center justify-center text-neon ml-1"
          >
            <FiArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
