import { ABOUT_DECOR_IMAGES, ABOUT_PARAGRAPH } from '../data/portfolioData';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { SafeImage } from './SafeImage';

export interface AboutSectionProps {
  onContactClick: () => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#09090B] px-5 sm:px-8 md:px-10 py-20 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Top-Left Decorative 3D Moon */}
      <div className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none select-none z-0">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <SafeImage
            src={ABOUT_DECOR_IMAGES.moon.url}
            alt={ABOUT_DECOR_IMAGES.moon.alt}
            className="w-full h-auto block object-contain"
            loading="lazy"
            fallbackClassName="aspect-square rounded-2xl opacity-40"
          />
        </FadeIn>
      </div>

      {/* Bottom-Left Decorative 3D Object */}
      <div className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] pointer-events-none select-none z-0">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <SafeImage
            src={ABOUT_DECOR_IMAGES.objectLeft.url}
            alt={ABOUT_DECOR_IMAGES.objectLeft.alt}
            className="w-full h-auto block object-contain"
            loading="lazy"
            fallbackClassName="aspect-square rounded-2xl opacity-40"
          />
        </FadeIn>
      </div>

      {/* Top-Right Decorative 3D Lego */}
      <div className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none select-none z-0">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <SafeImage
            src={ABOUT_DECOR_IMAGES.lego.url}
            alt={ABOUT_DECOR_IMAGES.lego.alt}
            className="w-full h-auto block object-contain"
            loading="lazy"
            fallbackClassName="aspect-square rounded-2xl opacity-40"
          />
        </FadeIn>
      </div>

      {/* Bottom-Right Decorative 3D Group */}
      <div className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] pointer-events-none select-none z-0">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <SafeImage
            src={ABOUT_DECOR_IMAGES.groupRight.url}
            alt={ABOUT_DECOR_IMAGES.groupRight.alt}
            className="w-full h-auto block object-contain"
            loading="lazy"
            fallbackClassName="aspect-square rounded-2xl opacity-40"
          />
        </FadeIn>
      </div>

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24 max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              Sobre mim
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_PARAGRAPH}
            className="text-[#FAFAFA] font-medium text-center leading-relaxed max-w-[680px]"
            style={{ fontSize: 'clamp(1rem, 1.9vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.2} y={20}>
          <ContactButton label="Fale comigo" onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
}
