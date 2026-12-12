import React from 'react';
import { motion } from 'framer-motion';
import { Film, Layers, Sliders, Sparkles, Volume2 } from 'lucide-react';
import { ContactButton } from '../components/ContactButton';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const STATS = [
  { value: '60+', label: 'Client Edits Delivered' },
  { value: '48H', label: 'Typical First Cut' },
  { value: '9:16 & 16:9', label: 'Short & Long Form' },
];

const WORKFLOW_STACK = [
  {
    icon: Film,
    badgeClass: 'bg-[#C6F928] text-[#111111]',
    title: 'Story & Pacing',
    detail: 'Hook-first structuring, pattern interrupts, and rhythmic cuts built to hold retention.',
  },
  {
    icon: Sparkles,
    badgeClass: 'bg-[#EDE9FE] text-[#6D28D9]',
    title: 'Motion & Keyframing',
    detail: 'Custom After Effects callouts, kinetic typography, and seamless UI/brand animations.',
  },
  {
    icon: Volume2,
    badgeClass: 'bg-[#FFEDD5] text-[#EA580C]',
    title: 'Sound Design & Mix',
    detail: 'Layered risers, whooshes, foley, and crisp vocal EQ that give edits tactile weight.',
  },
  {
    icon: Sliders,
    badgeClass: 'bg-[#E0F2FE] text-[#0284C7]',
    title: 'Color & Look Dev',
    detail: 'Consistent filmic grading and clean exposure matching across every scene.',
  },
];

const TOOLS = ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Audition'];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="about"
      aria-label="About Anand"
      className="relative w-full bg-[#F7F7F4] text-[#111111] border-t border-black/[0.06] overflow-hidden px-5 sm:px-10 md:px-14 py-20 sm:py-24 md:py-28"
    >
      {/* Far-left vertical micro-label */}
      <div
        aria-hidden="true"
        className="hidden md:flex flex-col items-center gap-4 absolute left-6 top-1/2 -translate-y-1/2 z-10 select-none"
      >
        <span
          className="font-sans text-[10px] uppercase tracking-[0.65em] text-[#71717A]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          THE EDITOR
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
      </div>

      <div className="relative z-10 max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left column: Editorial statement + bio + metrics */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.07] px-3.5 py-1 shadow-sm self-start">
            <Sparkles className="w-3 h-3 text-[#111111]" />
            <span className="font-sans text-[11px] font-medium text-[#52525B]">
              03 // About Anand
            </span>
          </div>

          <h2
            className="font-heading font-bold uppercase tracking-[-0.025em] leading-[1.04] text-[#111111]"
            style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)' }}
          >
            Crafting edits
            <br />
            <span className="font-semibold text-[#6B7280]">
              built for retention.
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base leading-[1.75] text-[#52525B] max-w-[540px]">
            I&apos;m Anand — a video editor and visual storyteller focused on pacing,
            motion design, and sound. Whether it&apos;s a high-tempo business
            breakdown, a SaaS product reel, or a documentary-style brand cut, every
            frame is built to hook attention in the first two seconds and convert
            viewers into loyal clients.
          </p>

          {/* 3-stat architectural strip */}
          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-black/[0.08]">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading font-bold text-xl sm:text-2xl text-[#111111] leading-none">
                  {stat.value}
                </p>
                <p className="font-sans text-[11px] sm:text-xs text-[#6B7280] mt-1.5 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <ContactButton onClick={onOpenContact} label="Book an edit" />
          </div>
        </motion.div>

        {/* Right column: Elevated white studio workflow card matching Page 1 cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 rounded-[28px] border border-black/[0.07] bg-white p-6 sm:p-8 shadow-[0_22px_54px_rgba(0,0,0,0.06)] relative overflow-hidden"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-black/[0.07]">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#111111] text-white inline-flex items-center justify-center">
                  <Layers className="w-3.5 h-3.5" />
                </span>
                <span className="font-heading font-bold uppercase tracking-tight text-sm sm:text-base text-[#111111]">
                  Post-Production Pipeline
                </span>
              </div>
              <span className="font-sans font-medium tabular-nums text-[11px] uppercase tracking-widest text-[#71717A] bg-[#F4F4F5] px-2.5 py-1 rounded-full">
                24 / 60 FPS
              </span>
            </div>

            <div className="flex flex-col gap-3.5">
              {WORKFLOW_STACK.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-black/[0.06] bg-[#F7F7F4]/70 p-4 hover:bg-white hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition-all"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl ${item.badgeClass} flex items-center justify-center shrink-0 shadow-sm`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold uppercase tracking-tight text-sm sm:text-base text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-[13px] text-[#6B7280] leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-black/[0.07] flex flex-wrap items-center gap-2">
              <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#71717A] mr-1">
                Toolkit:
              </span>
              {TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="font-sans text-[11px] font-medium text-[#111111] bg-[#F4F4F5] border border-black/[0.06] rounded-full px-3 py-1"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
