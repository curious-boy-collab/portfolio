import { useEffect, useRef, useState, useCallback } from 'react';

const TRAIL_COUNT = 8;

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRefs = useRef([]);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPosRef = useRef({ x: -100, y: -100 });
  const trailPositions = useRef(Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 })));
  const hoveredRef = useRef(false);
  const clickedRef = useRef(false);
  const magnetTargetRef = useRef(null);
  const rafRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect touch/mobile devices
    const checkMobile = () =>
      setIsMobile(window.matchMedia('(hover: none) and (pointer: coarse)').matches || window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const lerp = (a, b, t) => a + (b - a) * t;

  const animate = useCallback(() => {
    if (!dotRef.current || !ringRef.current) return;

    const { x, y } = posRef.current;

    // Dot snaps immediately
    dotRef.current.style.transform = `translate(${x - 4}px, ${y - 4}px)`;

    // Ring lags behind with lerp
    ringPosRef.current.x = lerp(ringPosRef.current.x, x, 0.12);
    ringPosRef.current.y = lerp(ringPosRef.current.y, y, 0.12);
    const rx = ringPosRef.current.x;
    const ry = ringPosRef.current.y;

    const scale = clickedRef.current ? 0.6 : hoveredRef.current ? 1.8 : 1;
    ringRef.current.style.transform = `translate(${rx - 20}px, ${ry - 20}px) scale(${scale})`;

    // Trail — each segment chases the one before it
    if (trailRefs.current.length) {
      let prevX = x, prevY = y;
      trailPositions.current.forEach((pos, i) => {
        const speed = 0.18 - i * 0.015;
        pos.x = lerp(pos.x, prevX, speed);
        pos.y = lerp(pos.y, prevY, speed);
        const el = trailRefs.current[i];
        if (el) {
          const opacity = (1 - i / TRAIL_COUNT) * 0.35;
          const size = 8 - i * 0.7;
          el.style.transform = `translate(${pos.x - size / 2}px, ${pos.y - size / 2}px)`;
          el.style.opacity = hoveredRef.current ? '0' : opacity;
          el.style.width = `${size}px`;
          el.style.height = `${size}px`;
        }
        prevX = pos.x;
        prevY = pos.y;
      });
    }

    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const onMouseMove = (e) => {
      let mx = e.clientX;
      let my = e.clientY;

      // Magnetic effect: pull cursor toward center of magnetic elements
      if (magnetTargetRef.current) {
        const rect = magnetTargetRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = Math.max(rect.width, rect.height) * 0.8;
        if (dist < maxDist) {
          const factor = 1 - dist / maxDist;
          mx = e.clientX - dx * factor * 0.3;
          my = e.clientY - dy * factor * 0.3;
        }
      }

      posRef.current = { x: mx, y: my };
    };

    const onMouseDown = () => { clickedRef.current = true; };
    const onMouseUp = () => { clickedRef.current = false; };

    const addInteractive = () => {
      const els = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, select, .cursor-pointer, [data-cursor-hover]'
      );
      els.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          hoveredRef.current = true;
          if (el.dataset.magnetic !== undefined || el.tagName === 'BUTTON' || el.tagName === 'A') {
            magnetTargetRef.current = el;
          }
        });
        el.addEventListener('mouseleave', () => {
          hoveredRef.current = false;
          magnetTargetRef.current = null;
        });
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Re-scan for interactive elements periodically (after React renders)
    addInteractive();
    const scanInterval = setInterval(addInteractive, 2000);

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      clearInterval(scanInterval);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile, animate]);

  if (isMobile) return null;

  return (
    <>
      {/* Trail particles */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className="fixed top-0 left-0 pointer-events-none z-[9995] rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(0,245,255,0.9), rgba(124,58,237,0.3))`,
            width: '8px',
            height: '8px',
            willChange: 'transform, opacity',
          }}
        />
      ))}

      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9997] rounded-full"
        style={{
          width: '40px',
          height: '40px',
          border: '1.5px solid rgba(0,245,255,0.7)',
          boxShadow: '0 0 12px rgba(0,245,255,0.4), inset 0 0 8px rgba(0,245,255,0.1)',
          transition: 'transform 0.08s cubic-bezier(0.23, 1, 0.32, 1)',
          willChange: 'transform',
        }}
      />

      {/* Center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        style={{
          width: '8px',
          height: '8px',
          background: 'radial-gradient(circle, #ffffff, #00f5ff)',
          boxShadow: '0 0 8px rgba(0,245,255,1), 0 0 16px rgba(0,245,255,0.6)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
