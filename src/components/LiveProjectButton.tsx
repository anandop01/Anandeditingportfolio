import React from 'react';
import { Play } from 'lucide-react';

interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  onClick,
  className = '',
  label = 'Watch Breakdown',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-2 rounded-full bg-white text-[#111111] border border-black/[0.1] font-sans font-medium text-xs sm:text-[13px] px-5 py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:border-black/25 hover:bg-[#F9F9F7] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${className}`}
    >
      <span className="w-4 h-4 rounded-full bg-[#111111] text-white inline-flex items-center justify-center shrink-0">
        <Play className="w-2 h-2 fill-current ml-0.5" />
      </span>
      <span>{label}</span>
    </button>
  );
};
