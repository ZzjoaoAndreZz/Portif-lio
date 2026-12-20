import { useEffect, useRef } from 'react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/portfolioData';
import {
  calculateMarqueeOffset,
  calculateMarqueeRowTransforms,
} from '../utils/motionMath';
import { SafeImage } from './SafeImage';

const ROW_1_ITEMS = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
const ROW_2_ITEMS = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updatePositions = () => {
      rafId = null;
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.offsetTop;
      const offset = calculateMarqueeOffset(
        window.scrollY,
        sectionTop,
        window.innerHeight
      );
      const { row1X, row2X } = calculateMarqueeRowTransforms(offset);

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${row1X}px)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${row2X}px)`;
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePositions);
      }
    };

    updatePositions();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="3D motion showcase gallery"
      data-testid="marquee-section"
      className="w-full bg-[#09090B] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3 items-center w-full">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          ref={row1Ref}
          data-testid="marquee-row-1"
          className="flex gap-3 w-max"
          style={{ willChange: 'transform', transform: 'translateX(-200px)' }}
        >
          {ROW_1_ITEMS.map((src, idx) => (
            <div
              key={`r1-${idx}`}
              className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#18181B] border border-[#27272A]"
            >
              <SafeImage
                src={src}
                alt={`3D motion showcase ${(idx % MARQUEE_ROW_1.length) + 1}`}
                loading="lazy"
                className="w-full h-full object-cover block"
                fallbackLabel={`3D Motion ${(idx % MARQUEE_ROW_1.length) + 1}`}
              />
            </div>
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          ref={row2Ref}
          data-testid="marquee-row-2"
          className="flex gap-3 w-max"
          style={{ willChange: 'transform', transform: 'translateX(200px)' }}
        >
          {ROW_2_ITEMS.map((src, idx) => (
            <div
              key={`r2-${idx}`}
              className="w-[420px] h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#18181B] border border-[#27272A]"
            >
              <SafeImage
                src={src}
                alt={`3D reel showcase ${(idx % MARQUEE_ROW_2.length) + 12}`}
                loading="lazy"
                className="w-full h-full object-cover block"
                fallbackLabel={`3D Reel ${(idx % MARQUEE_ROW_2.length) + 12}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
