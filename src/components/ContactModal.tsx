import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, CheckCircle2, Mail } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/portfolioData';
import {
  buildContactMailtoUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/motionMath';
import { ContactButton } from './ContactButton';

export interface ContactModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  initialService,
  onClose,
}: ContactModalProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    service: initialService || SERVICES[0].name,
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );
  const [submittedMailtoUrl, setSubmittedMailtoUrl] = useState<string | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setValues((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const mailtoUrl = buildContactMailtoUrl(CONTACT_INFO.email, values);
      setSubmittedData({ ...values });
      setSubmittedMailtoUrl(mailtoUrl);

      // Automatically open the visitor's default email app pre-filled
      const anchor = document.createElement('a');
      anchor.href = mailtoUrl;
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    }
  };

  const handleEditMessage = () => {
    setSubmittedData(null);
    setSubmittedMailtoUrl(null);
    setErrors({});
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[32px] sm:rounded-[40px] border border-[#27272A] bg-[#18181B] text-[#FAFAFA] p-6 sm:p-8 md:p-10 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2
                  id="contact-modal-title"
                  className="hero-heading font-black uppercase leading-none tracking-tight text-3xl sm:text-5xl"
                >
                  Fale comigo
                </h2>
                <p className="text-[#A1A1AA] font-light text-sm sm:text-base mt-2">
                  Conte sobre sua ideia, prazo e o que você precisa construir.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar janela de contato"
                className="w-11 h-11 rounded-full border border-[#27272A] bg-[#09090B]/60 flex items-center justify-center text-[#FAFAFA] hover:border-[#A855F7] hover:text-[#A855F7] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Direct email bar */}
            <div className="flex items-center justify-between gap-3 py-3 px-4 rounded-2xl border border-[#27272A] bg-[#09090B]/70 mb-6">
              <div className="min-w-0">
                <span className="block text-xs uppercase tracking-widest text-[#A1A1AA]">
                  E-mail direto
                </span>
                <span className="text-sm sm:text-base font-medium text-[#FAFAFA] truncate block">
                  {CONTACT_INFO.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#27272A] text-xs uppercase tracking-widest text-[#FAFAFA] hover:border-[#A855F7] hover:text-[#A855F7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#A855F7]" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar
                  </>
                )}
              </button>
            </div>

            {submittedData ? (
              <div className="py-8 flex flex-col items-center text-center gap-5">
                <CheckCircle2
                  className="w-14 h-14 text-[#A855F7]"
                  strokeWidth={1.5}
                />
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-bold uppercase tracking-wide text-[#FAFAFA]">
                    E-mail Pronto para Envio
                  </h3>
                  <p className="text-[#A1A1AA] font-light text-sm sm:text-base max-w-md">
                    Abrimos seu aplicativo de e-mail com a mensagem sobre{' '}
                    <span className="text-[#FAFAFA] font-medium">
                      {submittedData.service}
                    </span>{' '}
                    já preenchida para{' '}
                    <span className="text-[#FAFAFA] font-medium">
                      {CONTACT_INFO.email}
                    </span>
                    . Basta confirmar o envio por lá.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                  {submittedMailtoUrl && (
                    <a
                      href={submittedMailtoUrl}
                      data-testid="contact-mailto-link"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E4E4E7] text-[#09090B] font-semibold uppercase tracking-widest px-7 py-3 text-xs sm:text-sm hover:bg-[#FAFAFA] hover:shadow-[0_0_24px_rgba(168,85,247,0.35)] transition-all whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      Abrir E-mail
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleEditMessage}
                    className="rounded-full border border-[#27272A] px-6 py-3 text-xs sm:text-sm uppercase tracking-widest text-[#FAFAFA] hover:border-[#A855F7] transition-colors cursor-pointer"
                  >
                    Editar Mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs uppercase tracking-widest text-[#A1A1AA]"
                    >
                      Seu Nome
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues({ ...values, name: e.target.value });
                        if (errors.name)
                          setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Maria Silva"
                      className="w-full rounded-2xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm sm:text-base text-[#FAFAFA] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#A855F7]"
                    />
                    {errors.name && (
                      <span className="text-xs text-[#F87171]" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs uppercase tracking-widest text-[#A1A1AA]"
                    >
                      Seu E-mail
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email)
                          setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="maria@empresa.com.br"
                      className="w-full rounded-2xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm sm:text-base text-[#FAFAFA] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#A855F7]"
                    />
                    {errors.email && (
                      <span className="text-xs text-[#F87171]" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-service"
                    className="text-xs uppercase tracking-widest text-[#A1A1AA]"
                  >
                    Serviço Desejado
                  </label>
                  <select
                    id="contact-service"
                    value={values.service}
                    onChange={(e) =>
                      setValues({ ...values, service: e.target.value })
                    }
                    className="w-full rounded-2xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm sm:text-base text-[#FAFAFA] focus:outline-none focus:border-[#A855F7]"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.number} value={svc.name}>
                        {svc.number} — {svc.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs uppercase tracking-widest text-[#A1A1AA]"
                  >
                    Detalhes do Projeto
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues({ ...values, message: e.target.value });
                      if (errors.message)
                        setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Conte sobre sua ideia, prazo e objetivos do projeto..."
                    className="w-full rounded-2xl border border-[#27272A] bg-[#09090B] px-4 py-3 text-sm sm:text-base text-[#FAFAFA] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#A855F7] resize-none"
                  />
                  {errors.message && (
                    <span className="text-xs text-[#F87171]" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full px-6 py-3 text-xs sm:text-sm uppercase tracking-widest text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <ContactButton type="submit" label="Enviar Mensagem" />
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
