import { motion, AnimatePresence } from 'motion/react';

interface LuxuryGiftBoxProps {
  isOpening: boolean;
  onOpen: () => void;
}

export function LuxuryGiftBox({ isOpening, onOpen }: LuxuryGiftBoxProps) {
  return (
    <div className="relative mx-auto flex items-center justify-center py-4">
      {/* Ambient Rose-Gold Aura Behind Box */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: isOpening ? [1, 1.45, 1.65] : [0.96, 1.06, 0.96],
          opacity: isOpening ? [0.55, 0.95, 0.2] : [0.45, 0.72, 0.45],
        }}
        transition={
          isOpening
            ? { duration: 1.1, ease: [0.16, 1, 0.3, 1] }
            : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,rgba(244,185,209,0.55)_45%,transparent_75%)] blur-xl sm:h-56 sm:w-56"
      />

      {/* Interactive Gift Box Container */}
      <motion.button
        type="button"
        onClick={!isOpening ? onOpen : undefined}
        disabled={isOpening}
        aria-label="Open your birthday gift box"
        whileHover={!isOpening ? { y: -4, scale: 1.02 } : undefined}
        whileTap={!isOpening ? { scale: 0.98 } : undefined}
        animate={
          isOpening
            ? { scale: [1, 1.04, 1.02], y: [0, 4, 0] }
            : { y: [0, -5, 0] }
        }
        transition={
          isOpening
            ? { duration: 0.6, ease: 'easeOut' }
            : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
        }
        className={`relative flex h-44 w-44 flex-col items-center justify-end rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] focus-visible:ring-offset-4 sm:h-48 sm:w-48 ${
          !isOpening ? 'cursor-pointer' : 'cursor-default'
        }`}
        style={{ perspective: '900px' }}
      >
        {/* Radiant Inner Light Spill when Opening */}
        <AnimatePresence>
          {isOpening && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scaleY: 0.2, y: 12 }}
              animate={{ opacity: [0, 1, 0.85], scaleY: [0.2, 1.35, 1.6], y: -26 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute bottom-20 z-10 h-36 w-36 origin-bottom rounded-t-full bg-[radial-gradient(ellipse_at_bottom,rgba(255,250,252,0.98)_0%,rgba(246,192,214,0.75)_45%,transparent_80%)] blur-md"
            />
          )}
        </AnimatePresence>

        {/* Box Lid + Sculpted Pink Satin Bow */}
        <motion.div
          animate={
            isOpening
              ? {
                  y: -68,
                  x: 10,
                  rotateZ: 12,
                  rotateX: -24,
                  opacity: 0,
                }
              : { y: 0, x: 0, rotateZ: 0, rotateX: 0, opacity: 1 }
          }
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 flex w-[112%] flex-col items-center"
        >
          {/* Sculpted Satin Ribbon Bow */}
          <svg
            viewBox="0 0 160 64"
            aria-hidden="true"
            className="-mb-3 h-14 w-32 drop-shadow-[0_6px_12px_rgba(148,62,93,0.22)] sm:h-16 sm:w-36"
          >
            <defs>
              <linearGradient id="bowLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F8C8DA" />
                <stop offset="55%" stopColor="#DF7FA3" />
                <stop offset="100%" stopColor="#B85679" />
              </linearGradient>
              <linearGradient id="bowRight" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FCE0EA" />
                <stop offset="50%" stopColor="#DF7FA3" />
                <stop offset="100%" stopColor="#AE4B6E" />
              </linearGradient>
              <linearGradient id="bowKnot" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F6B8CE" />
                <stop offset="100%" stopColor="#A9476B" />
              </linearGradient>
            </defs>

            {/* Ribbon tails */}
            <path d="M 74 44 C 60 50 44 56 30 61 L 41 48 C 53 45 64 42 74 40 Z" fill="#C96589" />
            <path d="M 86 44 C 100 50 116 56 130 61 L 119 48 C 107 45 96 42 86 40 Z" fill="#BC587C" />

            {/* Left bow loop */}
            <path
              d="M 78 36 C 58 8 18 10 18 29 C 18 46 54 46 78 39 Z"
              fill="url(#bowLeft)"
              stroke="#C9668A"
              strokeWidth="0.7"
            />
            <path
              d="M 72 36 C 55 20 31 20 27 30 C 34 38 56 39 72 37 Z"
              fill="#B34F73"
              opacity="0.35"
            />

            {/* Right bow loop */}
            <path
              d="M 82 36 C 102 8 142 10 142 29 C 142 46 106 46 82 39 Z"
              fill="url(#bowRight)"
              stroke="#C9668A"
              strokeWidth="0.7"
            />
            <path
              d="M 88 36 C 105 20 129 20 133 30 C 126 38 104 39 88 37 Z"
              fill="#B34F73"
              opacity="0.35"
            />

            {/* Center satin knot */}
            <rect x="69" y="27" width="22" height="17" rx="7" fill="url(#bowKnot)" stroke="#F9D5E2" strokeWidth="0.8" />
          </svg>

          {/* Gift Box Lid */}
          <div className="relative h-9 w-full overflow-hidden rounded-xl border border-[#F2D3DF] bg-gradient-to-b from-[#FFFFFF] via-[#FDF2F6] to-[#F7E1EA] shadow-[0_10px_22px_-8px_rgba(120,62,88,0.28),inset_0_2px_3px_rgba(255,255,255,0.95)] sm:h-10">
            {/* Rose-gold trim hairline */}
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#DFB2C3] to-transparent" />
            {/* Lid vertical ribbon */}
            <div className="mx-auto h-full w-7 bg-gradient-to-r from-[#CE6B8F] via-[#EA98B6] to-[#C66185] shadow-inner sm:w-8" />
          </div>
        </motion.div>

        {/* Gift Box Base */}
        <div className="relative z-20 -mt-1 h-28 w-[96%] overflow-hidden rounded-b-2xl border border-t-0 border-[#EED0DC] bg-gradient-to-b from-[#F9E6EE] via-[#FDF6F9] to-[#F4DAE5] shadow-[0_22px_38px_-14px_rgba(116,58,84,0.34),inset_0_4px_10px_rgba(164,95,125,0.12)] sm:h-32">
          {/* Subtle top shadow under lid */}
          <div className="absolute inset-x-0 top-0 h-2.5 bg-gradient-to-b from-[#CFA4B7]/35 to-transparent" />

          {/* Vertical pink satin ribbon */}
          <div className="mx-auto h-full w-7 bg-gradient-to-r from-[#C76186] via-[#E58EAD] to-[#BE597D] shadow-[inset_0_2px_6px_rgba(255,255,255,0.3)] sm:w-8" />

          {/* Horizontal accent satin ribbon */}
          <div className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-b from-[#E794B2]/85 via-[#D57497]/90 to-[#BE597D]/85 shadow-sm" />

          {/* Pearl sheen reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-2 bottom-2 w-6 rounded-full bg-gradient-to-r from-white/45 to-transparent"
          />
        </div>

        {/* Soft Floor Shadow */}
        <motion.div
          aria-hidden="true"
          animate={{
            scaleX: isOpening ? 0.85 : [0.95, 1.03, 0.95],
            opacity: isOpening ? 0.25 : [0.35, 0.48, 0.35],
          }}
          transition={
            isOpening
              ? { duration: 0.6 }
              : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
          }
          className="-mt-2 h-4 w-36 rounded-full bg-[#8D4F69]/30 blur-md sm:w-40"
        />
      </motion.button>
    </div>
  );
}
