import type { ReactNode, CSSProperties, ComponentType } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type HtmlTag = keyof HTMLElementTagNameMap;
type CachedMotionTag = ComponentType<HTMLMotionProps<'div'>>;

const motionComponentCache = new Map<HtmlTag, CachedMotionTag>();

function getMotionComponent(tag: HtmlTag): CachedMotionTag {
  let cached = motionComponentCache.get(tag);
  if (!cached) {
    cached = motion.create(tag) as unknown as CachedMotionTag;
    motionComponentCache.set(tag, cached);
  }
  return cached;
}

export interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  as?: HtmlTag;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  style,
  as = 'div',
}: FadeInProps) {
  const MotionTag = getMotionComponent(as);

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionTag>
  );
}
