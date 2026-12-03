import { useState } from 'react';
import { motion } from 'motion/react';
import { Flower2 } from 'lucide-react';

interface BloomingBotanicalsProps {
  onFlowerTap: () => void;
}

export function BloomingBotanicals({ onFlowerTap }: BloomingBotanicalsProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [tapCount, setTapCount] = useState(0);

  const handleTap = () => {
    setTapCount((c) => c + 1);
    onFlowerTap();
  };

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Floating animated SVG botanical blooms flanking the watercolor bouquet */}
      <motion.button
        type="button"
        onClick={handleTap}
        aria-label="Bloom pink tulip"
        animate={{
          rotate: [-2.5, 2.5, -2.5],
          y: [0, -5, 0],
          scale: tapCount > 0 ? [1, 1.06, 1] : 1,
        }}
        transition={{
          rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 0.4 },
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        className="absolute -left-2 -top-4 z-20 hidden h-20 w-20 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] sm:flex"
      >
        <svg viewBox="0 0 80 80" className="h-16 w-16 drop-shadow-sm" aria-hidden="true">
          <path d="M40 72 C40 55 41 44 40 34" stroke="#89A48D" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M40 58 C31 54 25 46 27 38 C33 41 37 48 40 56" fill="#A9BFA8" opacity="0.75" />
          <motion.path
            d="M40 36 C28 34 24 20 31 12 C36 16 39 24 40 36 Z"
            fill="#F4B6C9"
            initial={{ rotate: 8, originX: '40px', originY: '36px' }}
            animate={{ rotate: [0, -5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M40 36 C52 34 56 20 49 12 C44 16 41 24 40 36 Z"
            fill="#E998B4"
            initial={{ rotate: -8, originX: '40px', originY: '36px' }}
            animate={{ rotate: [0, 5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M40 37 C32 32 33 17 40 10 C47 17 48 32 40 37 Z" fill="#FBE1EA" />
        </svg>
      </motion.button>

      <motion.button
        type="button"
        onClick={handleTap}
        aria-label="Bloom jasmine blossom"
        animate={{
          rotate: [3, -3, 3],
          y: [0, -6, 0],
        }}
        transition={{
          rotate: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        className="absolute -bottom-3 -right-2 z-20 hidden h-20 w-20 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] sm:flex"
      >
        <svg viewBox="0 0 80 80" className="h-16 w-16 drop-shadow-sm" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 40 40)`}>
              <ellipse cx="40" cy="24" rx="7" ry="13" fill="#FFFFFF" stroke="#E8CEDB" strokeWidth="1" />
            </g>
          ))}
          <circle cx="40" cy="40" r="6" fill="#F6D6A8" />
          <circle cx="40" cy="40" r="2.6" fill="#E4A7B8" />
        </svg>
      </motion.button>

      {/* Main Botanical Watercolor Canvas (interactive on tap/click) */}
      <motion.div
        onClick={handleTap}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleTap();
          }
        }}
        aria-label="Interactive floral bouquet — tap to scatter petals"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#FCF7F9] p-3 paper-elevation transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] sm:p-4"
      >
        {/* Animated floating SVG blossoms softly overlaid on corners */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.94, 1.04, 0.94], opacity: [0.7, 0.95, 0.7] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-5 top-5 z-10 text-[#B85679]/55"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.9 9.1L21 11L13.9 12.9L12 20L10.1 12.9L3 11L10.1 9.1L12 2Z" />
          </svg>
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{ scale: [1.02, 0.92, 1.02], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-5 left-5 z-10 text-[#8C6A92]/50"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>

        {!imgFailed ? (
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-xl bg-white"
          >
            <motion.img
              src="/src/assets/images/december_tulips_watercolor_1796307509416.jpg"
              alt="Watercolor bouquet of blush pink tulips, soft garden roses, and white jasmine blossoms"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </motion.div>
        ) : (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#FDF2F6] via-[#FAF5FB] to-[#F6E8EF] p-8 text-center">
            <Flower2 className="mb-3 h-12 w-12 text-[#B85679]" strokeWidth={1.3} />
            <p className="font-editorial text-2xl italic text-[#2C202A]">
              December Blooms for Yasmina
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
