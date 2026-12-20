import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';

export interface ContactSectionProps {
  onContactClick: () => void;
}

export function ContactSection({ onContactClick }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contato"
      aria-labelledby="contact-section-heading"
      className="relative z-10 w-full bg-[#09090B] text-[#FAFAFA] border-t border-[#27272A] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-14 sm:gap-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <FadeIn delay={0} y={30}>
            <h2
              id="contact-section-heading"
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 11vw, 140px)' }}
            >
              Contato
            </h2>
          </FadeIn>

          <FadeIn delay={0.15} y={20} className="shrink-0">
            <ContactButton label="Fale comigo" onClick={onContactClick} />
          </FadeIn>
        </div>

        <FadeIn delay={0.2} y={20}>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 pt-10 border-t border-[#27272A]">
            {/* E-mail */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-[#A1A1AA]">
                E-mail
              </span>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-base sm:text-lg font-medium text-[#FAFAFA] hover:text-[#A855F7] transition-colors whitespace-nowrap"
                >
                  {CONTACT_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar e-mail"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#A1A1AA] hover:text-[#A855F7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A855F7]" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-[#A1A1AA]">
                LinkedIn
              </span>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-base sm:text-lg font-medium text-[#FAFAFA] hover:text-[#A855F7] transition-colors whitespace-nowrap"
              >
                <span>{CONTACT_INFO.linkedinLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* Localização */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-[#A1A1AA]">
                Localização
              </span>
              <p className="text-base sm:text-lg font-medium text-[#FAFAFA] whitespace-nowrap">
                {CONTACT_INFO.location}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
