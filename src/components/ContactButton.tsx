import type { ButtonHTMLAttributes } from 'react';

export interface ContactButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export function ContactButton({
  label = 'Fale comigo',
  className = '',
  style,
  type = 'button',
  ...rest
}: ContactButtonProps) {
  return (
    <button
      type={type}
      className={`rounded-full bg-[#E4E4E7] text-[#09090B] border border-[#FAFAFA]/20 font-semibold uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 hover:bg-[#FAFAFA] hover:scale-[1.03] hover:shadow-[0_0_26px_rgba(168,85,247,0.35)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] ${className}`}
      style={style}
      {...rest}
    >
      {label}
    </button>
  );
}
