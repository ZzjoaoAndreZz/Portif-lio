import { useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { calculateCharacterRange } from '../utils/motionMath';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        {char}
      </motion.span>
    </span>
  );
}

export interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let runningCharIndex = 0;

  return (
    <p
      ref={containerRef}
      className={className}
      style={style}
      aria-label={text}
    >
      {words.map((word, wordIdx) => {
        const wordStartIndex = runningCharIndex;
        runningCharIndex += word.length + (wordIdx < words.length - 1 ? 1 : 0);

        return (
          <span key={`w-${wordIdx}`} className="inline-block whitespace-nowrap">
            {word.split('').map((char, charIdx) => {
              const globalIndex = wordStartIndex + charIdx;
              const range = calculateCharacterRange(globalIndex, totalChars);
              return (
                <AnimatedChar
                  key={`c-${globalIndex}`}
                  char={char}
                  progress={scrollYProgress}
                  range={range}
                />
              );
            })}
            {wordIdx < words.length - 1 && (
              <span className="inline-block" aria-hidden="true">
                &nbsp;
              </span>
            )}
          </span>
        );
      })}
    </p>
  );
}
