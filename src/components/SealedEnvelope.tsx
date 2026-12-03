import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';

interface SealedEnvelopeProps {
  onOpen: () => void;
  onScatterPetals: () => void;
  onReplay: () => void;
}

export function SealedEnvelope({ onOpen, onScatterPetals, onReplay }: SealedEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    onOpen();
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
      {/* Envelope & Rising Letter Stage */}
      <div className="envelope-perspective relative w-full max-w-[460px] pt-12 sm:pt-16">
        {/* Envelope Shadow */}
        <div
          aria-hidden="true"
          className="mx-auto mt-2 h-full w-full"
        >
          <div
            className={`relative mx-auto w-full transition-all duration-700 ${
              isOpen ? 'translate-y-4 sm:translate-y-6' : ''
            }`}
          >
            {/* Outer Envelope Body */}
            <div
              onClick={!isOpen ? handleOpen : undefined}
              role={!isOpen ? 'button' : undefined}
              tabIndex={!isOpen ? 0 : undefined}
              onKeyDown={
                !isOpen
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpen();
                      }
                    }
                  : undefined
              }
              aria-label={!isOpen ? 'Open the sealed birthday envelope' : undefined}
              className={`relative mx-auto aspect-[16/11] w-full select-none rounded-2xl bg-gradient-to-b from-[#FAF0F5] to-[#F3E2EC] paper-elevation transition-transform duration-300 ${
                !isOpen
                  ? 'cursor-pointer hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679]'
                  : ''
              }`}
            >
              {/* Inner Envelope Mauve Silk Lining */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-2 bottom-3 rounded-xl bg-gradient-to-b from-[#EFE3F4] via-[#F6EAF1] to-[#FBF5F8]"
              />

              {/* Rising Keepsake Note Inside */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ y: 28, opacity: 0, scale: 0.95 }}
                    animate={{ y: -56, opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.35,
                      duration: 0.85,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative z-30 mx-auto w-[92%] rounded-xl bg-white px-6 py-7 text-center shadow-[0_22px_50px_-15px_rgba(94,52,74,0.22)] ring-1 ring-[#EAD7E2] sm:px-9 sm:py-9"
                  >
                    {/* Subtle botanical floral ornament on the inner note */}
                    <div aria-hidden="true" className="mb-3 flex items-center justify-center gap-3 text-[#B85679]/70">
                      <span className="h-px w-8 bg-[#E6CFD9]" />
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                      <span className="h-px w-8 bg-[#E6CFD9]" />
                    </div>

                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic-serif text-xl leading-[2.05] text-[#2C202A] sm:text-2xl sm:leading-[2.1]"
                    >
                      ابتسمي يا ياسمينه، دي أمنية صغيرة ليكي في يومك المميز. ومش لازم تعرفي مين صاحب المفاجأة، المهم إنها رسمتلك ابتسامة. 🌸
                    </p>

                    <div className="mt-5 flex items-center justify-center gap-2 text-xs tracking-wide text-[#7E6676]">
                      <span>A quiet wish in December</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Left & Right Envelope Side Folds */}
              <svg
                viewBox="0 0 460 316"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-2xl"
              >
                {/* Left fold */}
                <polygon points="0,0 230,175 0,316" fill="#F6E9F0" stroke="#EAD5E0" strokeWidth="1" />
                {/* Right fold */}
                <polygon points="460,0 230,175 460,316" fill="#F2E2EB" stroke="#EAD5E0" strokeWidth="1" />
                {/* Bottom pocket fold */}
                <polygon points="0,316 230,152 460,316" fill="#FBF2F6" stroke="#E7D1DD" strokeWidth="1" />
              </svg>

              {/* Top Triangular Flap (3D Rotate on Open) */}
              <motion.div
                initial={false}
                animate={{
                  rotateX: isOpen ? 180 : 0,
                  zIndex: isOpen ? 10 : 30,
                }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'top center' }}
                className="preserve-3d pointer-events-none absolute inset-x-0 top-0 h-[58%] w-full"
              >
                {/* Front of flap */}
                <svg
                  viewBox="0 0 460 184"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="backface-hidden h-full w-full drop-shadow-[0_6px_12px_rgba(94,52,74,0.08)]"
                >
                  <path
                    d="M 1 0 L 459 0 L 244 166 Q 230 176 216 166 Z"
                    fill="#FDF7FA"
                    stroke="#E7D2DD"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Back of flap (visible once opened) */}
                <svg
                  viewBox="0 0 460 184"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  style={{ transform: 'rotateX(180deg)' }}
                  className="backface-hidden absolute inset-0 h-full w-full"
                >
                  <path
                    d="M 1 0 L 459 0 L 244 166 Q 230 176 216 166 Z"
                    fill="#EFE3F4"
                    stroke="#E3D2EB"
                    strokeWidth="1"
                  />
                </svg>
              </motion.div>

              {/* Embossed Wax Seal Button */}
              <AnimatePresence>
                {!isOpen && (
                  <motion.button
                    type="button"
                    onClick={handleOpen}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.25 } }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label="Break wax seal and open envelope"
                    className="absolute left-1/2 top-[52%] z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#CA6E8E] via-[#B85679] to-[#943E5D] text-white shadow-[0_10px_22px_rgba(148,62,93,0.35),inset_0_2px_4px_rgba(255,255,255,0.35)] ring-4 ring-[#F9EEF3]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C202A]"
                  >
                    {/* Embossed Jasmine Flower Emblem (anonymous, no initials) */}
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M12 4c1.5 2.2 1.5 4.5 0 6-1.5-1.5-1.5-3.8 0-6z" fill="currentColor" fillOpacity="0.25" />
                      <path d="M20 12c-2.2 1.5-4.5 1.5-6 0 1.5-1.5 3.8-1.5 6 0z" fill="currentColor" fillOpacity="0.25" />
                      <path d="M12 20c-1.5-2.2-1.5-4.5 0-6 1.5 1.5 1.5 3.8 0 6z" fill="currentColor" fillOpacity="0.25" />
                      <path d="M4 12c2.2-1.5 4.5-1.5 6 0-1.5 1.5-3.8 1.5-6 0z" fill="currentColor" fillOpacity="0.25" />
                      <circle cx="12" cy="12" r="2" fill="currentColor" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Action Prompts Below Envelope */}
      <div className="mt-10 flex flex-col items-center gap-4 text-center sm:mt-12">
        {!isOpen ? (
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B85679] px-8 py-3 text-sm font-medium tracking-wide text-white shadow-sm transition-colors duration-200 hover:bg-[#A14567] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] focus-visible:ring-offset-2 whitespace-nowrap"
          >
            Tap the Seal to Open
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={onScatterPetals}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#B85679] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors duration-200 hover:bg-[#A14567] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <Sparkles className="h-4 w-4" />
              <span>Scatter Petals &amp; Stars</span>
            </button>

            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E5CCD9] bg-white/90 px-6 py-2.5 text-sm font-medium text-[#5A4454] transition-colors duration-200 hover:bg-[#FAF1F5] hover:text-[#2C202A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] focus-visible:ring-offset-2 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Replay Surprise</span>
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
