import { HERO_PORTRAIT_URL, NAV_LINKS } from '../data/portfolioData';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactButton } from './ContactButton';
import { EyeTrackingPortrait } from './EyeTrackingPortrait';

export interface HeroSectionProps {
  onContactClick: () => void;
}

export function HeroSection({ onContactClick }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative h-screen min-h-[620px] w-full flex flex-col justify-between bg-[#09090B]"
      style={{
        overflowX: 'clip',
        backgroundImage:
          'radial-gradient(ellipse 70% 42% at 50% -6%, rgba(168, 85, 247, 0.11) 0%, rgba(24, 24, 27, 0.35) 45%, rgba(9, 9, 11, 0) 78%)',
      }}
    >
      {/* Top area: Navbar + Massive Gradient Heading */}
      <div className="relative z-20 flex flex-col w-full">
        <FadeIn as="header" delay={0} y={-20} className="relative z-30 w-full">
          <nav
            aria-label="Navegação principal"
            className="w-full flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#FAFAFA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#A855F7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </FadeIn>

        <div className="relative z-10 w-full overflow-hidden mt-6 sm:mt-4 md:-mt-4 px-2 sm:px-4 pointer-events-none">
          <FadeIn delay={0.15} y={40} className="w-full">
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[10.8vw] sm:text-[11.8vw] md:text-[12.8vw] lg:text-[13.6vw] select-none">
              OI, SOU O JOÃO
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic 3D Portrait with Eye Tracking */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 w-[300px] sm:w-[380px] md:w-[460px] lg:w-[540px] pointer-events-auto">
        <FadeIn delay={0.6} y={30} className="w-full">
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            wrapperClassName="w-full block"
            innerClassName="w-full"
          >
            <EyeTrackingPortrait
              src={HERO_PORTRAIT_URL}
              alt="Retrato 3D de João André, Desenvolvedor Full Stack"
              fallbackLabel="João André — Full Stack"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 gap-4">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#A1A1AA] font-light uppercase tracking-wide leading-snug max-w-[185px] sm:max-w-[260px] md:max-w-[330px]"
            style={{ fontSize: 'clamp(0.72rem, 1.3vw, 1.35rem)' }}
          >
            um desenvolvedor full stack movido por criar produtos digitais
            inteligentes, úteis e inesquecíveis
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="shrink-0">
          <ContactButton label="Fale comigo" onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
}
