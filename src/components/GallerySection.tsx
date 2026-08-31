import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn, Image as ImageIcon, Heart } from 'lucide-react';
import { WeddingData, GalleryPhoto } from '../types/wedding';
import { BotanicalDivider, WashiTape, BotanicalCorner } from './botanical/BotanicalDecorations';

interface GallerySectionProps {
  data: WeddingData;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ data }) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  if (!data.options.showGallery || !data.gallery || data.gallery.length === 0) {
    return null;
  }

  const photos = data.gallery;

  const handleNext = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((activePhotoIndex + 1) % photos.length);
  };

  const handlePrev = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((activePhotoIndex - 1 + photos.length) % photos.length);
  };

  return (
    <section id="gallery" className="relative py-16 sm:py-24 px-4 bg-[#F5EFEB]/50">
      <BotanicalCorner position="top-left" className="absolute top-0 left-0 w-36 h-36 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-right" className="absolute bottom-0 right-0 w-36 h-36 text-[#7D9080]/30" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-1">
            Botanical Scrapbook
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
            Galeri Kenangan
          </h2>
          <p className="font-pinyon text-2xl sm:text-3xl text-[#C48B90] mt-1">
            Captured moments of love
          </p>
          <BotanicalDivider className="w-44 h-6 mx-auto mt-3 text-[#7D9080]" />
        </div>

        {/* Asymmetrical Scrapbook Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 items-start">
          {photos.map((photo, index) => {
            const rotation = photo.rotation || (index % 2 === 0 ? -1.5 : 1.5);
            const isLarge = index === 0 || index === 5;

            return (
              <motion.div
                key={photo.id || index}
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                style={{ transform: `rotate(${rotation}deg)` }}
                className={`relative polaroid-frame rounded-sm bg-white cursor-pointer group ${
                  isLarge ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                onClick={() => setActivePhotoIndex(index)}
              >
                {/* Washi Tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 opacity-80 group-hover:opacity-100 transition-opacity">
                  <WashiTape
                    variant={index % 3 === 0 ? 'rose' : index % 3 === 1 ? 'sage' : 'beige'}
                    angle={rotation * -1}
                    className="w-20 sm:w-24 h-5"
                  />
                </div>

                {/* Photo container */}
                <div className="relative aspect-4/5 overflow-hidden rounded-xs bg-[#FAF7F2] border border-[#EAE1D2]">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Hover Overlay with Zoom Icon */}
                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="p-2.5 rounded-full bg-white/90 text-[#2C2825] shadow-md transform scale-90 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Handwritten or Serif Caption */}
                <p className="font-handwriting text-sm sm:text-base text-[#6B625B] mt-2.5 px-1 truncate text-center">
                  {photo.caption}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhotoIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            onClick={() => setActivePhotoIndex(null)}
          >
            <div
              className="relative max-w-3xl w-full max-h-[90vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActivePhotoIndex(null)}
                className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                title="Tutup Galeri"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Main Lightbox Image */}
              <motion.div
                key={activePhotoIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-xl overflow-hidden max-h-[75vh] bg-black shadow-2xl border border-white/20"
              >
                <img
                  src={photos[activePhotoIndex].url}
                  alt={photos[activePhotoIndex].caption}
                  className="w-full max-h-[75vh] object-contain object-center"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Caption & Counter */}
              <div className="mt-4 text-center text-white space-y-1">
                <p className="font-serif text-lg tracking-wide">
                  {photos[activePhotoIndex].caption}
                </p>
                <p className="text-xs text-white/60 font-sans">
                  Foto {activePhotoIndex + 1} dari {photos.length}
                </p>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-sm transition-all cursor-pointer"
                title="Foto Sebelumnya"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-sm transition-all cursor-pointer"
                title="Foto Selanjutnya"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
