import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // Motion coordinates for the fluid track
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Set up incredibly buttery soft spring physics for the outer lagging circle
  const springConfig = { damping: 28, stiffness: 180, mass: 0.6 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    let active = false;
    let isTouch = false;

    // Detect if device is a touchscreen to avoid showing cursor on tap
    const handleTouchStart = () => {
      isTouch = true;
    };
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    const moveCursor = (e: MouseEvent) => {
      if (isTouch) return;
      if (!active) {
        active = true;
        setIsVisible(true);
      }
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    // Check if the cursor is hovering over an interactive target
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInteractive = 
        target.closest('a') !== null ||
        target.closest('button') !== null ||
        target.closest('[role="button"]') !== null ||
        target.closest('input') !== null ||
        target.closest('textarea') !== null ||
        target.closest('select') !== null ||
        target.closest('.cursor-pointer') !== null;

      setIsHovered(isInteractive);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    const handleMouseLeaveWindow = () => setIsVisible(false);
    const handleMouseEnterWindow = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer elegant trailing brand circle. Follows the cursor with physics lag, scales up over triggers with high z-index */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] border-2 border-brand-accent/60 hidden md:block"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovered ? 92 : 54,
          height: isHovered ? 92 : 54,
          backgroundColor: isHovered ? 'rgba(166, 142, 122, 0.12)' : 'rgba(166, 142, 122, 0.04)',
          borderColor: isClicked ? '#6b5b4e' : isHovered ? '#161412' : '#a68e7a',
          scale: isClicked ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
      />
    </>
  );
}
