import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Sprout, Flower2 } from 'lucide-react';
import { WeddingData, LoveStoryMilestone } from '../types/wedding';
import { BotanicalDivider, WashiTape, BotanicalCorner } from './botanical/BotanicalDecorations';

interface LoveStorySectionProps {
  data: WeddingData;
}

export const LoveStorySection: React.FC<LoveStorySectionProps> = ({ data }) => {
  if (!data.options.showLoveStory || !data.loveStories || data.loveStories.length === 0) {
    return null;
  }

  return (
    <section id="story" className="relative py-16 sm:py-24 px-4 overflow-hidden bg-[#FAF7F2]">
      {/* Decorative Botanical Corners */}
      <BotanicalCorner position="top-right" className="absolute top-0 right-0 w-36 h-36 text-[#7D9080]/30" />
      <BotanicalCorner position="bottom-left" className="absolute bottom-0 left-0 w-36 h-36 text-[#7D9080]/30" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-[11px] font-sans font-semibold tracking-[0.3em] text-[#7D9080] uppercase block mb-1">
            Garden Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C2825] font-normal tracking-wide">
            Kisah Perjalanan Cinta
          </h2>
          <p className="font-pinyon text-2xl sm:text-3xl text-[#C48B90] mt-1">
            How our garden bloomed
          </p>
          <BotanicalDivider className="w-44 h-6 mx-auto mt-3 text-[#7D9080]" />
        </div>

        {/* Garden Journey Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Leafy Stem Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-8 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[#7D9080] via-[#A3B899] to-[#C48B90]/60 opacity-60" />

          {/* Milestones List */}
          <div className="space-y-12 sm:space-y-16">
            {data.loveStories.map((story, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={story.id || index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-center gap-6 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Botanical Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                    <div className="w-9 h-9 rounded-full bg-white border-2 border-[#7D9080] flex items-center justify-center shadow-md text-[#7D9080]">
                      {index === 0 ? (
                        <Sprout className="w-4 h-4 text-[#7D9080]" />
                      ) : index === data.loveStories.length - 1 ? (
                        <Heart className="w-4 h-4 text-[#C48B90] fill-[#C48B90]" />
                      ) : (
                        <Flower2 className="w-4 h-4 text-[#7D9080]" />
                      )}
                    </div>
                  </div>

                  {/* Content Journal Card */}
                  <div className="w-full md:w-[calc(50%-2rem)] pl-12 md:pl-0">
                    <div className="relative bg-white rounded-2xl p-5 sm:p-6 paper-card border border-[#D6CABA] shadow-sm group hover:shadow-md transition-shadow">
                      {/* Washi Tape */}
                      <div className="absolute -top-2.5 right-6 z-10">
                        <WashiTape variant={isEven ? 'sage' : 'rose'} angle={isEven ? -2 : 2} className="w-20 h-5" />
                      </div>

                      {/* Year & Date Badge */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-serif text-2xl font-bold text-[#586B5B]">
                          {story.year}
                        </span>
                        {story.dateStr && (
                          <span className="text-[11px] font-sans font-medium text-[#7D9080] uppercase tracking-wider bg-[#FAF7F2] px-2.5 py-0.5 rounded-full border border-[#EAE1D2]">
                            {story.dateStr}
                          </span>
                        )}
                      </div>

                      {/* Milestone Title */}
                      <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#2C2825] mb-2 leading-snug">
                        {story.title}
                      </h4>

                      {/* Milestone Photo if available */}
                      {story.photoUrl && (
                        <div className="my-3 rounded-xl overflow-hidden aspect-16/9 bg-[#FAF7F2] border border-[#EAE1D2]">
                          <img
                            src={story.photoUrl}
                            alt={story.title}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      {/* Milestone Story Text */}
                      <p className="font-sans text-xs sm:text-sm text-[#6B625B] leading-relaxed font-normal">
                        {story.description}
                      </p>
                    </div>
                  </div>

                  {/* Empty Spacer on other column for desktop balance */}
                  <div className="hidden md:block w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
