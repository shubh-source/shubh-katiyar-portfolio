import { useEffect, useState, useCallback } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//_#@$%';

interface CipherTextProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
  replayOnHover?: boolean;
}

export function CipherText({
  text,
  className = '',
  delay = 0,
  speed = 28,
  replayOnHover = false,
}: CipherTextProps) {
  const [display, setDisplay] = useState(text);

  const runDecode = useCallback(() => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
      }
      iteration += 0.65;
    }, speed);

    return () => window.clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      cleanup = runDecode();
    }, delay);

    return () => {
      window.clearTimeout(timer);
      cleanup?.();
    };
  }, [delay, runDecode]);

  return (
    <span
      className={className}
      onMouseEnter={replayOnHover ? () => runDecode() : undefined}
    >
      {display}
    </span>
  );
}
