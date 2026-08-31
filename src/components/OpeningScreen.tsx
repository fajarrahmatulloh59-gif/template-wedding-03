import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MailOpen, Heart, Sparkles, Music } from 'lucide-react';
import confetti from 'canvas-confetti';
import { WeddingData } from '../types/wedding';
import { BotanicalCorner, BotanicalDivider, BotanicalWreath, WaxSealBadge } from './botanical/BotanicalDecorations';

interface OpeningScreenProps {
  data: WeddingData;
  guestName: string;
  onOpen: () => void;
  isOpen: boolean;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  data,
  guestName,
  onOpen,
  isOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    setIsOpening(true);

    // Launch soft romantic botanical confetti (sage, soft rose, cream, gold)
    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#7D9080', '#C48B90', '#F3ECE2', '#D8CEBD', '#B47379'],
        shapes: ['circle'],
        scalar: 0.9,
        ticks: 200,
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      onOpen();
    }, 650);
  };

  if (isOpen) return null;

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          id="opening-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.98 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#FAF7F2] paper-texture overflow-y-auto px-4 py-8"
        >
          {/* Botanical Corners */}
          <BotanicalCorner position="top-left" className="absolute top-2 left-2 w-28 h-28 text-[#7D9080]/70" />
          <BotanicalCorner position="top-right" className="absolute top-2 right-2 w-28 h-28 text-[#7D9080]/70" />
          <BotanicalCorner position="bottom-left" className="absolute bottom-2 left-2 w-28 h-28 text-[#7D9080]/70" />
          <BotanicalCorner position="bottom-right" className="absolute bottom-2 right-2 w-28 h-28 text-[#7D9080]/70" />

          {/* Center Wedding Journal Page */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-full max-w-md my-auto bg-white/95 rounded-2xl p-6 sm:p-8 paper-card border border-[#D6CABA]/70 text-center shadow-2xl"
          >
            {/* Header: OUR LOVE STORY */}
            <div className="space-y-1 mb-4">
              <span className="inline-block text-[11px] font-sans font-semibold tracking-[0.28em] text-[#7D9080] uppercase">
                {data.coverTitle || "OUR LOVE STORY"}
              </span>
              <p className="font-pinyon text-2xl text-[#C48B90] leading-none">
                Wedding Journal
              </p>
            </div>

            {/* Couple Names */}
            <div className="my-3">
              <h1 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
                {data.groom.nickname}
              </h1>
              <div className="flex items-center justify-center gap-3 my-1">
                <span className="h-[1px] w-10 bg-[#C48B90]/40" />
                <span className="font-script text-3xl sm:text-4xl text-[#C48B90] leading-none -mt-1">&</span>
                <span className="h-[1px] w-10 bg-[#C48B90]/40" />
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
                {data.bride.nickname}
              </h1>
            </div>

            {/* Wedding Date Pill */}
            <div className="inline-block my-2 px-4 py-1 rounded-full bg-[#FAF7F2] border border-[#D6CABA]/60">
              <p className="font-serif text-sm tracking-wider text-[#586B5B] uppercase font-medium">
                20 December 2026
              </p>
            </div>

            {/* Main Portrait with Botanical Wreath & Wax Seal */}
            <div className="relative my-5 mx-auto w-48 h-56 sm:w-52 sm:h-60">
              {/* Botanical Wreath frame */}
              <div className="absolute -inset-3 flex items-center justify-center pointer-events-none">
                <BotanicalWreath className="w-full h-full text-[#7D9080]/60 animate-sway" />
              </div>

              {/* Photo Frame */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white shadow-md bg-[#FAF7F2]">
                <img
                  src={data.gallery[0]?.url || data.bride.photoUrl}
                  alt={`${data.groom.nickname} & ${data.bride.nickname}`}
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Wax Seal Badge in corner */}
              <div className="absolute -bottom-3 -right-2">
                <WaxSealBadge initials={`${data.groom.nickname[0]} & ${data.bride.nickname[0]}`} className="w-14 h-14" />
              </div>
            </div>

            {/* Recipient Greeting Card */}
            <div className="my-5 p-3.5 rounded-xl bg-[#FAF7F2]/90 border border-[#D6CABA]/60 text-center">
              <p className="text-[11px] uppercase tracking-widest text-[#7D9080] font-medium mb-1">
                Kepada Yth. Bapak/Ibu/Saudara/i:
              </p>
              <h3 className="font-serif text-lg font-semibold text-[#2C2825] tracking-wide">
                {guestName || "Tamu Undangan Terhormat"}
              </h3>
              <p className="text-[11px] text-[#6B625B] italic mt-0.5">
                *Mohon maaf bila ada kesalahan penulisan nama / gelar
              </p>
            </div>

            <BotanicalDivider className="w-36 h-6 mx-auto my-3 text-[#7D9080]" />

            {/* Open Invitation CTA */}
            <motion.button
              id="btn-open-invitation"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenClick}
              disabled={isOpening}
              className="relative w-full py-3.5 px-6 rounded-xl bg-[#7D9080] hover:bg-[#586B5B] text-[#FAF7F2] font-sans font-medium text-sm tracking-wider uppercase shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <MailOpen className="w-4 h-4 text-[#FAF7F2] group-hover:rotate-12 transition-transform duration-300" />
              <span>{isOpening ? "Membuka Journal..." : "Buka Undangan"}</span>
              <Sparkles className="w-3.5 h-3.5 text-[#DFAEB3] opacity-80" />
            </motion.button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#7D9080]">
              <Music className="w-3 h-3 text-[#C48B90]" />
              <span>Dilengkapi alunan musik pernikahan</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
