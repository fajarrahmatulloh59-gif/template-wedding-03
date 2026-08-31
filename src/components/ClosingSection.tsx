import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { WeddingData } from '../types/wedding';
import { BotanicalCorner, BotanicalDivider, BotanicalWreath, WaxSealBadge } from './botanical/BotanicalDecorations';

interface ClosingSectionProps {
  data: WeddingData;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({ data }) => {
  return (
    <section id="closing" className="relative py-20 sm:py-28 px-4 bg-[#EBF0E9]/70 overflow-hidden text-center">
      {/* Decorative Botanical Corners */}
      <BotanicalCorner position="top-left" className="absolute top-2 left-2 w-32 h-32 text-[#7D9080]/30" />
      <BotanicalCorner position="top-right" className="absolute top-2 right-2 w-32 h-32 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-left" className="absolute bottom-2 left-2 w-32 h-32 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-right" className="absolute bottom-2 right-2 w-32 h-32 text-[#7D9080]/30" />

      <div className="max-w-xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 25 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/90 rounded-2xl p-8 sm:p-12 paper-card border border-[#D6CABA] shadow-xl relative"
        >
          {/* Subtle Top Seal */}
          <div className="mb-4">
            <WaxSealBadge initials={`${data.groom.nickname[0]} & ${data.bride.nickname[0]}`} className="w-14 h-14 mx-auto" />
          </div>

          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-2">
            The Next Chapter
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide leading-snug">
            And so...
            <br />
            Our Next Chapter Begins.
          </h2>

          <BotanicalDivider className="w-40 h-6 mx-auto my-5 text-[#7D9080]" />

          <p className="font-sans text-xs sm:text-sm text-[#6B625B] leading-relaxed max-w-md mx-auto mb-8 font-normal">
            Merupakan suatu kehormatan dan kebahagiaan yang tak terhingga bagi kami sekeluarga apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu bagi lembaran baru kehidupan kami.
          </p>

          <p className="font-sans text-xs text-[#7D9080] uppercase tracking-widest font-semibold mb-2">
            Kami yang berbahagia,
          </p>

          {/* Couple Signature */}
          <div className="my-3">
            <p className="font-pinyon text-4xl sm:text-5xl text-[#C48B90] leading-tight">
              {data.groom.nickname} &amp; {data.bride.nickname}
            </p>
            <p className="font-serif text-xs text-[#586B5B] uppercase tracking-wider mt-1">
              Beserta Keluarga Besar Kedua Mempelai
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#F0EAE1] flex flex-col items-center justify-center gap-1 text-[11px] text-[#7D9080]">
            <span>Garden Romance Wedding Invitation — Template 03</span>
            <span className="text-[#C48B90] font-serif italic text-xs">Crafted with Love &amp; Botanical Elegance</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
