import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Sparkles, Volume2, X } from 'lucide-react';
import AccordionGallery, {
  type AccordionGalleryItem,
} from '../components/AccordionGallery';
import { SHOWCASE_VIDEOS, type ShowcaseVideo } from '../data/videos';

interface PortfolioShowcaseSectionProps {
  onOpenContact?: () => void;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    let videoId = '';
    if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.slice(1);
    } else if (parsed.pathname.startsWith('/shorts/')) {
      videoId = parsed.pathname.split('/shorts/')[1]?.split('/')[0] ?? '';
    } else if (parsed.pathname.startsWith('/embed/')) {
      videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] ?? '';
    } else {
      videoId = parsed.searchParams.get('v') ?? '';
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : null;
  } catch {
    return null;
  }
}

export const PortfolioShowcaseSection: React.FC<PortfolioShowcaseSectionProps> = ({
  onOpenContact,
}) => {
  const [activeVideo, setActiveVideo] = useState<ShowcaseVideo | null>(null);

  const galleryItems = useMemo<AccordionGalleryItem[]>(
    () =>
      SHOWCASE_VIDEOS.map((video) => ({
        image: video.posterSrc,
        posterSrc: video.posterSrc,
        youtubeId: video.youtubeId,
        label: video.title,
        subtitle: video.category,
        indexLabel: video.number,
        duration: video.duration,
        alt: `${video.title} — ${video.category}`,
      })),
    []
  );

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  const activeYoutubeEmbed = activeVideo?.youtubeUrl
    ? getYouTubeEmbedUrl(activeVideo.youtubeUrl)
    : null;

  return (
    <section
      id="work"
      aria-label="Selected Video Editing Portfolio"
      className="relative min-h-[100svh] w-full bg-[#F7F7F4] text-[#111111] flex flex-col justify-between overflow-hidden px-5 sm:px-10 md:px-14 py-16 sm:py-20 border-t border-black/[0.06]"
      style={{
        background:
          'radial-gradient(ellipse at 50% 18%, #FFFFFF 0%, #F7F7F4 62%, #F1F1ED 100%)',
      }}
    >
      {/* Subtle hairline arc matching Page 1 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 220"
        fill="none"
        className="hidden lg:block pointer-events-none absolute top-6 inset-x-0 w-full h-44 z-0 opacity-60"
      >
        <path
          d="M 80 180 Q 600 10 1120 180"
          stroke="#E4E4E7"
          strokeWidth="1"
        />
      </svg>

      {/* Far-left vertical editorial micro-label */}
      <div
        aria-hidden="true"
        className="hidden md:flex flex-col items-center gap-4 absolute left-6 top-1/2 -translate-y-1/2 z-20 select-none"
      >
        <span
          className="font-sans text-[10px] uppercase tracking-[0.65em] text-[#71717A]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          SELECTED CUTS
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
      </div>

      {/* Centered Editorial Serif Section Header matching Page 1 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-[680px] mx-auto text-center pb-10 sm:pb-12"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.07] px-3.5 py-1 shadow-sm mb-4">
          <Sparkles className="w-3 h-3 text-[#111111]" />
          <span className="font-sans text-[11px] font-medium text-[#52525B]">
            Selected Work · {SHOWCASE_VIDEOS.length} Edits
          </span>
        </div>

        <h2
          className="font-heading font-bold uppercase tracking-[-0.025em] leading-[1.04] text-[#111111]"
          style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)' }}
        >
          Selected cuts
          <br />
          <span className="font-semibold text-[#6B7280]">
            built to hold attention.
          </span>
        </h2>

        <p className="font-sans text-xs sm:text-sm text-[#6B7280] leading-relaxed max-w-[440px] mx-auto mt-3">
          Hover any reel to preview motion and pacing in full color — click an
          expanded frame to watch with full audio.
        </p>
      </motion.div>

      {/* React Bits GSAP AccordionGallery showcasing Anand's 7 edited 9:16 YouTube Shorts */}
      <div className="relative z-20 w-full max-w-[1040px] mx-auto pt-2 pb-4">
        <AccordionGallery
          items={galleryItems}
          defaultIndex={3}
          accentColor="#C6F928"
          overlayColor="#0B0B0E"
          textColor="#F8FAFC"
          height={544}
          gap={10}
          radius={18}
          expandRatio={0.315}
          tilt={6}
          parallax={0.2}
          duration={0.6}
          ease="power3.out"
          stagger={0.06}
          trigger="hover"
          grayscale={true}
          showLabels={true}
          onItemSelect={(_, index) => setActiveVideo(SHOWCASE_VIDEOS[index])}
        />

        <p className="mt-6 sm:mt-8 text-center font-sans text-xs tracking-wide text-[#71717A]">
          Hover any panel to expand &amp; preview · Click active edit to watch with audio
        </p>
      </div>

      {/* Light Gallery Video Playback Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-[28px] border border-black/[0.08] bg-[#FFFFFF] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.18)]"
            >
              <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-black/[0.08]">
                <div>
                  <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                    {activeVideo.number} · {activeVideo.category} · {activeVideo.duration}
                  </p>
                  <h3
                    id="video-modal-title"
                    className="font-heading font-bold uppercase tracking-[-0.02em] text-xl sm:text-2xl text-[#111111]"
                  >
                    {activeVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="rounded-full border border-black/[0.1] bg-[#F7F7F4] p-2 text-[#52525B] hover:text-[#111111] hover:border-black/25 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#F7F7F4] flex items-center justify-center p-4 sm:p-6">
                {activeYoutubeEmbed ? (
                  <div className="aspect-[9/16] h-[72vh] max-h-[640px] max-w-full rounded-2xl overflow-hidden bg-black shadow-lg">
                    <iframe
                      src={activeYoutubeEmbed}
                      title={activeVideo.title}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="text-center px-6 py-12 max-w-md">
                    <div className="w-12 h-12 rounded-full bg-[#111111] text-white flex items-center justify-center mx-auto mb-4">
                      <Volume2 className="w-5 h-5" />
                    </div>
                    <p className="font-heading font-bold uppercase tracking-tight text-2xl text-[#111111] mb-2">
                      Ready for playback
                    </p>
                    <p className="font-sans text-sm text-[#6B7280] leading-relaxed mb-6">
                      Slot <span className="text-[#111111] font-medium">{activeVideo.number}</span> is configured for YouTube preview playback.
                    </p>
                    {onOpenContact && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveVideo(null);
                          onOpenContact();
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white font-sans font-medium px-6 py-2.5 text-sm hover:bg-[#27272A] transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Request Similar Edit</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
