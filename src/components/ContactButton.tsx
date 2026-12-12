import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export const HERO_DARK_PILL_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] text-white font-sans font-medium text-xs sm:text-[13px] px-6 py-3 shadow-[0_8px_22px_rgba(0,0,0,0.16)] hover:bg-[#27272A] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer whitespace-nowrap';

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  className = '',
  label = 'Book an edit',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${HERO_DARK_PILL_CLASS} ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="w-3.5 h-3.5" />
    </button>
  );
};
