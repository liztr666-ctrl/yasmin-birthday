/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, Music, Pause, Sparkles } from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { BloomingBotanicals } from './components/BloomingBotanicals';
import { OpeningGiftStage } from './components/OpeningGiftStage';
import { SealedEnvelope } from './components/SealedEnvelope';
import { gentleMusic } from './utils/gentleMusic';

type Stage = 1 | 2 | 3 | 4;

const STAGE_LABELS: Record<Stage, string> = {
  1: '01 · Arrival',
  2: '02 · December',
  3: '03 · Wishes',
  4: '04 · Keepsake',
};

export default function App() {
  const [stage, setStage] = useState<Stage>(1);
  const [maxUnlockedStage, setMaxUnlockedStage] = useState<Stage>(1);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [wishCount, setWishCount] = useState(0);
  const userPausedRef = useRef(false);

  const triggerBurst = () => {
    setBurstKey((prev) => prev + 1);
  };

  const ensureMusicOnInteraction = () => {
    if (userPausedRef.current) return;
    if (!gentleMusic.getIsPlaying()) {
      const ok = gentleMusic.start();
      if (ok) setIsPlayingMusic(true);
    }
  };

  const toggleMusic = () => {
    if (isPlayingMusic) {
      userPausedRef.current = true;
      gentleMusic.stop();
      setIsPlayingMusic(false);
    } else {
      userPausedRef.current = false;
      const ok = gentleMusic.start();
      if (ok) setIsPlayingMusic(true);
    }
  };

  const goToStage = (nextStage: Stage) => {
    ensureMusicOnInteraction();
    setStage(nextStage);
    setMaxUnlockedStage((prev) => (nextStage > prev ? nextStage : prev));
    triggerBurst();
  };

  const handleReplay = () => {
    setStage(1);
    setWishCount(0);
    triggerBurst();
  };

  return (
    <div
      className={`relative flex min-h-[100dvh] flex-col justify-between overflow-x-hidden text-[#2C202A] transition-colors duration-700 ${
        stage === 1
          ? 'bg-[radial-gradient(circle_at_50%_42%,rgba(255,250,252,0.82)_0%,transparent_58%),radial-gradient(circle_at_15%_18%,rgba(248,198,220,0.65)_0%,transparent_48%),radial-gradient(circle_at_85%_82%,rgba(229,198,240,0.58)_0%,transparent_50%),linear-gradient(155deg,#FCEAF2_0%,#F6D7E5_52%,#EFE0F1_100%)]'
          : ''
      }`}
    >
      {/* Delicate floating roses, stars & tiny hearts canvas */}
      <AmbientBackdrop burstKey={burstKey} enhancedAtmosphere={stage === 1} />

      {/* Minimal Top Bar: 3 clean zones */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5">
        <span className="font-editorial text-lg font-semibold tracking-tight text-[#2C202A] whitespace-nowrap shrink-0 sm:text-xl">
          For Yasmina
        </span>

        <nav aria-label="Surprise chapters" className="hidden items-center gap-6 text-xs font-medium tracking-wide text-[#6C5766] md:flex">
          {([1, 2, 3, 4] as Stage[]).map((step) => {
            const unlocked = step <= maxUnlockedStage;
            const active = step === stage;
            return (
              <button
                key={step}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && setStage(step)}
                className={`min-h-[40px] px-1 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] rounded ${
                  active
                    ? 'font-semibold text-[#B85679] underline decoration-[#B85679]/45 underline-offset-8'
                    : unlocked
                      ? 'cursor-pointer hover:text-[#2C202A]'
                      : 'cursor-default opacity-40'
                }`}
              >
                {STAGE_LABELS[step]}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={toggleMusic}
          aria-pressed={isPlayingMusic}
          aria-label={isPlayingMusic ? 'Pause soft piano music' : 'Play soft piano music'}
          className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] ${
            isPlayingMusic
              ? 'border-[#DFB5C6] bg-white/85 text-[#7E3754] shadow-xs hover:bg-white'
              : 'border-[#E6D4DE] bg-white/70 text-[#664D5C] hover:bg-white hover:text-[#2C202A]'
          }`}
        >
          {isPlayingMusic ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause Music</span>
            </>
          ) : (
            <>
              <Music className="h-3.5 w-3.5" />
              <span>Play Music</span>
            </>
          )}
        </button>
      </header>

      {/* Main Centered Editorial Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 py-6 sm:px-8 sm:py-10">
        <AnimatePresence mode="wait">
          {/* STAGE 1: Initial Arrival */}
          {stage === 1 && (
            <motion.section
              key="stage-1"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full flex-1 items-center justify-center"
            >
              <OpeningGiftStage
                onTriggerBurst={() => {
                  ensureMusicOnInteraction();
                  triggerBurst();
                }}
                onCompleteOpen={() => goToStage(2)}
              />
            </motion.section>
          )}

          {/* STAGE 2: Animated Florals & December */}
          {stage === 2 && (
            <motion.section
              key="stage-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full max-w-2xl flex-col items-center text-center"
            >
              <BloomingBotanicals
                onFlowerTap={() => {
                  triggerBurst();
                }}
              />

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="mt-8 max-w-xl px-2"
              >
                <h2 className="font-editorial text-3xl font-medium leading-snug text-[#2C202A] sm:text-4xl [text-wrap:balance]">
                  December feels a little more special because it&apos;s your month! 🌷
                </h2>

                <p className="mt-3 text-xs tracking-wide text-[#7E6676]">
                  Tap the flowers above to scatter petals
                </p>

                <div className="mt-7 flex justify-center">
                  <motion.button
                    type="button"
                    onClick={() => goToStage(3)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#B85679] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_12px_28px_-10px_rgba(184,86,121,0.55)] transition-colors duration-200 hover:bg-[#A14567] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] focus-visible:ring-offset-2 whitespace-nowrap"
                  >
                    <span>Read Your Birthday Note</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            </motion.section>
          )}

          {/* STAGE 3: Heartfelt Bilingual Birthday Message */}
          {stage === 3 && (
            <motion.section
              key="stage-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl"
            >
              <article className="relative overflow-hidden rounded-3xl bg-white/95 px-6 py-10 text-center paper-elevation backdrop-blur-sm sm:px-12 sm:py-14">
                {/* Quiet floral header ornament */}
                <div aria-hidden="true" className="mb-5 flex items-center justify-center gap-3 text-[#8C6A92]">
                  <span className="h-px w-10 bg-[#EAD7E2]" />
                  <Heart className="h-4 w-4 text-[#B85679]" strokeWidth={1.6} />
                  <span className="h-px w-10 bg-[#EAD7E2]" />
                </div>

                <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#2C202A] sm:text-5xl [text-wrap:balance]">
                  Happy Birthday, Yasmina! 🎂
                </h2>

                <div className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-[#DFC2D0] to-transparent" />

                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic-serif mx-auto max-w-xl text-xl leading-[2.1] text-[#2C202A] sm:text-[1.65rem] sm:leading-[2.15]"
                >
                  أتمنى تكون أيامك كلها مليانة ضحك وفرحة وراحة بال، وتحققي كل حاجة نفسك فيها. تفضلي دايمًا مبتسمة، ومهما كانت الأيام أتمنى تلاقي فيها سبب يخليكي مبسوطة. تستاهلي كل الحاجات الحلوة في الدنيا. 💗
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setWishCount((w) => w + 1);
                      triggerBurst();
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#E5CCD9] bg-[#FAF1F5] px-5 py-2.5 text-xs font-medium text-[#7B4058] transition-colors duration-200 hover:bg-[#F4E3EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] focus-visible:ring-offset-2 whitespace-nowrap"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {wishCount === 0
                        ? 'Make a Birthday Wish'
                        : `Wish Sent to December (${wishCount})`}
                    </span>
                  </button>

                  <motion.button
                    type="button"
                    onClick={() => goToStage(4)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#B85679] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_12px_28px_-10px_rgba(184,86,121,0.55)] transition-colors duration-200 hover:bg-[#A14567] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] focus-visible:ring-offset-2 whitespace-nowrap"
                  >
                    <span>Open Final Surprise</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </article>
            </motion.section>
          )}

          {/* STAGE 4: The Sealed Envelope Keepsake */}
          {stage === 4 && (
            <motion.section
              key="stage-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-2xl text-center"
            >
              <p className="font-editorial mb-2 text-base italic tracking-wide text-[#8C6A92]">
                One Last Little Note
              </p>
              <h2 className="font-editorial mb-6 text-3xl font-medium text-[#2C202A] sm:text-4xl [text-wrap:balance]">
                A Keepsake for Your Smile
              </h2>

              <SealedEnvelope
                onOpen={() => {
                  triggerBurst();
                }}
                onScatterPetals={() => {
                  triggerBurst();
                }}
                onReplay={handleReplay}
              />
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Quiet Footer Step Navigation (Mobile & Desktop) */}
      <footer className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center gap-2 px-5 pb-5 pt-2 text-center">
        <div className="flex items-center gap-3" role="navigation" aria-label="Step progress">
          {([1, 2, 3, 4] as Stage[]).map((step) => {
            const unlocked = step <= maxUnlockedStage;
            const active = step === stage;
            return (
              <button
                key={step}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && setStage(step)}
                aria-label={`Go to ${STAGE_LABELS[step]}`}
                aria-current={active ? 'step' : undefined}
                className={`flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85679] ${
                  unlocked ? 'cursor-pointer' : 'cursor-default'
                }`}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active
                      ? 'h-2.5 w-7 bg-[#B85679]'
                      : unlocked
                        ? 'h-2 w-2 bg-[#D3A7BA] hover:bg-[#B85679]'
                        : 'h-2 w-2 bg-[#EADCE3]'
                  }`}
                />
              </button>
            );
          })}
        </div>
        <p className="text-[11px] tracking-wide text-[#8C7483]">
          A Little Birthday Surprise for Yasmina
        </p>
      </footer>
    </div>
  );
}
