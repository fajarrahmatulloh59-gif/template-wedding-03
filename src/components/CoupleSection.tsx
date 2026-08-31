import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Heart, Sparkles } from 'lucide-react';
import { WeddingData, CouplePerson } from '../types/wedding';
import { BotanicalDivider, WashiTape, BotanicalCorner } from './botanical/BotanicalDecorations';

interface CoupleSectionProps {
  data: WeddingData;
}

const PolaroidCard: React.FC<{
  person: CouplePerson;
  role: 'Groom' | 'Bride';
  relationLabel: string;
  rotationClass: string;
  tapeVariant: 'rose' | 'sage';
  delay: number;
}> = ({ person, role, relationLabel, rotationClass, tapeVariant, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay }}
      className={`relative w-full max-w-sm mx-auto ${rotationClass} transition-transform duration-300`}
    >
      {/* Washi tape over polaroid top */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
        <WashiTape variant={tapeVariant} angle={tapeVariant === 'rose' ? -2 : 2} className="w-28 h-6" />
      </div>

      {/* Polaroid Container */}
      <div className="polaroid-frame rounded-sm bg-white text-center">
        {/* Photo Box */}
        <div className="relative w-full aspect-4/5 overflow-hidden rounded-xs bg-[#FAF7F2] border border-[#EAE1D2] group">
          <img
            src={person.photoUrl}
            alt={person.fullName}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          {/* Subtle paper vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
          
          <div className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-[10px] uppercase font-sans tracking-widest text-[#7D9080] font-semibold">
            {role === 'Groom' ? 'The Groom' : 'The Bride'}
          </div>
        </div>

        {/* Polaroid Bottom Text Area */}
        <div className="pt-5 pb-2 px-2">
          {/* Handwritten Nickname */}
          <p className="font-pinyon text-3xl sm:text-4xl text-[#C48B90] leading-none mb-1">
            {person.nickname}
          </p>

          {/* Full Name in Editorial Serif */}
          <h3 className="font-serif text-xl sm:text-2xl text-[#2C2825] font-semibold tracking-wide mt-1">
            {person.fullName}
          </h3>

          <div className="h-[1px] w-16 bg-[#D6CABA] mx-auto my-3" />

          {/* Parents Info */}
          <div className="space-y-0.5 text-xs text-[#6B625B]">
            <p className="text-[11px] uppercase tracking-wider text-[#7D9080] font-medium">
              {relationLabel}
            </p>
            <p className="font-medium text-[#2C2825]">{person.fatherName}</p>
            <p className="text-[11px] text-[#7D9080]">&amp;</p>
            <p className="font-medium text-[#2C2825]">{person.motherName}</p>
          </div>

          {person.bio && (
            <p className="font-handwriting text-base text-[#6B625B] mt-3 italic px-2">
              &ldquo;{person.bio}&rdquo;
            </p>
          )}

          {/* Instagram Link if provided */}
          {person.instagram && (
            <div className="mt-4 pt-3 border-t border-[#F0EAE1]">
              <a
                href={`https://instagram.com/${person.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] hover:bg-[#EBF0E9] text-[#586B5B] text-xs font-sans font-medium transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#C48B90]" />
                <span>@{person.instagram}</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const CoupleSection: React.FC<CoupleSectionProps> = ({ data }) => {
  return (
    <section id="mempelai" className="relative py-16 sm:py-24 px-4 overflow-hidden bg-[#FAF7F2]">
      <BotanicalCorner position="top-right" className="absolute top-0 right-0 w-36 h-36 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-left" className="absolute bottom-0 left-0 w-36 h-36 text-[#7D9080]/30" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12">
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-1">
            The Happy Couple
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
            Mempelai Pengantin
          </h2>
          <p className="font-pinyon text-2xl sm:text-3xl text-[#C48B90] mt-1">
            Two souls, one heart
          </p>
          <BotanicalDivider className="w-44 h-6 mx-auto mt-3 text-[#7D9080]" />
        </div>

        {/* Couple Polaroid Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-center max-w-3xl mx-auto">
          {/* Groom Card */}
          <PolaroidCard
            person={data.groom}
            role="Groom"
            relationLabel="Putra dari Pasangan:"
            rotationClass="rotate-[-1.5deg] hover:rotate-0"
            tapeVariant="sage"
            delay={0.1}
          />

          {/* Bride Card */}
          <PolaroidCard
            person={data.bride}
            role="Bride"
            relationLabel="Putri dari Pasangan:"
            rotationClass="rotate-[1.5deg] hover:rotate-0"
            tapeVariant="rose"
            delay={0.25}
          />
        </div>
      </div>
    </section>
  );
};
