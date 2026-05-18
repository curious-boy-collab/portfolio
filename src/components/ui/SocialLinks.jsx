import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FiGithub, FiMail } from 'react-icons/fi';
import { FaLinkedinIn } from 'react-icons/fa';

const socials = [
  {
    id: 'github',
    icon: FiGithub,
    label: 'GitHub',
    href: 'https://github.com/curious-boy-collab',
    color: '#00f5ff',
    tooltip: 'View GitHub',
  },
  {
    id: 'linkedin',
    icon: FaLinkedinIn,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nitin-jaiswal-a39034391/',
    color: '#0A66C2',
    tooltip: 'Connect on LinkedIn',
  },
  {
    id: 'email',
    icon: FiMail,
    label: 'Email',
    href: 'mailto:jaiswaln885@gmail.com',
    color: '#00ffae',
    tooltip: 'Send Email',
  },
];

export default function SocialLinks({ variant = 'row', size = 'md', showLabel = false, className = '' }) {
  const [activeTooltip, setActiveTooltip] = useState(null);

  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 22 : 18;
  const btnSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  return (
    <div className={`flex ${variant === 'col' ? 'flex-col' : 'flex-row'} items-center gap-3 ${className}`}>
      {socials.map((s) => (
        <div key={s.id} className="relative">
          <motion.a
            href={s.href}
            target={s.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            aria-label={s.label}
            onMouseEnter={() => setActiveTooltip(s.id)}
            onMouseLeave={() => setActiveTooltip(null)}
            whileHover={{ scale: 1.15, y: -2 }}
            whileTap={{ scale: 0.92 }}
            className={`flex items-center justify-center ${btnSize} rounded-xl glass border border-white/10 text-gray-400 transition-all duration-300 group relative overflow-hidden`}
            style={{
              '--glow-color': s.color,
            }}
          >
            {/* Hover glow fill */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 rounded-xl transition-all duration-300"
              style={{ background: s.color + '15' }}
            />
            <s.icon
              size={iconSize}
              className="relative z-10 transition-colors duration-300 group-hover:text-white"
              style={{ color: activeTooltip === s.id ? s.color : undefined }}
            />
            {/* Bottom glow line */}
            <div
              className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: s.color }}
            />
          </motion.a>

          {/* Tooltip */}
          <AnimatePresence>
            {activeTooltip === s.id && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-xs font-grotesk font-medium text-white pointer-events-none z-50"
                style={{
                  background: 'rgba(0,0,0,0.85)',
                  border: `1px solid ${s.color}40`,
                  boxShadow: `0 0 10px ${s.color}30`,
                }}
              >
                {s.tooltip}
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent"
                  style={{ borderTopColor: s.color + '40' }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {showLabel && (
            <span className="text-xs font-poppins text-gray-500 mt-1 text-center block">{s.label}</span>
          )}
        </div>
      ))}
    </div>
  );
}
