import { useEffect, useRef } from 'react';
import { calculateEyeGazeOffset } from '../utils/motionMath';
import { SafeImage } from './SafeImage';

export interface EyeTrackingPortraitProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
}

/**
 * Exact source-image pixel geometry measured on the 2688x1512 portrait.
 * Inside an aspect-square box with `object-cover object-center`, the visible
 * crop spans x: [588..2100] (1512px) and y: [0..1512] (1512px), so an SVG with
 * viewBox="588 0 1512 1512" aligns 1:1 with the JPEG at every responsive size.
 */
const CROP_ORIGIN_X = 588;
const CROP_SIZE = 1512;

const LEFT_EYE = {
  cx: 1158,
  cy: 853,
  // Almond sclera opening strictly inside the upper/lower eyelids & eyelashes
  clipPath:
    'M 1046 868 C 1066 829, 1112 807, 1158 807 C 1200 807, 1228 830, 1241 875 C 1221 893, 1192 904, 1156 904 C 1112 904, 1068 893, 1046 868 Z',
  maxOffsetX: 30,
  maxOffsetY: 16,
} as const;

const RIGHT_EYE = {
  cx: 1525,
  cy: 853,
  clipPath:
    'M 1438 875 C 1453 830, 1482 807, 1526 807 C 1572 807, 1617 829, 1636 867 C 1615 893, 1571 904, 1526 904 C 1488 904, 1458 893, 1438 875 Z',
  maxOffsetX: 30,
  maxOffsetY: 16,
} as const;

const IRIS_FIBERS = Array.from({ length: 24 }, (_, idx) => {
  const angle = (idx / 24) * Math.PI * 2;
  const innerR = 26;
  const outerR = 45.5;
  return {
    key: idx,
    x1: Math.cos(angle) * innerR,
    y1: Math.sin(angle) * innerR,
    x2: Math.cos(angle) * outerR,
    y2: Math.sin(angle) * outerR,
    bright: idx % 3 === 0,
  };
});

export function EyeTrackingPortrait({
  src,
  alt,
  fallbackLabel = 'João André — Full Stack',
}: EyeTrackingPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftIrisRef = useRef<SVGGElement>(null);
  const rightIrisRef = useRef<SVGGElement>(null);
  const leftGlintRef = useRef<SVGGElement>(null);
  const rightGlintRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const target = { lx: 0, ly: 0, rx: 0, ry: 0 };
    const current = { lx: 0, ly: 0, rx: 0, ry: 0 };
    let rafId: number | null = null;

    const applyTransforms = () => {
      if (leftIrisRef.current) {
        leftIrisRef.current.setAttribute(
          'transform',
          `translate(${current.lx.toFixed(2)}, ${current.ly.toFixed(2)})`
        );
      }
      if (rightIrisRef.current) {
        rightIrisRef.current.setAttribute(
          'transform',
          `translate(${current.rx.toFixed(2)}, ${current.ry.toFixed(2)})`
        );
      }
      // Wet cornea catchlights shift subtly (~40% of iris travel) to preserve studio light realism
      if (leftGlintRef.current) {
        leftGlintRef.current.setAttribute(
          'transform',
          `translate(${(current.lx * 0.42).toFixed(2)}, ${(current.ly * 0.42).toFixed(2)})`
        );
      }
      if (rightGlintRef.current) {
        rightGlintRef.current.setAttribute(
          'transform',
          `translate(${(current.rx * 0.42).toFixed(2)}, ${(current.ry * 0.42).toFixed(2)})`
        );
      }
      if (containerRef.current) {
        const avgX = ((current.lx + current.rx) / 2).toFixed(1);
        const avgY = ((current.ly + current.ry) / 2).toFixed(1);
        containerRef.current.setAttribute('data-gaze-x', avgX);
        containerRef.current.setAttribute('data-gaze-y', avgY);
      }
    };

    const tick = () => {
      const ease = 0.22;
      current.lx += (target.lx - current.lx) * ease;
      current.ly += (target.ly - current.ly) * ease;
      current.rx += (target.rx - current.rx) * ease;
      current.ry += (target.ry - current.ry) * ease;

      applyTransforms();

      const stillMoving =
        Math.abs(target.lx - current.lx) > 0.05 ||
        Math.abs(target.ly - current.ly) > 0.05 ||
        Math.abs(target.rx - current.rx) > 0.05 ||
        Math.abs(target.ry - current.ry) > 0.05;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        current.lx = target.lx;
        current.ly = target.ly;
        current.rx = target.rx;
        current.ry = target.ry;
        applyTransforms();
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const scaleX = rect.width / CROP_SIZE;
      const scaleY = rect.height / CROP_SIZE;

      const leftEyeScreenX = rect.left + (LEFT_EYE.cx - CROP_ORIGIN_X) * scaleX;
      const leftEyeScreenY = rect.top + LEFT_EYE.cy * scaleY;
      const rightEyeScreenX = rect.left + (RIGHT_EYE.cx - CROP_ORIGIN_X) * scaleX;
      const rightEyeScreenY = rect.top + RIGHT_EYE.cy * scaleY;

      const sensitivity = Math.max(180, Math.min(rect.width * 0.65, 340));

      const leftOffset = calculateEyeGazeOffset(
        event.clientX,
        event.clientY,
        leftEyeScreenX,
        leftEyeScreenY,
        LEFT_EYE.maxOffsetX,
        LEFT_EYE.maxOffsetY,
        sensitivity
      );
      const rightOffset = calculateEyeGazeOffset(
        event.clientX,
        event.clientY,
        rightEyeScreenX,
        rightEyeScreenY,
        RIGHT_EYE.maxOffsetX,
        RIGHT_EYE.maxOffsetY,
        sensitivity
      );

      target.lx = leftOffset.x;
      target.ly = leftOffset.y;
      target.rx = rightOffset.x;
      target.ry = rightOffset.y;

      scheduleTick();
    };

    const handlePointerLeave = () => {
      target.lx = 0;
      target.ly = 0;
      target.rx = 0;
      target.ry = 0;
      scheduleTick();
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="eye-tracking-portrait"
      data-gaze-x="0.0"
      data-gaze-y="0.0"
      className="relative w-full aspect-square overflow-hidden"
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse 49% 50% at 50% 50%, black 84%, transparent 100%)',
        maskImage:
          'radial-gradient(ellipse 49% 50% at 50% 50%, black 84%, transparent 100%)',
      }}
    >
      <SafeImage
        src={src}
        alt={alt}
        className="w-full h-full block object-cover object-center select-none"
        draggable={false}
        fallbackLabel={fallbackLabel}
        fallbackClassName="aspect-square rounded-3xl"
      />

      {/* Pixel-aligned 3D eye overlay clipped strictly inside each eyelid opening */}
      <svg
        viewBox={`${CROP_ORIGIN_X} 0 ${CROP_SIZE} ${CROP_SIZE}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
      >
        <defs>
          <clipPath id="portrait-left-eye-clip">
            <path d={LEFT_EYE.clipPath} />
          </clipPath>
          <clipPath id="portrait-right-eye-clip">
            <path d={RIGHT_EYE.clipPath} />
          </clipPath>

          {/* Left eye shaded 3D sclera */}
          <radialGradient
            id="portrait-left-sclera"
            cx="52%"
            cy="56%"
            r="56%"
            fx="50%"
            fy="54%"
          >
            <stop offset="0%" stopColor="#EBE3DE" />
            <stop offset="58%" stopColor="#DDD2CB" />
            <stop offset="86%" stopColor="#B8A9A1" />
            <stop offset="100%" stopColor="#897973" />
          </radialGradient>

          {/* Right eye shaded 3D sclera (slightly warmer studio key light) */}
          <radialGradient
            id="portrait-right-sclera"
            cx="48%"
            cy="56%"
            r="56%"
            fx="50%"
            fy="54%"
          >
            <stop offset="0%" stopColor="#F0E7E1" />
            <stop offset="58%" stopColor="#E1D5CD" />
            <stop offset="86%" stopColor="#BEA99F" />
            <stop offset="100%" stopColor="#8E7971" />
          </radialGradient>

          {/* Rich 3D espresso-amber iris matching original studio lighting */}
          <radialGradient
            id="portrait-iris-base"
            cx="50%"
            cy="55%"
            r="52%"
            fx="50%"
            fy="66%"
          >
            <stop offset="0%" stopColor="#160803" />
            <stop offset="48%" stopColor="#321506" />
            <stop offset="68%" stopColor="#69320C" />
            <stop offset="84%" stopColor="#8A4714" />
            <stop offset="93%" stopColor="#321507" />
            <stop offset="100%" stopColor="#120703" />
          </radialGradient>

          {/* Warm lower-crescent studio bounce inside the iris */}
          <linearGradient id="portrait-iris-bounce" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#120703" stopOpacity="0.65" />
            <stop offset="48%" stopColor="#4A220A" stopOpacity="0.1" />
            <stop offset="82%" stopColor="#C47429" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#200C05" stopOpacity="0.72" />
          </linearGradient>

          {/* Upper eyelid cast shadow — stays fixed while iris passes naturally underneath */}
          <linearGradient id="portrait-upper-lid-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#130907" stopOpacity="0.78" />
            <stop offset="22%" stopColor="#1E100C" stopOpacity="0.38" />
            <stop offset="46%" stopColor="#2A1711" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#2A1711" stopOpacity="0" />
          </linearGradient>

          {/* Soft lower eyelid rim shading */}
          <linearGradient id="portrait-lower-lid-shadow" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#3D241C" stopOpacity="0.42" />
            <stop offset="18%" stopColor="#5C3A2E" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#5C3A2E" stopOpacity="0" />
          </linearGradient>

          {/* Soft warm caruncle blush near inner tear duct */}
          <radialGradient id="portrait-tear-duct" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B87664" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#B87664" stopOpacity="0" />
          </radialGradient>

          {/* Glossy studio catchlight glow */}
          <filter id="portrait-glint-blur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>

        {/* Viewer's Left Eye */}
        <g clipPath="url(#portrait-left-eye-clip)">
          <rect
            x="1038"
            y="800"
            width="212"
            height="112"
            fill="url(#portrait-left-sclera)"
          />
          {/* Subtle inner tear duct warmth */}
          <ellipse cx="1236" cy="873" rx="14" ry="11" fill="url(#portrait-tear-duct)" />

          {/* Moving Iris + Pupil */}
          <g ref={leftIrisRef}>
            <g transform={`translate(${LEFT_EYE.cx}, ${LEFT_EYE.cy})`}>
              <circle r="51.5" fill="#170A05" opacity="0.5" />
              <circle r="49.5" fill="url(#portrait-iris-base)" />
              <circle r="47.5" fill="url(#portrait-iris-bounce)" />

              {/* Radial iris texture fibers */}
              <g opacity="0.34">
                {IRIS_FIBERS.map((fiber) => (
                  <line
                    key={fiber.key}
                    x1={fiber.x1}
                    y1={fiber.y1}
                    x2={fiber.x2}
                    y2={fiber.y2}
                    stroke={fiber.bright ? '#D18238' : '#261006'}
                    strokeWidth={fiber.bright ? '1.5' : '1.2'}
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {/* Outer dark limbal ring */}
              <circle
                r="48"
                fill="none"
                stroke="#160904"
                strokeWidth="4.5"
                opacity="0.88"
              />

              {/* Deep black pupil */}
              <circle cy="-1" r="27" fill="#060404" />
              <circle
                cy="-1"
                r="28.5"
                fill="none"
                stroke="#1E0C05"
                strokeWidth="2.5"
                opacity="0.7"
              />
            </g>
          </g>

          {/* Wet Cornea Specular Catchlights (shift more gently than iris) */}
          <g ref={leftGlintRef}>
            <g transform={`translate(${LEFT_EYE.cx}, ${LEFT_EYE.cy})`}>
              <ellipse
                cx="22"
                cy="-16"
                rx="11"
                ry="8"
                transform="rotate(34 22 -16)"
                fill="#E8D2B5"
                opacity="0.55"
                filter="url(#portrait-glint-blur)"
              />
              <ellipse
                cx="20"
                cy="-18"
                rx="6.5"
                ry="4.8"
                transform="rotate(34 20 -18)"
                fill="#FFF8EE"
                opacity="0.95"
              />
              <ellipse
                cx="27"
                cy="-11"
                rx="4.2"
                ry="3.2"
                transform="rotate(34 27 -11)"
                fill="#FFF5E6"
                opacity="0.82"
              />
              <circle cx="-17" cy="20" r="3.2" fill="#F2DEC4" opacity="0.22" />
            </g>
          </g>

          {/* Static Eyelid Cast Shadows on top of moving iris */}
          <rect
            x="1038"
            y="803"
            width="212"
            height="58"
            fill="url(#portrait-upper-lid-shadow)"
          />
          <rect
            x="1038"
            y="865"
            width="212"
            height="45"
            fill="url(#portrait-lower-lid-shadow)"
          />
        </g>

        {/* Viewer's Right Eye */}
        <g clipPath="url(#portrait-right-eye-clip)">
          <rect
            x="1430"
            y="800"
            width="214"
            height="112"
            fill="url(#portrait-right-sclera)"
          />
          {/* Subtle inner tear duct warmth */}
          <ellipse cx="1444" cy="873" rx="14" ry="11" fill="url(#portrait-tear-duct)" />

          {/* Moving Iris + Pupil */}
          <g ref={rightIrisRef}>
            <g transform={`translate(${RIGHT_EYE.cx}, ${RIGHT_EYE.cy})`}>
              <circle r="51.5" fill="#170A05" opacity="0.5" />
              <circle r="49.5" fill="url(#portrait-iris-base)" />
              <circle r="47.5" fill="url(#portrait-iris-bounce)" />

              {/* Radial iris texture fibers */}
              <g opacity="0.34">
                {IRIS_FIBERS.map((fiber) => (
                  <line
                    key={fiber.key}
                    x1={fiber.x1}
                    y1={fiber.y1}
                    x2={fiber.x2}
                    y2={fiber.y2}
                    stroke={fiber.bright ? '#D18238' : '#261006'}
                    strokeWidth={fiber.bright ? '1.5' : '1.2'}
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {/* Outer dark limbal ring */}
              <circle
                r="48"
                fill="none"
                stroke="#160904"
                strokeWidth="4.5"
                opacity="0.88"
              />

              {/* Deep black pupil */}
              <circle cy="-1" r="27" fill="#060404" />
              <circle
                cy="-1"
                r="28.5"
                fill="none"
                stroke="#1E0C05"
                strokeWidth="2.5"
                opacity="0.7"
              />
            </g>
          </g>

          {/* Wet Cornea Specular Catchlights */}
          <g ref={rightGlintRef}>
            <g transform={`translate(${RIGHT_EYE.cx}, ${RIGHT_EYE.cy})`}>
              <ellipse
                cx="22"
                cy="-16"
                rx="11"
                ry="8"
                transform="rotate(34 22 -16)"
                fill="#E8D2B5"
                opacity="0.55"
                filter="url(#portrait-glint-blur)"
              />
              <ellipse
                cx="20"
                cy="-18"
                rx="6.5"
                ry="4.8"
                transform="rotate(34 20 -18)"
                fill="#FFF8EE"
                opacity="0.95"
              />
              <ellipse
                cx="27"
                cy="-11"
                rx="4.2"
                ry="3.2"
                transform="rotate(34 27 -11)"
                fill="#FFF5E6"
                opacity="0.82"
              />
              <circle cx="-17" cy="20" r="3.2" fill="#F2DEC4" opacity="0.22" />
            </g>
          </g>

          {/* Static Eyelid Cast Shadows on top of moving iris */}
          <rect
            x="1430"
            y="803"
            width="214"
            height="58"
            fill="url(#portrait-upper-lid-shadow)"
          />
          <rect
            x="1430"
            y="865"
            width="214"
            height="45"
            fill="url(#portrait-lower-lid-shadow)"
          />
        </g>
      </svg>
    </div>
  );
}
