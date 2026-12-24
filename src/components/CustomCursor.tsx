import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  const spotX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.9 });
  const spotY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.9 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;
    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [data-cursor="hover"]');
      setHovering(Boolean(interactive));
    };

    const handleDown = () => setClicking(true);
    const handleUp = () => setClicking(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Volumetric obsidian flashlight spotlight */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-10 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: spotX,
          y: spotY,
          background:
            'radial-gradient(circle, rgba(255,46,76,0.09) 0%, rgba(110,231,247,0.03) 34%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Reticle outer ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f2f0ec]/45"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovering ? 52 : clicking ? 22 : 34,
          height: hovering ? 52 : clicking ? 22 : 34,
          borderColor: hovering ? 'rgba(255, 46, 76, 0.95)' : 'rgba(242, 240, 236, 0.35)',
          scale: clicking ? 0.9 : 1,
        }}
        transition={{ duration: 0.18 }}
        aria-hidden="true"
      />

      {/* Precision center dot */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff2e4c]"
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: hovering ? 1.5 : clicking ? 0.6 : 1,
        }}
        transition={{ duration: 0.12 }}
        aria-hidden="true"
      />
    </>
  );
}
