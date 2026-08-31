import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Volume2, VolumeX, Play, Pause, Disc, Flower2 } from 'lucide-react';
import { romanticAudio } from '../utils/audioSynthesizer';
import { WeddingData } from '../types/wedding';

interface MusicPlayerProps {
  data: WeddingData;
  isUnlocked: boolean; // Triggered when "Open Invitation" is clicked
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ data, isUnlocked }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // When user unlocks invitation, start playing
  useEffect(() => {
    if (isUnlocked && data.options.showMusic) {
      const startMusic = async () => {
        const success = await romanticAudio.play();
        if (success) {
          setIsPlaying(true);
        }
      };
      startMusic();
    }
  }, [isUnlocked, data.options.showMusic]);

  const togglePlay = () => {
    const newState = romanticAudio.toggle();
    setIsPlaying(newState);
  };

  if (!data.options.showMusic) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40">
      <div className="relative flex items-center gap-2">
        {/* Expanded Track Name Bubble */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#D6CABA] shadow-lg text-[11px] font-sans flex items-center gap-2 max-w-[200px]"
            >
              <div className="truncate text-left">
                <p className="font-semibold text-[#2C2825] truncate">
                  {data.music.title}
                </p>
                <p className="text-[10px] text-[#7D9080] truncate">
                  {isPlaying ? 'Memutar alunan lagu' : 'Musik dijeda'}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botanical Disc Button */}
        <motion.button
          id="btn-music-toggle"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePlay}
          onMouseEnter={() => setIsExpanded(true)}
          onMouseLeave={() => setIsExpanded(false)}
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg border transition-all duration-300 cursor-pointer ${
            isPlaying
              ? 'bg-[#7D9080] border-[#586B5B] text-white'
              : 'bg-white/90 border-[#D6CABA] text-[#6B625B]'
          }`}
          title={isPlaying ? "Jeda Musik" : "Putar Musik"}
        >
          <div className={`relative flex items-center justify-center ${isPlaying ? 'animate-spin-slow' : ''}`}>
            <Flower2 className="w-5 h-5 text-current" />
          </div>

          {/* Mini Play / Pause Indicator */}
          <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#C48B90] text-white flex items-center justify-center text-[8px] shadow-xs">
            {isPlaying ? <Pause className="w-2.5 h-2.5 fill-white" /> : <Play className="w-2.5 h-2.5 fill-white ml-0.5" />}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
