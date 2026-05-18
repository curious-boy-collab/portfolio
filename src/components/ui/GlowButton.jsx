import { motion } from 'framer-motion';
import { forwardRef } from 'react';

/**
 * GlowButton — Reusable futuristic CTA button.
 * Props: variant ('primary' | 'secondary' | 'ghost'), color (hex), children, onClick, className, href, ...rest
 */
const GlowButton = forwardRef(function GlowButton(
  { children, variant = 'primary', color, className = '', href, onClick, disabled, ...rest },
  ref
) {
  const glowColor = color || (variant === 'primary' ? '#00f5ff' : variant === 'secondary' ? '#7c3aed' : '#00ffae');

  const base =
    'relative overflow-hidden inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-grotesk font-semibold text-sm transition-all duration-300 focus:outline-none focus-visible:ring-2';

  const styles = {
    primary: {
      background: glowColor,
      color: '#0a0a0a',
      boxShadow: `0 0 20px ${glowColor}60`,
    },
    secondary: {
      background: 'transparent',
      color: glowColor,
      border: `1px solid ${glowColor}50`,
    },
    ghost: {
      background: glowColor + '12',
      color: glowColor,
      border: `1px solid ${glowColor}30`,
    },
  };

  const hoverShadow = {
    primary: `0 0 40px ${glowColor}80, 0 0 70px ${glowColor}30`,
    secondary: `0 0 20px ${glowColor}30`,
    ghost: `0 0 15px ${glowColor}25`,
  };

  const Tag = href ? 'a' : 'button';
  const tagProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : { onClick, disabled };

  return (
    <motion.div
      whileHover={{
        scale: disabled ? 1 : 1.04,
        y: disabled ? 0 : -2,
        boxShadow: disabled ? undefined : hoverShadow[variant],
      }}
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      style={{ display: 'inline-block', borderRadius: '12px' }}
      data-magnetic
    >
      <Tag
        ref={ref}
        className={`${base} ${className}`}
        style={{ ...styles[variant], cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.6 : 1 }}
        {...tagProps}
        {...rest}
      >
        {/* Shimmer sweep */}
        <motion.div
          initial={{ x: '-100%', opacity: 0 }}
          whileHover={{ x: '200%', opacity: 0.2 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-white skew-x-12 pointer-events-none"
        />
        <span className="relative z-10">{children}</span>
      </Tag>
    </motion.div>
  );
});

export default GlowButton;
