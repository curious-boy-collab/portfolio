import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[9997] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #00f5ff, #7c3aed, #00ffae)',
        boxShadow: '0 0 10px rgba(0,245,255,0.6)',
      }}
    />
  );
}
