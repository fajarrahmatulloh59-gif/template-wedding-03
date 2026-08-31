import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, CalendarDays, ExternalLink, Sparkles, Shirt } from 'lucide-react';
import { WeddingData, EventDetail } from '../types/wedding';
import { BotanicalDivider, WashiTape, BotanicalCorner } from './botanical/BotanicalDecorations';

interface EventsSectionProps {
  data: WeddingData;
}

const EventCard: React.FC<{
  event: EventDetail;
  badgeText: string;
  tapeVariant: 'sage' | 'rose';
  delay: number;
}> = ({ event, badgeText, tapeVariant, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay }}
      className="relative w-full bg-white rounded-2xl p-6 sm:p-8 paper-card border border-[#D6CABA] text-center shadow-md flex flex-col justify-between"
    >
      {/* Washi Tape */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
        <WashiTape variant={tapeVariant} angle={tapeVariant === 'sage' ? -2 : 1.5} className="w-28 h-6" />
      </div>

      <div>
        {/* Event Type Badge */}
        <div className="inline-block mt-2 mb-3 px-3.5 py-1 rounded-full bg-[#FAF7F2] border border-[#D6CABA] text-[11px] font-sans font-semibold uppercase tracking-widest text-[#7D9080]">
          {badgeText}
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C2825] tracking-wide mb-2">
          {event.title}
        </h3>

        <BotanicalDivider className="w-32 h-5 mx-auto my-2 text-[#7D9080]" />

        {/* Date & Time block */}
        <div className="my-5 p-4 rounded-xl bg-[#FAF7F2]/90 border border-[#EAE1D2] space-y-2">
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-[#2C2825]">
            <CalendarDays className="w-4 h-4 text-[#C48B90]" />
            <span className="font-serif text-base">{event.day}, {event.date}</span>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm font-medium text-[#586B5B]">
            <Clock className="w-4 h-4 text-[#7D9080]" />
            <span className="font-sans font-semibold">{event.time}</span>
          </div>
        </div>

        {/* Venue & Address */}
        <div className="space-y-2 text-left sm:text-center my-4">
          <div className="flex items-start justify-center gap-2">
            <MapPin className="w-4 h-4 text-[#C48B90] shrink-0 mt-1" />
            <div>
              <p className="font-serif text-lg font-semibold text-[#2C2825]">
                {event.venueName}
              </p>
              <p className="font-sans text-xs text-[#6B625B] leading-relaxed mt-1">
                {event.address}
              </p>
            </div>
          </div>

          {event.note && (
            <p className="text-[11px] text-[#7D9080] italic mt-3 bg-[#EBF0E9]/60 p-2.5 rounded-lg border border-[#A3B899]/30">
              * {event.note}
            </p>
          )}
        </div>
      </div>

      {/* Button Open Google Maps */}
      <div className="mt-6 pt-4 border-t border-[#F0EAE1]">
        <a
          href={event.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#7D9080] hover:bg-[#586B5B] text-[#FAF7F2] font-sans text-xs uppercase tracking-wider font-semibold shadow-xs transition-colors"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>Petunjuk Lokasi Google Maps</span>
          <ExternalLink className="w-3 h-3 opacity-75" />
        </a>
      </div>
    </motion.div>
  );
};

export const EventsSection: React.FC<EventsSectionProps> = ({ data }) => {
  return (
    <section id="acara" className="relative py-16 sm:py-24 px-4 overflow-hidden bg-[#FAF7F2]">
      <BotanicalCorner position="top-left" className="absolute top-0 left-0 w-36 h-36 text-[#7D9080]/25" />
      <BotanicalCorner position="bottom-right" className="absolute bottom-0 right-0 w-36 h-36 text-[#7D9080]/25" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-1">
            Wedding Reception & Ceremony
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
            Rangkaian Acara
          </h2>
          <p className="font-pinyon text-2xl sm:text-3xl text-[#C48B90] mt-1">
            Special moments to cherish
          </p>
          <BotanicalDivider className="w-44 h-6 mx-auto mt-3 text-[#7D9080]" />
        </div>

        {/* Cards Grid */}
        <div className={`grid grid-cols-1 ${data.options.showResepsi ? 'md:grid-cols-2' : 'max-w-lg mx-auto'} gap-8 items-stretch`}>
          {/* Akad Nikah */}
          <EventCard
            event={data.akad}
            badgeText="Ijab & Qobul"
            tapeVariant="sage"
            delay={0.1}
          />

          {/* Resepsi Pernikahan (Optional) */}
          {data.options.showResepsi && (
            <EventCard
              event={data.resepsi}
              badgeText="Wedding Celebration"
              tapeVariant="rose"
              delay={0.25}
            />
          )}
        </div>

        {/* Dress Code Section Card */}
        {data.options.showDressCode && data.dressCode && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-12 max-w-xl mx-auto bg-white rounded-2xl p-6 border border-[#D6CABA] paper-card text-center relative"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Shirt className="w-4 h-4 text-[#7D9080]" />
              <h4 className="font-serif text-xl font-semibold text-[#2C2825]">
                {data.dressCode.title}
              </h4>
            </div>

            <p className="text-xs text-[#6B625B] leading-relaxed max-w-md mx-auto mb-4">
              {data.dressCode.description}
            </p>

            {/* Color swatches */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
              {data.dressCode.colors.map((color) => (
                <div key={color.name} className="flex flex-col items-center gap-1.5">
                  <div
                    style={{ backgroundColor: color.hex }}
                    className="w-9 h-9 rounded-full border-2 border-white shadow-md ring-1 ring-black/10"
                    title={`${color.name} (${color.hex})`}
                  />
                  <span className="text-[10px] font-sans font-medium text-[#6B625B]">
                    {color.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
