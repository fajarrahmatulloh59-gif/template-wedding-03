import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, BookOpen, Sparkles, RefreshCw, Type, Palette } from 'lucide-react';
import { WeddingData, QuoteItem } from '../types/wedding';
import { BotanicalDivider, WashiTape } from './botanical/BotanicalDecorations';

interface QuoteSectionProps {
  data: WeddingData;
  onUpdateQuote?: (quoteId: string) => void;
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({ data, onUpdateQuote }) => {
  const [selectedQuoteId, setSelectedQuoteId] = useState<string>(data.activeQuoteId || data.quotes[0]?.id || "ar-rum-21");
  const [fontStyle, setFontStyle] = useState<'serif' | 'script' | 'handwriting'>('serif');
  const [bgTint, setBgTint] = useState<'cream' | 'sage' | 'rose'>('cream');

  const currentQuote: QuoteItem = data.quotes.find(q => q.id === selectedQuoteId) || data.quotes[0];

  const handleQuoteChange = (id: string) => {
    setSelectedQuoteId(id);
    if (onUpdateQuote) onUpdateQuote(id);
  };

  const getBgClass = () => {
    switch (bgTint) {
      case 'sage': return 'bg-[#EBF0E9]/70 border-[#A3B899]';
      case 'rose': return 'bg-[#F7EAEC]/70 border-[#DFAEB3]';
      default: return 'bg-white/85 border-[#D6CABA]/70';
    }
  };

  const getFontClass = () => {
    switch (fontStyle) {
      case 'script': return 'font-pinyon text-2xl sm:text-3xl leading-relaxed';
      case 'handwriting': return 'font-handwriting text-xl sm:text-2xl leading-relaxed';
      default: return 'font-serif text-lg sm:text-xl leading-relaxed italic';
    }
  };

  if (!data.options.showQuote || !currentQuote) return null;

  return (
    <section id="quote" className="relative py-14 sm:py-20 px-4">
      <div className="max-w-2xl mx-auto relative z-10">
        {/* Washi Tape top */}
        <div className="flex justify-center -mb-3">
          <WashiTape variant="sage" angle={1} className="w-28 h-6" />
        </div>

        {/* Journal Quote Paper Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={`rounded-2xl p-6 sm:p-10 border shadow-sm backdrop-blur-xs relative transition-colors duration-500 ${getBgClass()}`}
        >
          {/* Subtle Quote Icon */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] uppercase tracking-widest text-[#7D9080] font-semibold flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#C48B90]" />
              {currentQuote.title}
            </span>
            <Quote className="w-6 h-6 text-[#C48B90]/40 rotate-180" />
          </div>

          {/* Animated Quote Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id + fontStyle}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-center my-4"
            >
              {/* Arabic text if present */}
              {currentQuote.category === 'islamic' && (
                <p className="font-serif text-xl sm:text-2xl text-[#2C2825] leading-loose mb-5 font-normal tracking-wide" dir="rtl">
                  {currentQuote.quoteText}
                </p>
              )}

              {/* Quote text for non-islamic or translation */}
              {currentQuote.category !== 'islamic' && (
                <blockquote className={`text-[#2C2825] mb-4 ${getFontClass()}`}>
                  &ldquo;{currentQuote.quoteText}&rdquo;
                </blockquote>
              )}

              {/* Translation */}
              {currentQuote.translation && (
                <p className="font-sans text-xs sm:text-sm text-[#6B625B] leading-relaxed max-w-lg mx-auto italic font-normal">
                  {currentQuote.translation}
                </p>
              )}

              {/* Source Tag */}
              <div className="mt-5">
                <span className="inline-block px-3 py-1 rounded-full bg-black/5 text-[11px] font-sans font-medium text-[#586B5B]">
                  — {currentQuote.source}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <BotanicalDivider className="w-36 h-6 mx-auto mt-6 text-[#7D9080]" />

          {/* Interactive controls bar: Switch Quote, Typography & Background */}
          <div className="mt-6 pt-4 border-t border-black/5 flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* Quote Selector Buttons */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] text-[#7D9080] font-medium mr-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#C48B90]" />
                Pilihan Ayat:
              </span>
              {data.quotes.map((q) => (
                <button
                  key={q.id}
                  onClick={() => handleQuoteChange(q.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] transition-all cursor-pointer ${
                    selectedQuoteId === q.id
                      ? 'bg-[#7D9080] text-white font-medium shadow-xs'
                      : 'bg-black/5 hover:bg-black/10 text-[#6B625B]'
                  }`}
                >
                  {q.title.split(':')[0].trim()}
                </button>
              ))}
            </div>

            {/* Typography & Background Tints toggle */}
            <div className="flex items-center gap-3">
              {/* Font toggle */}
              <div className="flex items-center gap-1 bg-black/5 p-0.5 rounded-lg">
                <button
                  title="Font Serif"
                  onClick={() => setFontStyle('serif')}
                  className={`px-2 py-0.5 rounded text-[10px] font-serif ${fontStyle === 'serif' ? 'bg-white shadow-xs font-bold text-[#2C2825]' : 'text-[#6B625B]'}`}
                >
                  Serif
                </button>
                <button
                  title="Font Script"
                  onClick={() => setFontStyle('script')}
                  className={`px-2 py-0.5 rounded text-[10px] font-script ${fontStyle === 'script' ? 'bg-white shadow-xs font-bold text-[#C48B90]' : 'text-[#6B625B]'}`}
                >
                  Script
                </button>
                <button
                  title="Font Handwriting"
                  onClick={() => setFontStyle('handwriting')}
                  className={`px-2 py-0.5 rounded text-[10px] font-handwriting ${fontStyle === 'handwriting' ? 'bg-white shadow-xs font-bold text-[#586B5B]' : 'text-[#6B625B]'}`}
                >
                  Note
                </button>
              </div>

              {/* Tint toggle */}
              <div className="flex items-center gap-1">
                <button
                  title="Cream Background"
                  onClick={() => setBgTint('cream')}
                  className={`w-4 h-4 rounded-full bg-[#FAF7F2] border ${bgTint === 'cream' ? 'border-[#7D9080] scale-110' : 'border-[#D6CABA]'}`}
                />
                <button
                  title="Sage Green Background"
                  onClick={() => setBgTint('sage')}
                  className={`w-4 h-4 rounded-full bg-[#EBF0E9] border ${bgTint === 'sage' ? 'border-[#7D9080] scale-110' : 'border-[#A3B899]'}`}
                />
                <button
                  title="Dusty Rose Background"
                  onClick={() => setBgTint('rose')}
                  className={`w-4 h-4 rounded-full bg-[#F7EAEC] border ${bgTint === 'rose' ? 'border-[#C48B90] scale-110' : 'border-[#DFAEB3]'}`}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
