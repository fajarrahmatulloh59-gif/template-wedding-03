import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Copy, Check, ExternalLink, Compass } from 'lucide-react';
import { WeddingData } from '../types/wedding';
import { BotanicalDivider, WashiTape, BotanicalCorner } from './botanical/BotanicalDecorations';

interface LocationSectionProps {
  data: WeddingData;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const venue = data.akad.venueName;
  const address = data.akad.address;
  const mapsUrl = data.akad.googleMapsUrl;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(`${venue} - ${address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="lokasi" className="relative py-16 sm:py-24 px-4 bg-[#FAF7F2]">
      <BotanicalCorner position="top-right" className="absolute top-0 right-0 w-36 h-36 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-left" className="absolute bottom-0 left-0 w-36 h-36 text-[#7D9080]/30" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-1">
            Wedding Venue
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
            Lokasi Acara
          </h2>
          <p className="font-pinyon text-2xl sm:text-3xl text-[#C48B90] mt-1">
            Where our forever begins
          </p>
          <BotanicalDivider className="w-44 h-6 mx-auto mt-3 text-[#7D9080]" />
        </div>

        {/* Physical Invitation Card Layout */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-white rounded-2xl p-6 sm:p-10 paper-card border border-[#D6CABA] text-center shadow-lg"
        >
          {/* Washi Tape */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
            <WashiTape variant="sage" angle={-1} className="w-32 h-7" />
          </div>

          <div className="max-w-xl mx-auto mt-2">
            <div className="w-12 h-12 rounded-full bg-[#EBF0E9] text-[#586B5B] flex items-center justify-center mx-auto mb-4 border border-[#A3B899]">
              <MapPin className="w-6 h-6 text-[#7D9080]" />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2C2825] mb-2">
              {venue}
            </h3>

            <p className="font-sans text-sm text-[#6B625B] leading-relaxed max-w-md mx-auto mb-6">
              {address}
            </p>

            {/* Embedded Google Maps iFrame / Preview */}
            <div className="my-6 rounded-xl overflow-hidden border border-[#D6CABA] shadow-xs aspect-16/9 w-full bg-[#FAF7F2] relative">
              <iframe
                title="Google Maps Venue"
                src="https://maps.google.com/maps?q=Pine+Hill+Lembang+Bandung&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Actions: Open Maps & Copy Address */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#7D9080] hover:bg-[#586B5B] text-white font-sans text-xs uppercase tracking-wider font-semibold shadow-md transition-all group"
              >
                <Navigation className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                <span>Buka di Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>

              <button
                onClick={handleCopyAddress}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#EAE1D2] text-[#586B5B] border border-[#D6CABA] font-sans text-xs font-semibold transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#586B5B]" />
                    <span>Alamat Berhasil Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#7D9080]" />
                    <span>Salin Alamat Lengkap</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
