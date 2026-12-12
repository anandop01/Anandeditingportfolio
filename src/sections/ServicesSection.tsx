import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface ServiceItem {
  number: string;
  name: string;
  deliverable: string;
  description: string;
  tags: string[];
  badgeClass: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Short-Form Reels & Shorts',
    deliverable: '9:16 Vertical Cuts',
    description:
      'High-retention edits engineered for Instagram Reels, TikTok, and YouTube Shorts with punchy hooks, kinetic captions, and crisp sound design.',
    tags: ['Pattern Interrupts', 'Kinetic Captions', 'SFX Layering'],
    badgeClass: 'bg-[#C6F928] text-[#111111]',
  },
  {
    number: '02',
    name: 'Business & Documentary Edits',
    deliverable: 'Story-Driven Pacing',
    description:
      'Editorial breakdowns, founder stories, and narrative YouTube videos structured with visual callouts, B-roll rhythm, and sustained watch time.',
    tags: ['Narrative Arc', 'Archival B-Roll', 'Custom Callouts'],
    badgeClass: 'bg-[#EDE9FE] text-[#6D28D9]',
  },
  {
    number: '03',
    name: 'SaaS & Product Motion',
    deliverable: 'UI & Brand Animation',
    description:
      'Clean screen-UI motion graphics, launch teasers, and explainer reels that turn complex software workflows into clear, memorable visuals.',
    tags: ['After Effects', 'UI Mockups', 'Launch Trailers'],
    badgeClass: 'bg-[#FFEDD5] text-[#EA580C]',
  },
  {
    number: '04',
    name: 'Commercials & Color Grade',
    deliverable: 'Ad-Ready Master',
    description:
      'Campaign edits, spec ads, and look development with balanced dialogue mixing, custom LUTs, and multi-ratio exports ready for paid media.',
    tags: ['Color Grading', 'Audio Mastering', 'Multi-Aspect Export'],
    badgeClass: 'bg-[#E0F2FE] text-[#0284C7]',
  },
];

interface ServicesSectionProps {
  onOpenContact?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenContact,
}) => {
  return (
    <section
      id="services"
      aria-label="Video Editing Services"
      className="relative w-full bg-[#FFFFFF] text-[#111111] border-t border-black/[0.06] overflow-hidden px-5 sm:px-10 md:px-14 py-20 sm:py-24 md:py-28"
    >
      {/* Far-left vertical editorial label */}
      <div
        aria-hidden="true"
        className="hidden md:flex flex-col items-center gap-4 absolute left-6 top-1/2 -translate-y-1/2 z-10 select-none"
      >
        <span
          className="font-sans text-[10px] uppercase tracking-[0.65em] text-[#71717A]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          CAPABILITIES
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
      </div>

      <div className="relative z-10 max-w-[1160px] mx-auto">
        {/* Section header matching Page 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/[0.08]"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F4] border border-black/[0.07] px-3.5 py-1 mb-4">
              <Sparkles className="w-3 h-3 text-[#111111]" />
              <span className="font-sans text-[11px] font-medium text-[#52525B]">
                04 // Services
              </span>
            </div>
            <h2
              className="font-heading font-bold uppercase tracking-[-0.025em] leading-[1.04] text-[#111111]"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)' }}
            >
              Editing <span className="font-semibold text-[#6B7280]">services.</span>
            </h2>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#6B7280] max-w-[360px] leading-relaxed">
            Built for creators, agencies, and brands looking for edits that hold
            attention and drive measurable results.
          </p>
        </motion.div>

        {/* Service rows */}
        <div className="divide-y divide-black/[0.08]">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-5 md:gap-8 hover:bg-[#F7F7F4]/60 -mx-4 px-4 rounded-2xl transition-colors"
            >
              <div className="md:col-span-2 flex items-center gap-3">
                <span
                  className={`font-heading font-bold text-xs px-3 py-1 rounded-full ${service.badgeClass}`}
                >
                  {service.number}
                </span>
              </div>

              <div className="md:col-span-4">
                <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#71717A] block mb-1">
                  {service.deliverable}
                </span>
                <h3 className="font-heading font-bold uppercase tracking-tight text-lg sm:text-xl text-[#111111]">
                  {service.name}
                </h3>
              </div>

              <div className="md:col-span-6 flex flex-col gap-3">
                <p className="font-sans text-xs sm:text-sm text-[#52525B] leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-sans text-[11px] font-medium text-[#111111] border border-black/[0.08] bg-[#F7F7F4] rounded-full px-3 py-0.5 group-hover:bg-white transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Subtle client inquiry strip */}
        {onOpenContact && (
          <div className="mt-10 pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-sans text-xs sm:text-sm text-[#6B7280]">
              Need a recurring monthly editing retainer or custom campaign package?
            </p>
            <button
              type="button"
              onClick={onOpenContact}
              className="group inline-flex items-center gap-2 rounded-full bg-[#111111] text-white font-sans text-xs font-medium px-5 py-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.12)] hover:bg-[#27272A] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Discuss your project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
