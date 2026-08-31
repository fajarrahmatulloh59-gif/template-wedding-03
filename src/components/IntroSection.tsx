import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { WeddingData } from '../types/wedding';
import { BotanicalCorner, BotanicalDivider, WashiTape } from './botanical/BotanicalDecorations';

interface IntroSectionProps {
  data: WeddingData;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ data }) => {
  return (
    <section id="intro" className="relative py-16 sm:py-24 px-4 overflow-hidden">
      {/* Decorative Botanical Corners */}
      <BotanicalCorner position="top-left" className="absolute -top-4 -left-4 w-32 h-32 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-right" className="absolute -bottom-4 -right-4 w-32 h-32 text-[#7D9080]/30" />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        {/* Floating Washi Tape */}
        <div className="flex justify-center -mb-3">
          <WashiTape variant="rose" angle={-1.5} className="w-32 h-7" />
        </div>

        {/* Journal Paper Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="bg-white/80 backdrop-blur-xs rounded-2xl p-6 sm:p-10 border border-[#D6CABA]/70 shadow-sm relative"
        >
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-2">
            Wedding Announcement
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl text-[#2C2825] font-normal italic leading-relaxed mb-4">
            &ldquo;Every love story is beautiful, but ours is our favorite.&rdquo;
          </h2>

          <BotanicalDivider className="w-40 h-6 mx-auto my-4 text-[#7D9080]" />

          <p className="font-sans text-sm sm:text-base text-[#6B625B] leading-relaxed max-w-lg mx-auto font-normal">
            Dengan penuh rasa syukur dan memohon rahmat serta ridho Allah Subhanahu Wa Ta&apos;ala, 
            kami bermaksud menyelenggarakan syukuran pernikahan putra-putri kami:
          </p>

          {/* Couple Nickname highlight badge */}
          <div className="my-6 inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#FAF7F2] border border-[#D6CABA]">
            <span className="font-serif text-lg font-medium text-[#2C2825]">{data.groom.nickname}</span>
            <Heart className="w-3.5 h-3.5 text-[#C48B90] fill-[#C48B90]" />
            <span className="font-serif text-lg font-medium text-[#2C2825]">{data.bride.nickname}</span>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#6B625B] italic leading-relaxed max-w-md mx-auto">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
