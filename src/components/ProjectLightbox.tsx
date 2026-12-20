import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';
import { ContactButton } from './ContactButton';

export interface ProjectLightboxProps {
  project: ProjectItem | null;
  initialImageIndex?: number;
  onClose: () => void;
  onInquireSimilar: (project: ProjectItem) => void;
}

export function ProjectLightbox({
  project,
  initialImageIndex = 0,
  onClose,
  onInquireSimilar,
}: ProjectLightboxProps) {
  const [activeIndex, setActiveIndex] = useState(initialImageIndex);

  const images = project
    ? project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : [
          { src: project.col2Image, label: 'Tela Principal' },
          { src: project.col1Images[0], label: 'Tela 01' },
          { src: project.col1Images[1], label: 'Tela 02' },
        ]
    : [];

  useEffect(() => {
    setActiveIndex(initialImageIndex);
  }, [project, initialImageIndex]);

  useEffect(() => {
    if (!project || images.length === 0) return;

    const totalImages = images.length;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % totalImages);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, images.length, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 md:p-10"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-project-title"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-[32px] sm:rounded-[44px] border border-[#27272A] bg-[#18181B] text-[#FAFAFA] p-5 sm:p-7 md:p-9 max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col gap-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A1A1AA]">
                  <span className="tabular-nums text-[#A855F7] font-medium">
                    {project.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                </div>
                <h2
                  id="lightbox-project-title"
                  className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#FAFAFA]"
                >
                  {project.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1AA] uppercase tracking-wider">
                  {project.role}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar prévia do projeto"
                className="w-11 h-11 rounded-full border border-[#27272A] bg-[#09090B]/60 flex items-center justify-center text-[#FAFAFA] hover:border-[#A855F7] hover:text-[#A855F7] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active High-Resolution Image Viewer */}
            <div className="relative w-full aspect-[16/10] max-h-[52vh] rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#09090B] border border-[#27272A]">
              <SafeImage
                key={images[activeIndex]?.src}
                src={images[activeIndex]?.src}
                alt={`${project.name} — ${images[activeIndex]?.label}`}
                className="w-full h-full object-contain block"
                fallbackLabel={`${project.name} — ${images[activeIndex]?.label}`}
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
                }
                aria-label="Imagem anterior do projeto"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#09090B]/75 border border-[#27272A] text-[#FAFAFA] flex items-center justify-center hover:border-[#A855F7] hover:text-[#A855F7] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % images.length)
                }
                aria-label="Próxima imagem do projeto"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#09090B]/75 border border-[#27272A] text-[#FAFAFA] flex items-center justify-center hover:border-[#A855F7] hover:text-[#A855F7] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnails + Description + CTA */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col gap-4 max-w-xl">
                <div className="flex items-center gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={img.label}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${img.label}`}
                      aria-pressed={activeIndex === idx}
                      className={`w-20 h-14 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                        activeIndex === idx
                          ? 'border-[#A855F7] opacity-100 scale-[1.03]'
                          : 'border-[#27272A] opacity-55 hover:opacity-85'
                      }`}
                    >
                      <SafeImage
                        src={img.src}
                        alt={`${project.name} thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover block"
                      />
                    </button>
                  ))}
                </div>

                <p className="text-sm sm:text-base font-light text-[#A1A1AA] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#09090B]/70 px-6 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#FAFAFA] hover:border-[#A855F7] hover:text-[#FAFAFA] transition-colors whitespace-nowrap"
                >
                  Visitar Site
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <ContactButton
                  label="Fale comigo"
                  onClick={() => onInquireSimilar(project)}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
