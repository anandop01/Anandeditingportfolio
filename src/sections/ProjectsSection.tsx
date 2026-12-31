import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Sparkles } from 'lucide-react';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { ContactButton } from '../components/ContactButton';

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  duration: string;
  youtubeId: string;
  posterSrc: string;
  summary: string;
  techniques: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Nike — $1B Tariff',
    category: 'Business Breakdown',
    duration: '00:49',
    youtubeId: 'ivZCXG8HVAU',
    posterSrc: 'https://i.ytimg.com/vi/ivZCXG8HVAU/oar2.jpg',
    summary:
      'High-retention vertical business explainer combining archival headlines, dynamic paper cutouts, animated charts, and crisp sound cues to turn financial news into a scroll-stopping story.',
    techniques: ['Hook Architecture', 'Chart Motion', 'SFX Layering', '9:16 Master'],
  },
  {
    number: '02',
    name: 'SaaS Ad',
    category: 'Kinetic Motion',
    duration: '00:53',
    youtubeId: '34VZ64tPaMs',
    posterSrc: 'https://i.ytimg.com/vi/34VZ64tPaMs/oar2.jpg',
    summary:
      'Minimalist monochrome visual storytelling built on clean grid typography, rapid match-cuts, and rhythmic bass hits to keep viewers locked through complex product metrics.',
    techniques: ['Kinetic Type', 'Match Cuts', 'Grid Visuals', 'Audio Mix'],
  },
  {
    number: '03',
    name: '3rd UK Payment V2',
    category: 'Talking Head & Motion',
    duration: '00:43',
    youtubeId: '0WN9Y9muba4',
    posterSrc: 'https://i.ytimg.com/vi/0WN9Y9muba4/oar2.jpg',
    summary:
      'High-retention vertical creator edit combining clean studio grading, bold kinetic typography captions, and tight pacing built to keep viewer attention from the opening frame.',
    techniques: ['Kinetic Captions', 'Pacing & Cuts', 'Studio Grade', '9:16 Master'],
  },
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenContact?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onOpenContact,
}) => {
  return (
    <section
      id="projects"
      aria-label="Edit Breakdowns and Client Inquiry"
      className="relative w-full bg-[#F7F7F4] text-[#111111] border-t border-black/[0.06] overflow-hidden px-5 sm:px-10 md:px-14 pt-20 sm:pt-24 md:pt-28 pb-12"
    >
      {/* Far-left vertical micro-label */}
      <div
        aria-hidden="true"
        className="hidden md:flex flex-col items-center gap-4 absolute left-6 top-[28%] z-10 select-none"
      >
        <span
          className="font-sans text-[10px] uppercase tracking-[0.65em] text-[#71717A]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          BREAKDOWNS
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
      </div>

      <div className="relative z-10 max-w-[1160px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-black/[0.08]"
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.07] px-3.5 py-1 shadow-sm mb-4">
              <Sparkles className="w-3 h-3 text-[#111111]" />
              <span className="font-sans text-[11px] font-medium text-[#52525B]">
                05 // Featured Breakdowns
              </span>
            </div>
            <h2
              className="font-heading font-bold uppercase tracking-[-0.025em] leading-[1.04] text-[#111111]"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)' }}
            >
              Inside <span className="font-semibold text-[#6B7280]">the timeline.</span>
            </h2>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#6B7280] max-w-[360px] leading-relaxed">
            A closer look at how pacing, motion graphics, and sound design come
            together across client edits.
          </p>
        </motion.div>

        {/* 3 Breakdown Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-[26px] border border-black/[0.07] bg-white p-5 flex flex-col justify-between gap-5 shadow-[0_16px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_22px_54px_rgba(0,0,0,0.09)] hover:border-black/15 transition-all"
            >
              <div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#141416] mb-5 border border-black/[0.06]">
                  <img
                    src={project.posterSrc}
                    alt={`${project.name} frame preview`}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="font-heading font-bold text-[11px] tracking-wider text-[#111111] bg-[#C6F928] px-2.5 py-0.5 rounded-full shadow-sm">
                      {project.number}
                    </span>
                    <span className="font-sans font-medium tabular-nums text-[10px] text-white bg-black/70 backdrop-blur-sm border border-white/15 px-2.5 py-0.5 rounded-full">
                      {project.duration}
                    </span>
                  </div>
                </div>

                <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#71717A] mb-1">
                  {project.category}
                </p>
                <h3 className="font-heading font-bold uppercase tracking-tight text-lg sm:text-xl text-[#111111] mb-2.5">
                  {project.name}
                </h3>
                <p className="font-sans text-xs sm:text-[13px] text-[#52525B] leading-relaxed mb-4">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.techniques.map((tech) => (
                    <span
                      key={tech}
                      className="font-sans text-[10px] font-medium text-[#111111] border border-black/[0.07] bg-[#F7F7F4] rounded-full px-2.5 py-0.5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <LiveProjectButton
                  onClick={() => onSelectProject(project)}
                  label="Watch Breakdown"
                  className="w-full justify-center"
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Closing Client CTA Card matching Page 1 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 sm:mt-24 rounded-[28px] border border-black/[0.08] bg-white p-8 sm:p-12 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-[0_24px_60px_rgba(0,0,0,0.06)] relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-24 w-[380px] h-[380px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(198,249,40,0.22) 0%, transparent 68%)',
            }}
          />

          <div className="relative z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F4] border border-black/[0.07] px-3.5 py-1 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#84CC16]" />
              <span className="font-sans text-[11px] font-medium text-[#52525B]">
                Available For New Clients
              </span>
            </div>
            <h2
              className="font-heading font-bold uppercase tracking-[-0.025em] leading-[1.05] text-[#111111]"
              style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.75rem)' }}
            >
              Ready to cut your{' '}
              <span className="font-semibold text-[#6B7280]">next story?</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#6B7280] mt-3 leading-relaxed">
              Send your raw footage, brief, or reference style. Fast turnaround
              for creators, startups, and commercial teams worldwide.
            </p>
          </div>

          <div className="relative z-10 shrink-0 flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/917479933375"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F4] text-[#111111] border border-black/[0.08] font-sans font-medium text-xs sm:text-[13px] px-5 py-2.5 hover:border-black/25 hover:bg-white transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp +917479933375</span>
            </a>
            <ContactButton onClick={onOpenContact} label="Book an edit" />
          </div>
        </motion.div>

        <footer className="mt-12 pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-sans text-[#6B7280]">
          <div className="flex items-center gap-2">
            <span className="font-heading font-bold tracking-[-0.03em] text-sm text-[#111111]">
              Anand°
            </span>
            <span>· Video Editor &amp; Visual Storyteller</span>
          </div>

          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            <a href="#work" className="hover:text-[#111111] transition-colors">
              Work
            </a>
            <a href="#about" className="hover:text-[#111111] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#111111] transition-colors">
              Services
            </a>
            {onOpenContact && (
              <button
                type="button"
                onClick={onOpenContact}
                className="font-medium text-[#111111] hover:opacity-70 transition-opacity cursor-pointer"
              >
                Book Edit
              </button>
            )}
          </nav>
        </footer>
      </div>
    </section>
  );
};
