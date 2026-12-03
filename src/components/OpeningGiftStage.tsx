import { useState } from 'react';
import { motion } from 'motion/react';
import { LuxuryGiftBox } from './LuxuryGiftBox';

interface OpeningGiftStageProps {
  onTriggerBurst: () => void;
  onCompleteOpen: () => void;
}

interface FloatingRoseConfig {
  id: string;
  src: string;
  alt: string;
  positionClass: string;
  sizeClass: string;
  floatY: number[];
  rotate: number[];
  duration: number;
  delay: number;
}

const FLOATING_ROSES: FloatingRoseConfig[] = [
  {
    id: 'rose-top-left',
    src: '/src/assets/images/floating_pink_rose_bloom_1796308297405.jpg',
    alt: 'Floating blush garden rose',
    positionClass: '-left-8 top-4 sm:left-4 sm:top-6 lg:left-10 lg:top-8',
    sizeClass: 'h-32 w-32 sm:h-48 sm:w-48 lg:h-60 lg:w-60',
    floatY: [0, -14, 0],
    rotate: [-6, 3, -6],
    duration: 7.5,
    delay: 0,
  },
  {
    id: 'rose-top-right',
    src: '/src/assets/images/floating_rose_peony_pair_1796308296239.jpg',
    alt: 'Floating cream and pale pink peony roses',
    positionClass: '-right-8 top-8 sm:right-4 sm:top-8 lg:right-10 lg:top-6',
    sizeClass: 'h-32 w-32 sm:h-48 sm:w-48 lg:h-64 lg:w-64',
    floatY: [0, 12, 0],
    rotate: [5, -4, 5],
    duration: 8.5,
    delay: 0.6,
  },
  {
    id: 'rose-bottom-left',
    src: '/src/assets/images/floating_rose_peony_pair_1796308296239.jpg',
    alt: 'Floating soft blush peony roses',
    positionClass: '-left-10 bottom-2 sm:left-2 sm:bottom-4 lg:left-12 lg:bottom-8',
    sizeClass: 'h-32 w-32 sm:h-44 sm:w-44 lg:h-56 lg:w-56',
    floatY: [0, -10, 0],
    rotate: [8, -2, 8],
    duration: 9,
    delay: 1.1,
  },
  {
    id: 'rose-bottom-right',
    src: '/src/assets/images/floating_pink_rose_bloom_1796308297405.jpg',
    alt: 'Floating pastel pink rose bloom',
    positionClass: '-right-8 bottom-4 sm:right-6 sm:bottom-6 lg:right-14 lg:bottom-10',
    sizeClass: 'h-28 w-28 sm:h-44 sm:w-44 lg:h-56 lg:w-56',
    floatY: [0, 14, 0],
    rotate: [-4, 6, -4],
    duration: 7.8,
    delay: 0.4,
  },
];

export function OpeningGiftStage({
  onTriggerBurst,
  onCompleteOpen,
}: OpeningGiftStageProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);
    onTriggerBurst();
    window.setTimeout(() => {
      onTriggerBurst();
    }, 340);
    window.setTimeout(() => {
      onCompleteOpen();
    }, 1050);
  };

  return (
    <div className="relative flex w-full flex-1 flex-col items-center justify-center py-4 sm:py-6">
      {/* Floating Natural 3D Roses Around the Screen */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {FLOATING_ROSES.map((rose) =>
          !failedImages[rose.id] ? (
            <motion.div
              key={rose.id}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{
                opacity: isOpening ? 0.35 : 0.9,
                scale: isOpening ? 1.08 : 1,
                y: rose.floatY,
                rotate: rose.rotate,
              }}
              transition={{
                opacity: { duration: 0.9 },
                scale: { duration: 0.9 },
                y: {
                  duration: rose.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: rose.delay,
                },
                rotate: {
                  duration: rose.duration + 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: rose.delay,
                },
              }}
              className={`absolute ${rose.positionClass} ${rose.sizeClass} drop-shadow-[0_22px_32px_rgba(148,74,106,0.22)]`}
            >
              <img
                src={rose.src}
                alt={rose.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({
                    ...prev,
                    [rose.id]: true,
                  }))
                }
                style={{
                  maskImage: 'radial-gradient(closest-side, black 54%, transparent 94%)',
                  WebkitMaskImage: 'radial-gradient(closest-side, black 54%, transparent 94%)',
                }}
                className="h-full w-full rounded-full object-cover opacity-95"
              />
            </motion.div>
          ) : null
        )}
      </div>

      {/* Central Luminous Focal Composition */}
      <motion.div
        animate={
          isOpening
            ? {
                scale: 1.06,
                opacity: 0,
                filter: 'blur(6px)',
              }
            : { scale: 1, opacity: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.75, delay: isOpening ? 0.42 : 0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 flex w-full max-w-xl flex-col items-center px-4 text-center"
      >
        {/* Subtle Glowing Star Accents */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-2 flex items-center gap-4 text-[#C66C8F]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14 9.2L21.2 11.2L14 13.2L12 20.4L10 13.2L2.8 11.2L10 9.2L12 2Z" />
          </svg>
          <span className="h-px w-10 bg-gradient-to-r from-transparent via-[#CFA1B8] to-transparent" />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14 9.2L21.2 11.2L14 13.2L12 20.4L10 13.2L2.8 11.2L10 9.2L12 2Z" />
          </svg>
          <span className="h-px w-10 bg-gradient-to-r from-transparent via-[#CFA1B8] to-transparent" />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14 9.2L21.2 11.2L14 13.2L12 20.4L10 13.2L2.8 11.2L10 9.2L12 2Z" />
          </svg>
        </motion.div>

        {/* Glowing Elegant Name */}
        <div className="relative mb-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -inset-x-6 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(244,185,209,0.45)_50%,transparent_78%)] blur-lg"
          />
          <h1
            className="font-editorial relative text-5xl font-semibold tracking-[0.22em] text-[#351D2B] sm:text-6xl"
            style={{
              textShadow:
                '0 0 22px rgba(255, 255, 255, 0.95), 0 0 38px rgba(232, 152, 186, 0.65)',
            }}
          >
            YASMINA
          </h1>
        </div>

        <p className="mt-2 max-w-md text-base font-medium tracking-wide text-[#5B4050] sm:text-lg">
          Someone prepared something special for you...
        </p>

        {/* Center Luxury Gift Box Tied with Pink Ribbon */}
        <div className="my-4 sm:my-5">
          <LuxuryGiftBox isOpening={isOpening} onOpen={handleOpenGift} />
        </div>

        {/* Large Inviting Open Your Gift CTA */}
        <div className="mt-2 flex flex-col items-center">
          <motion.button
            type="button"
            onClick={handleOpenGift}
            disabled={isOpening}
            whileHover={!isOpening ? { y: -2, scale: 1.02 } : undefined}
            whileTap={!isOpening ? { scale: 0.98 } : undefined}
            className="relative inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#C65E84] via-[#B85679] to-[#A6486B] px-10 py-4 text-base font-semibold tracking-wide text-white shadow-[0_18px_36px_-10px_rgba(166,72,107,0.6),inset_0_1px_1px_rgba(255,255,255,0.4)] transition-all duration-200 hover:shadow-[0_22px_42px_-10px_rgba(166,72,107,0.72)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] focus-visible:ring-offset-2 disabled:cursor-default disabled:opacity-90 whitespace-nowrap"
          >
            <span>{isOpening ? 'Opening Your Gift...' : 'Open Your Gift 🎁'}</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
