import { PRICING_INFO, SERVICES } from '../data/portfolioData';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';

export interface ServicesSectionProps {
  onContactClick: () => void;
}

export function ServicesSection({ onContactClick }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative w-full bg-[#18181B] text-[#FAFAFA] border-t border-[#27272A] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-36 md:pb-44"
      style={{
        backgroundImage:
          'linear-gradient(180deg, #18181B 0%, #121215 65%, #09090B 100%)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Serviços
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {SERVICES.map((service, index) => (
            <FadeIn
              key={service.number}
              delay={index * 0.08}
              y={30}
              className="w-full"
            >
              <div
                className={`group flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 border-t border-[#27272A] ${
                  index === SERVICES.length - 1 ? 'border-b' : ''
                }`}
              >
                <span
                  className="font-black leading-none text-[#27272A] group-hover:text-[#A855F7] transition-colors duration-300 tabular-nums shrink-0 w-auto sm:w-[180px] md:w-[220px]"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {service.number}
                </span>

                <div className="flex flex-col gap-2 sm:gap-3">
                  <h3
                    className="font-medium uppercase text-[#FAFAFA] tracking-wide leading-tight"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="font-light leading-relaxed max-w-2xl text-[#A1A1AA]"
                    style={{
                      fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Preço / Orçamento sob consulta */}
        <div
          id="preco"
          className="mt-16 sm:mt-20 md:mt-24 pt-6 flex flex-col items-center text-center gap-6 sm:gap-8"
        >
          <FadeIn delay={0} y={30}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 9vw, 120px)' }}
            >
              {PRICING_INFO.heading}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1} y={24}>
            <p
              className="font-light leading-relaxed max-w-2xl text-[#A1A1AA]"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.35rem)' }}
            >
              {PRICING_INFO.description}
            </p>
          </FadeIn>

          <FadeIn delay={0.2} y={20} className="mt-2">
            <ContactButton label="Fale comigo" onClick={onContactClick} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
