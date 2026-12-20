import type { ButtonHTMLAttributes } from 'react';

export interface LiveProjectButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export function LiveProjectButton({
  label = 'Ver Projeto',
  className = '',
  type = 'button',
  ...rest
}: LiveProjectButtonProps) {
  return (
    <button
      type={type}
      className={`rounded-full border border-[#27272A] bg-[#09090B]/70 text-[#FAFAFA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 hover:border-[#A855F7] hover:bg-[#A855F7]/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181B] ${className}`}
      {...rest}
    >
      {label}
    </button>
  );
}
