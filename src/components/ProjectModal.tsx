import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { ProjectItem } from '../sections/ProjectsSection';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] border border-black/[0.08] bg-[#FFFFFF] p-5 sm:p-8 text-[#111111] shadow-[0_30px_80px_rgba(0,0,0,0.18)]"
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-black/[0.08]">
              <div>
                <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                  {project.number} · {project.category} · {project.duration}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-heading font-bold uppercase tracking-[-0.02em] text-xl sm:text-2xl text-[#111111] mt-1"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="rounded-full border border-black/[0.1] bg-[#F7F7F4] p-2.5 text-[#52525B] hover:text-[#111111] hover:border-black/25 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-6 flex justify-center bg-[#F7F7F4] rounded-2xl p-3 border border-black/[0.07]">
                <div className="aspect-[9/16] h-[60vh] max-h-[540px] max-w-full rounded-xl overflow-hidden bg-black shadow-md">
                  <iframe
                    src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                    title={project.name}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </div>

              <div className="md:col-span-6 flex flex-col gap-5">
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#71717A] mb-2">
                    Editing Approach
                  </p>
                  <p className="font-sans text-sm text-[#52525B] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                    Deliverables &amp; Craft
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techniques.map((tech) => (
                      <span
                        key={tech}
                        className="font-sans text-xs text-[#111111] border border-black/[0.08] bg-[#F7F7F4] rounded-full px-3 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
