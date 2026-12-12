import React, { useRef } from 'react';
import {
  motion,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  AudioWaveform,
  Film,
  Layers,
  Lightbulb,
  Palette,
  Play,
  Plus,
  Sparkles,
  Wand2,
  type LucideIcon,
} from 'lucide-react';
import portraitCutout from '../assets/anand-cutout.png';

interface HeroSectionProps {
  onOpenContact: () => void;
}

interface OrbitCardSpec {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  badgeClass: string;
  baseAngle: number;
  baseY: number;
  bankDeg: number;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services', active: true },
  { label: 'Breakdowns', href: '#projects' },
];

const ORBIT_CARDS: OrbitCardSpec[] = [
  {
    id: 'motion-design',
    title: 'Motion Design',
    subtitle: 'Kinetic type & UI flow',
    icon: Layers,
    badgeClass: 'bg-[#C6F928] text-[#111111]',
    baseAngle: 330,
    baseY: 0,
    bankDeg: -3,
  },
  {
    id: 'storytelling',
    title: 'Storytelling',
    subtitle: 'Retention-first pacing',
    icon: Film,
    badgeClass: 'bg-[#FFEDD5] text-[#EA580C]',
    baseAngle: 30,
    baseY: 0,
    bankDeg: 3,
  },
  {
    id: 'creativity',
    title: 'Creativity',
    subtitle: 'Original visual rhythm',
    icon: Lightbulb,
    badgeClass: 'bg-[#E0F2FE] text-[#0284C7]',
    baseAngle: 90,
    baseY: 0,
    bankDeg: 1.5,
  },
  {
    id: 'colors',
    title: 'Colors',
    subtitle: 'Cinema-grade LUTs',
    icon: Palette,
    badgeClass:
      'bg-gradient-to-tr from-[#EC4899] via-[#F59E0B] to-[#84CC16] text-white',
    baseAngle: 150,
    baseY: 0,
    bankDeg: -2,
  },
  {
    id: 'sound-design',
    title: 'Sound Design',
    subtitle: 'Punchy SFX & audio mix',
    icon: AudioLines,
    badgeClass: 'bg-[#111111] text-[#C6F928]',
    baseAngle: 210,
    baseY: 0,
    bankDeg: 2,
  },
  {
    id: 'visual-effects',
    title: 'Visual Effects',
    subtitle: 'Seamless compositing',
    icon: Wand2,
    badgeClass: 'bg-[#EDE9FE] text-[#6D28D9]',
    baseAngle: 270,
    baseY: 0,
    bankDeg: -1.5,
  },
];

const REEL_CHIPS = [
  'https://i.ytimg.com/vi/ivZCXG8HVAU/oar2.jpg',
  'https://i.ytimg.com/vi/34VZ64tPaMs/oar2.jpg',
  'https://i.ytimg.com/vi/C6o517VuOAk/oar2.jpg',
  'https://i.ytimg.com/vi/XaYXMcrXSpo/oar2.jpg',
];

interface OrbitingCardProps {
  card: OrbitCardSpec;
  index: number;
  scrollAngle: MotionValue<number>;
}

const OrbitingCard: React.FC<OrbitingCardProps> = ({
  card,
  index,
  scrollAngle,
}) => {
  const Icon = card.icon;

  const x = useTransform(scrollAngle, (delta) => {
    const rad = ((card.baseAngle + delta) * Math.PI) / 180;
    return Math.sin(rad) * 252;
  });

  const y = useTransform(scrollAngle, (delta) => {
    const rad = ((card.baseAngle + delta) * Math.PI) / 180;
    return -Math.cos(rad) * 78;
  });

  const rotateY = useTransform(scrollAngle, (delta) => {
    const rad = ((card.baseAngle + delta) * Math.PI) / 180;
    return -Math.sin(rad) * 26;
  });

  const rotateZ = useTransform(scrollAngle, (delta) => {
    const rad = ((card.baseAngle + delta) * Math.PI) / 180;
    return Math.sin(rad) * -3.5;
  });

  const scale = useTransform(scrollAngle, (delta) => {
    const rad = ((card.baseAngle + delta) * Math.PI) / 180;
    return 0.78 + (Math.cos(rad) + 1) * 0.14;
  });

  const opacity = useTransform(scrollAngle, (delta) => {
    const rad = ((card.baseAngle + delta) * Math.PI) / 180;
    return 0.68 + (Math.cos(rad) + 1) * 0.16;
  });

  const zIndex = useTransform(scrollAngle, (delta) => {
    const rad = ((card.baseAngle + delta) * Math.PI) / 180;
    return Math.cos(rad) >= -0.05 ? 30 : 10;
  });

  return (
    <motion.div
      style={{ zIndex }}
      className="hidden md:block absolute left-1/2 top-[34%] w-0 h-0 pointer-events-none"
    >
      <motion.div
        data-orbit-card={card.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.2 + index * 0.05 }}
        style={{
          x,
          y,
          rotateY,
          rotateZ,
          scale,
          opacity,
          transformPerspective: 950,
        }}
        className="will-change-transform"
      >
        <div className="-translate-x-1/2 -translate-y-1/2 flex w-[178px] lg:w-[190px] rounded-2xl bg-gradient-to-br from-white/95 via-white/90 to-white/80 backdrop-blur-lg border border-white shadow-[0_14px_34px_rgba(0,0,0,0.12)] px-3.5 py-2.5 items-center gap-2.5 select-none pointer-events-auto">
          <span
            className={`w-8 h-8 rounded-xl ${card.badgeClass} inline-flex items-center justify-center shrink-0 shadow-sm`}
          >
            <Icon className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p className="font-heading font-bold text-xs lg:text-[13px] text-[#111111] leading-tight truncate">
              {card.title}
            </p>
            <p className="font-sans text-[10px] text-[#52525B] leading-tight truncate mt-0.5">
              {card.subtitle}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  // Rotates the 3D orbital ring clockwise up to +240 deg as user scrolls down past the Hero
  const scrollAngle = useTransform(smoothProgress, [0, 1], [0, 240]);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative min-h-[100svh] w-full text-[#111111] flex flex-col justify-between overflow-hidden px-5 sm:px-8 md:px-12 pt-5 sm:pt-6 pb-0"
      style={{
        background:
          'radial-gradient(ellipse at 50% 34%, #FFFFFF 0%, #F7F7F4 58%, #F0F0EC 100%)',
      }}
    >
      {/* Top Bar: Wordmark + Floating Pill Nav + Dark Pill CTA */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-40 flex items-center justify-between gap-4 max-w-[1320px] w-full mx-auto"
      >
        <a
          href="#"
          className="font-heading font-bold tracking-[-0.03em] text-lg sm:text-xl text-[#111111] inline-flex items-start"
        >
          <span>Anand</span>
          <span className="text-[10px] font-medium ml-0.5 mt-0.5 text-[#111111]/70">
            °
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-white/85 backdrop-blur-md border border-black/[0.06] px-2 py-1.5 shadow-[0_2px_14px_rgba(0,0,0,0.03)]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`font-sans text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors ${
                item.active
                  ? 'bg-black/[0.05] text-[#111111]'
                  : 'text-[#52525B] hover:text-[#111111] hover:bg-black/[0.03]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenContact}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] text-white font-sans font-medium text-xs px-4 sm:px-5 py-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.14)] hover:bg-[#27272A] transition-colors cursor-pointer"
        >
          <span>Book an edit</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </motion.header>

      {/* Center Editorial Headline + Subcopy + Dual CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-30 max-w-[920px] mx-auto text-center pt-4 sm:pt-5 pb-1"
      >
        <h1
          className="font-heading font-bold uppercase tracking-[-0.025em] leading-[1.04] text-[#111111]"
          style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.05rem)' }}
        >
          Sharp cuts
          <br />
          <span className="font-semibold text-[#6B7280]">
            for unforgettable stories.
          </span>
        </h1>

        <p className="font-sans text-xs sm:text-[13px] text-[#6B7280] leading-relaxed max-w-[430px] mx-auto mt-2.5 sm:mt-3">
          Anand crafts high-retention edits, motion graphics, and sound-driven
          films — built to win attention for brands and creators.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white font-sans font-medium text-xs sm:text-[13px] px-5 py-2.5 shadow-[0_8px_22px_rgba(0,0,0,0.16)] hover:bg-[#27272A] transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span>Book an edit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#111111] border border-black/[0.08] font-sans font-medium text-xs sm:text-[13px] px-5 py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:border-black/20 transition-all hover:scale-[1.02]"
          >
            <span className="w-4 h-4 rounded-full bg-[#111111] text-white inline-flex items-center justify-center">
              <Play className="w-2 h-2 fill-current ml-0.5" />
            </span>
            <span>Watch showreel</span>
          </a>
        </div>
      </motion.div>

      {/* Rotating Circular Stamp (Upper Right) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex items-center justify-center absolute right-10 xl:right-16 top-[22%] z-20 w-24 h-24 select-none pointer-events-none"
      >
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full animate-[spin_20s_linear_infinite]"
        >
          <defs>
            <path
              id="hero-stamp-circle"
              d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
            />
          </defs>
          <text
            fill="#52525B"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="2.4"
            fontFamily="Inter, sans-serif"
          >
            <textPath href="#hero-stamp-circle">
              AVAILABLE • FOR • CLIENTS •
            </textPath>
          </text>
        </svg>
        <Sparkles className="w-4 h-4 text-[#111111] absolute" />
      </div>

      {/* Center Stage: Zoomed Close-Up Portrait + 3D Scroll-Orbiting Cards */}
      <div className="relative flex-1 w-full max-w-[1320px] mx-auto mt-2 sm:mt-3 min-h-[375px] sm:min-h-[395px] md:min-h-[415px] flex flex-col justify-end">
        {/* Delicate curved connector arcs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          fill="none"
          className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-10"
        >
          <path
            d="M 140 105 Q 175 255 345 255"
            stroke="#D4D4D8"
            strokeWidth="1.2"
          />
          <path
            d="M 1060 155 Q 1020 275 845 275"
            stroke="#D4D4D8"
            strokeWidth="1.2"
          />
        </svg>

        {/* Exact pixel-matched orbital wire centered on the head */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-[504px] h-[156px] rounded-[50%] border border-[#D4D4D8]/70 z-10"
        />

        {/* Left Floating Tilted Card */}
        <motion.div
          initial={{ opacity: 0, x: -20, rotate: -7 }}
          animate={{ opacity: 1, x: 0, rotate: -7 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute left-0 xl:left-4 -top-10 z-20 w-[176px] rounded-[22px] bg-white/92 backdrop-blur-md border border-black/[0.06] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.06)]"
        >
          <div className="w-8 h-8 rounded-full bg-[#F4F4F5] text-[#111111] flex items-center justify-center mb-3">
            <AudioWaveform className="w-4 h-4" />
          </div>
          <p className="font-heading font-semibold text-sm leading-snug text-[#111111]">
            Turn footage into progress.
          </p>
          <p className="font-sans text-[11px] leading-relaxed text-[#71717A] mt-1">
            Cut, grade, and deliver edits that perform.
          </p>
        </motion.div>

        {/* Right Floating Tilted Card */}
        <motion.div
          initial={{ opacity: 0, x: 20, rotate: 6 }}
          animate={{ opacity: 1, x: 0, rotate: 6 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute right-0 xl:right-4 -top-2 z-20 w-[178px] rounded-[22px] bg-white/92 backdrop-blur-md border border-black/[0.06] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.06)]"
        >
          <div className="flex items-center -space-x-2 mb-3">
            {REEL_CHIPS.slice(0, 3).map((thumb, idx) => (
              <img
                key={idx}
                src={thumb}
                alt=""
                aria-hidden="true"
                className="w-7 h-7 rounded-full object-cover border-2 border-white grayscale"
              />
            ))}
            <span className="w-7 h-7 rounded-full bg-[#F4F4F5] border-2 border-white text-[#111111] inline-flex items-center justify-center">
              <Plus className="w-3 h-3" />
            </span>
          </div>
          <p className="font-heading font-semibold text-sm leading-snug text-[#111111]">
            Edits, tailored to your brand.
          </p>
          <p className="font-sans text-[11px] leading-relaxed text-[#71717A] mt-1">
            Built for Shorts, Reels &amp; YouTube.
          </p>
        </motion.div>

        {/* Zoomed Close-Up Portrait Cutout Centered Bottom (Head, Neck & Upper Collar like reference) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mx-auto w-[340px] sm:w-[440px] md:w-[500px] h-[335px] sm:h-[375px] md:h-[405px] overflow-hidden pointer-events-none select-none"
        >
          <img
            src={portraitCutout}
            alt="Anand, video editor and visual storyteller"
            width={784}
            height={1024}
            draggable={false}
            className="w-full h-auto block object-cover object-top scale-[1.18] -translate-x-[5%] origin-top contrast-[1.06] drop-shadow-[0_12px_36px_rgba(0,0,0,0.12)]"
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F2F2EE] via-[#F2F2EE]/55 to-transparent" />
        </motion.div>

        {/* Desktop: 6 Cards Orbiting in 3D Around Zoomed Face & Rotating on Scroll */}
        {ORBIT_CARDS.map((card, idx) => (
          <OrbitingCard
            key={card.id}
            card={card}
            index={idx}
            scrollAngle={scrollAngle}
          />
        ))}

        {/* Mobile/Tablet: Responsive 2x3 Glass Grid */}
        <div className="relative md:hidden z-30 grid grid-cols-2 sm:grid-cols-3 gap-2.5 pb-6">
          {ORBIT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="rounded-2xl bg-white/85 backdrop-blur-md border border-white/95 shadow-[0_10px_28px_rgba(0,0,0,0.09)] px-3 py-2.5 flex items-center gap-2.5"
              >
                <span
                  className={`w-7 h-7 rounded-xl ${card.badgeClass} inline-flex items-center justify-center shrink-0 shadow-sm`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-xs text-[#111111] leading-tight truncate">
                    {card.title}
                  </p>
                  <p className="font-sans text-[10px] text-[#6B7280] leading-tight truncate mt-0.5">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom-Left Trust Badge */}
        <div className="hidden md:flex flex-col gap-2.5 absolute left-2 bottom-7 z-30">
          <span className="w-4 h-[1px] bg-[#A1A1AA]" />
          <p className="font-sans text-[11px] text-[#52525B] max-w-[175px] leading-snug">
            Trusted by creators &amp; brands worldwide.
          </p>
          <div className="flex items-center -space-x-2">
            {REEL_CHIPS.map((thumb, idx) => (
              <img
                key={idx}
                src={thumb}
                alt=""
                aria-hidden="true"
                className="w-7 h-7 rounded-full object-cover border-2 border-[#F5F5F2] grayscale"
              />
            ))}
            <span className="w-7 h-7 rounded-full bg-white border-2 border-[#F5F5F2] text-[#111111] shadow-sm inline-flex items-center justify-center">
              <Plus className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Bottom-Right Minimal Note */}
        <div className="hidden md:flex flex-col items-start gap-2 absolute right-2 bottom-7 z-30">
          <Sparkles className="w-3.5 h-3.5 text-[#111111]" />
          <span className="w-4 h-[1px] bg-[#A1A1AA]" />
          <p className="font-sans text-[11px] text-[#52525B] leading-snug">
            Less noise.
            <br />
            More retention.
          </p>
        </div>
      </div>
    </section>
  );
};
