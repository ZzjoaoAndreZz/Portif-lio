import { SKILLS } from '../data/portfolioData';
import { FadeIn } from './FadeIn';

export function SkillsSection() {
  return (
    <section
      id="habilidades"
      aria-labelledby="skills-heading"
      className="relative w-full bg-[#09090B] text-[#FAFAFA] px-5 sm:px-8 md:px-10 pt-8 pb-24 sm:pb-28 md:pb-36"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={30}>
          <h2
            id="skills-heading"
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-14 sm:mb-18 md:mb-20"
            style={{ fontSize: 'clamp(2.6rem, 9vw, 116px)' }}
          >
            Habilidades
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
          {SKILLS.map((skill, index) => (
            <FadeIn
              key={skill}
              delay={Math.min(index * 0.04, 0.35)}
              y={20}
              className="w-full"
            >
              <div className="flex items-baseline gap-4 py-5 border-t border-[#27272A] transition-colors duration-200 hover:border-[#A855F7]/60">
                <span className="text-xs sm:text-sm font-medium text-[#A855F7] tabular-nums shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className="font-medium uppercase tracking-wide text-[#FAFAFA] leading-snug"
                  style={{ fontSize: 'clamp(0.95rem, 1.4vw, 1.2rem)' }}
                >
                  {skill}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
