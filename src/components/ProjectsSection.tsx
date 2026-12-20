import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import {
  calculateCardTargetScale,
  calculateCardTopOffset,
} from '../utils/motionMath';
import { FadeIn } from './FadeIn';
import { SafeImage } from './SafeImage';

export interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem, imageIndex?: number) => void;
}

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  range: [number, number];
  onSelectProject: (project: ProjectItem, imageIndex?: number) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
  range,
  onSelectProject,
}: StickyProjectCardProps) {
  const targetScale = calculateCardTargetScale(index, totalCards);
  const scale = useTransform(progress, range, [1, targetScale]);
  const topOffset = calculateCardTopOffset(index);

  return (
    <div
      className="h-[85vh] min-h-[560px] flex items-start justify-center sticky top-24 md:top-32"
      data-testid={`project-card-wrapper-${project.number}`}
    >
      <motion.article
        style={{
          scale,
          top: `${topOffset}px`,
          transformOrigin: 'top center',
          backgroundImage:
            'linear-gradient(180deg, #1C1C21 0%, #18181B 100%)',
        }}
        className="relative w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border border-[#27272A] bg-[#18181B] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 shadow-2xl"
      >
        {/* Top Row: Number, Category, Name, Live Project Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2 sm:px-3">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8 min-w-0">
            <span
              className="font-black leading-none text-[#FAFAFA] tabular-nums shrink-0"
              style={{ fontSize: 'clamp(2.75rem, 8vw, 110px)' }}
            >
              {project.number}
            </span>

            <div className="flex flex-col min-w-0">
              <span className="text-[#A855F7] font-medium uppercase tracking-widest text-xs sm:text-sm">
                {project.category}
              </span>
              <h3
                className="text-[#FAFAFA] font-medium uppercase tracking-wide leading-tight truncate"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2.2rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          <div className="shrink-0 self-start sm:self-center">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir site do projeto ${project.name}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#09090B]/70 text-[#FAFAFA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 hover:border-[#A855F7] hover:bg-[#A855F7]/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181B]"
            >
              <span>Ver Projeto</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Bottom Row: 40% Left (2 stacked images) / 60% Right (1 tall image) */}
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4 w-full items-stretch">
          {/* Left Column (40%) */}
          <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onSelectProject(project, 1)}
              aria-label={`Ampliar tela 1 de ${project.name}`}
              className="w-full overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[40px] bg-[#09090B] border border-[#27272A] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <SafeImage
                src={project.col1Images[0]}
                alt={`${project.name} — tela 1`}
                loading="lazy"
                className="w-full h-full object-cover object-top block transition-transform duration-500 group-hover:scale-105"
                fallbackLabel={`${project.name} — View 01`}
              />
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(project, 2)}
              aria-label={`Ampliar tela 2 de ${project.name}`}
              className="w-full overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[40px] bg-[#09090B] border border-[#27272A] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              <SafeImage
                src={project.col1Images[1]}
                alt={`${project.name} — tela 2`}
                loading="lazy"
                className="w-full h-full object-cover object-top block transition-transform duration-500 group-hover:scale-105"
                fallbackLabel={`${project.name} — View 02`}
              />
            </button>
          </div>

          {/* Right Column (60%) */}
          <button
            type="button"
            onClick={() => onSelectProject(project, 0)}
            aria-label={`Ampliar tela principal de ${project.name}`}
            className="w-full md:w-[60%] h-[220px] sm:h-[300px] md:h-auto overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[40px] bg-[#09090B] border border-[#27272A] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            <SafeImage
              src={project.col2Image}
              alt={`${project.name} — tela principal`}
              loading="lazy"
              className="w-full h-full object-cover object-top block transition-transform duration-500 group-hover:scale-105"
              fallbackLabel={`${project.name} — Hero View`}
            />
          </button>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const stackContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-[#09090B] border-t border-[#27272A] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-7xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Projetos
          </h2>
        </FadeIn>

        <div
          ref={stackContainerRef}
          className="relative flex flex-col gap-12 sm:gap-16 pb-36 sm:pb-44"
        >
          {PROJECTS.map((project, index) => {
            const rangeStart = index / PROJECTS.length;
            return (
              <StickyProjectCard
                key={project.id}
                project={project}
                index={index}
                totalCards={PROJECTS.length}
                progress={scrollYProgress}
                range={[rangeStart, 1]}
                onSelectProject={onSelectProject}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
